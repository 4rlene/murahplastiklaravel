<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderReturn;
use App\Models\OrderStatusLog;
use App\Models\PaymentMethod;
use App\Models\ProductVariant;
use App\Models\UserAddress;
use App\Models\Voucher;
use App\Services\PricingService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class OrderController extends Controller
{
    public function __construct(private readonly PricingService $pricing)
    {
    }

    public function checkVoucher(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'voucher_code' => ['required', 'string', 'max:50'],
            'shipping_cost' => ['nullable', 'numeric', 'min:0'],
        ]);

        $cartItems = $request->user()->cartItems()->get();
        $requested = $cartItems->map(fn (CartItem $item) => [
            'variant_id' => $item->variant_id,
            'qty' => $item->qty,
        ])->all();

        $summary = $this->pricing->calculate(
            $requested,
            $validated['voucher_code'],
            (float) ($validated['shipping_cost'] ?? 0)
        );

        return response()->json([
            'message' => 'Voucher dapat digunakan.',
            'data' => [
                'voucher_code' => $summary['voucher']?->code,
                'voucher_discount' => $summary['voucher_discount'],
                'grand_total' => $summary['grand_total'],
            ],
        ]);
    }

    public function checkout(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'address_id' => ['required', 'integer'],
            'payment_method_id' => ['required', 'integer', 'exists:payment_methods,id'],
            'courier_code' => ['required', 'string', 'max:50'],
            'courier_service' => ['required', 'string', 'max:100'],
            'voucher_code' => ['nullable', 'string', 'max:50'],
            'items' => ['nullable', 'array', 'min:1'],
            'items.*.variant_id' => ['required_with:items', 'integer', 'exists:product_variants,id'],
            'items.*.qty' => ['required_with:items', 'integer', 'min:1'],
        ]);

        $user = $request->user();

        $address = UserAddress::where('id', $validated['address_id'])
            ->where('user_id', $user->id)
            ->firstOrFail();

        $paymentMethod = PaymentMethod::where('id', $validated['payment_method_id'])
            ->where('is_active', true)
            ->firstOrFail();

        $order = DB::transaction(function () use ($request, $user, $validated, $address, $paymentMethod): Order {
            $requestedItems = $validated['items'] ?? $user->cartItems()
                ->get()
                ->map(fn (CartItem $item) => [
                    'variant_id' => $item->variant_id,
                    'qty' => $item->qty,
                ])->all();

            if ($requestedItems === []) {
                throw ValidationException::withMessages([
                    'items' => ['Tidak ada item untuk di-checkout.'],
                ]);
            }

            $variantIds = collect($requestedItems)->pluck('variant_id')->unique()->sort()->values();
            $lockedVariants = ProductVariant::with(['product.wholesaleTiers'])
                ->whereIn('id', $variantIds)
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            foreach ($requestedItems as $row) {
                /** @var ProductVariant|null $variant */
                $variant = $lockedVariants->get($row['variant_id']);
                if (! $variant || $variant->stock < (int) $row['qty']) {
                    $name = $variant ? "{$variant->product?->name} ({$variant->size_label})" : 'Produk';
                    throw ValidationException::withMessages([
                        'items' => ["Stok {$name} tidak mencukupi."],
                    ]);
                }
            }

            $lockedVoucher = null;
            if (! empty($validated['voucher_code'])) {
                $lockedVoucher = Voucher::where('code', strtoupper(trim($validated['voucher_code'])))
                    ->lockForUpdate()
                    ->first();
            }

            // Server-side shipping calculation (stub rate until Everpro sandbox is connected)
            $preliminaryWeight = collect($requestedItems)->sum(function (array $row) use ($lockedVariants): int {
                return $lockedVariants->get($row['variant_id'])->weight_grams * (int) $row['qty'];
            });
            $shippingCost = $this->calculateStubShippingCost(
                $validated['courier_code'],
                $preliminaryWeight
            );

            $summary = $this->pricing->calculate(
                $requestedItems,
                $validated['voucher_code'] ?? null,
                $shippingCost,
                $lockedVariants,
                $lockedVoucher
            );

            $order = Order::create([
                'uuid' => (string) Str::uuid(),
                'invoice_number' => $this->generateInvoiceNumber(),
                'user_id' => $user->id,
                'shipping_address_snapshot' => [
                    'recipient_name' => $address->recipient_name,
                    'phone' => $address->phone,
                    'province' => $address->province,
                    'city' => $address->city,
                    'district' => $address->district,
                    'subdistrict' => $address->subdistrict,
                    'everpro_subdistrict_id' => $address->everpro_subdistrict_id,
                    'postal_code' => $address->postal_code,
                    'full_address' => $address->full_address,
                    'latitude' => $address->latitude,
                    'longitude' => $address->longitude,
                ],
                'courier_code' => $validated['courier_code'],
                'courier_service' => $validated['courier_service'],
                'shipping_cost' => $shippingCost,
                'total_weight_grams' => $summary['total_weight_grams'],
                'subtotal' => $summary['subtotal'],
                'wholesale_discount' => $summary['wholesale_discount'],
                'voucher_id' => $summary['voucher']?->id,
                'voucher_discount' => $summary['voucher_discount'],
                'grand_total' => $summary['grand_total'],
                'payment_method_id' => $paymentMethod->id,
                'status' => 'pending_payment',
            ]);

            foreach ($summary['items'] as $line) {
                $order->items()->create([
                    'product_id' => $line['product_id'],
                    'variant_id' => $line['variant_id'],
                    'product_name_snapshot' => $line['product_name'],
                    'size_label_snapshot' => $line['size_label'],
                    'sku_snapshot' => $line['sku'],
                    'unit_price' => $line['unit_price'],
                    'applied_discount_per_unit' => $line['applied_discount_per_unit'],
                    'qty' => $line['qty'],
                    'subtotal' => $line['subtotal'],
                ]);

                ProductVariant::where('id', $line['variant_id'])->decrement('stock', $line['qty']);
            }

            if ($summary['voucher']) {
                $summary['voucher']->increment('used_count');
            }

            OrderStatusLog::create([
                'order_id' => $order->id,
                'status' => 'pending_payment',
                'notes' => 'Pesanan dibuat, menunggu pembayaran transfer manual.',
                'changed_by' => $user->id,
            ]);

            if (empty($validated['items'])) {
                $user->cartItems()->delete();
            }

            return $order->load(['items', 'paymentMethod', 'statusLogs']);
        });

        return response()->json([
            'message' => 'Pesanan berhasil dibuat.',
            'data' => $order,
        ], 201);
    }

    public function index(Request $request): JsonResponse
    {
        $orders = $request->user()
            ->orders()
            ->with(['items', 'paymentMethod', 'shipment'])
            ->latest()
            ->paginate(15);

        return response()->json($orders);
    }

    public function show(Request $request, Order $order): JsonResponse
    {
        if ($order->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Pesanan tidak ditemukan.'], 404);
        }

        $order->load(['items', 'paymentMethod', 'statusLogs', 'shipment', 'returns.items']);

        return response()->json([
            'data' => $order,
        ]);
    }

    public function uploadPaymentProof(Request $request, Order $order): JsonResponse
    {
        if ($order->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Pesanan tidak ditemukan.'], 404);
        }

        if ($order->status !== 'pending_payment') {
            return response()->json([
                'message' => 'Bukti pembayaran hanya dapat diunggah untuk pesanan berstatus menunggu bayar.',
            ], 422);
        }

        $request->validate([
            'payment_proof' => ['required', 'file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:5120'],
        ]);

        $file = $request->file('payment_proof');
        $finfo = new \finfo(FILEINFO_MIME_TYPE);
        $realMime = $finfo->file($file->getRealPath());
        $allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

        if (! in_array($realMime, $allowedMimes, true)) {
            return response()->json(['message' => 'Format file bukti bayar tidak valid.'], 422);
        }

        $extension = $file->guessExtension() ?: 'bin';
        $filename = Str::random(40).'.'.$extension;
        $path = $file->storeAs('payment-proofs', $filename, 'public');

        DB::transaction(function () use ($request, $order, $path): void {
            $order->update([
                'payment_proof_url' => $path,
                'status' => 'verifying',
            ]);

            OrderStatusLog::create([
                'order_id' => $order->id,
                'status' => 'verifying',
                'notes' => 'Pembeli mengunggah bukti transfer manual.',
                'changed_by' => $request->user()->id,
            ]);
        });

        return response()->json([
            'message' => 'Bukti pembayaran berhasil diunggah. Menunggu verifikasi admin.',
            'data' => $order->fresh(['statusLogs']),
        ]);
    }

    public function requestReturn(Request $request, Order $order): JsonResponse
    {
        if ($order->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Pesanan tidak ditemukan.'], 404);
        }

        if (! in_array($order->status, ['shipped', 'completed'], true)) {
            return response()->json([
                'message' => 'Retur hanya dapat diajukan untuk pesanan yang sudah dikirim atau selesai.',
            ], 422);
        }

        $validated = $request->validate([
            'reason' => ['required', 'string', 'max:1000'],
            'return_type' => ['required', 'in:full,partial'],
            'evidence_urls' => ['nullable', 'array'],
            'evidence_urls.*' => ['string', 'max:255'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.order_item_id' => ['required', 'integer'],
            'items.*.qty_returned' => ['required', 'integer', 'min:1'],
        ]);

        $order->load('items');

        $orderReturn = DB::transaction(function () use ($request, $order, $validated): OrderReturn {
            $refundAmount = 0.0;

            foreach ($validated['items'] as $entry) {
                $orderItem = $order->items->firstWhere('id', $entry['order_item_id']);
                if (! $orderItem || (int) $entry['qty_returned'] > $orderItem->qty) {
                    throw ValidationException::withMessages([
                        'items' => ['Item retur tidak valid atau melebihi jumlah pembelian.'],
                    ]);
                }

                $netPerUnit = (float) $orderItem->unit_price - (float) $orderItem->applied_discount_per_unit;
                $refundAmount += $netPerUnit * (int) $entry['qty_returned'];
            }

            $orderReturn = OrderReturn::create([
                'order_id' => $order->id,
                'user_id' => $request->user()->id,
                'reason' => $validated['reason'],
                'evidence_urls' => $validated['evidence_urls'] ?? [],
                'return_type' => $validated['return_type'],
                'refund_amount' => round($refundAmount, 2),
                'status' => 'pending',
            ]);

            foreach ($validated['items'] as $entry) {
                $orderReturn->items()->create([
                    'order_item_id' => $entry['order_item_id'],
                    'qty_returned' => $entry['qty_returned'],
                ]);
            }

            return $orderReturn->load('items');
        });

        return response()->json([
            'message' => 'Pengajuan retur berhasil dikirim.',
            'data' => $orderReturn,
        ], 201);
    }

    private function calculateStubShippingCost(string $courierCode, int $weightGrams): float
    {
        $weightKg = max(1, (int) ceil($weightGrams / 1000));

        return match (strtolower($courierCode)) {
            'sicepat' => 8500 * $weightKg,
            'jnt' => 10000 * $weightKg,
            'jtr' => max(25000, 4500 * $weightKg),
            default => 9000 * $weightKg,
        };
    }

    private function generateInvoiceNumber(): string
    {
        return 'MP-'.now()->format('ymd').'-'.strtoupper(Str::random(4));
    }
}
