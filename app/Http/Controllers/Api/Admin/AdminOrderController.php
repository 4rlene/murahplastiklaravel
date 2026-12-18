<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdminActivityLog;
use App\Models\Order;
use App\Models\OrderReturn;
use App\Models\OrderShipment;
use App\Models\OrderStatusLog;
use App\Models\ProductVariant;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class AdminOrderController extends Controller
{
    public function dashboard(): JsonResponse
    {
        $completedRevenue = (float) Order::where('status', 'completed')->sum('grand_total');
        $pendingVerification = Order::where('status', 'verifying')->count();
        $readyToShip = Order::where('status', 'processing')->count();
        $shippedCount = Order::where('status', 'shipped')->count();
        $lowStockVariants = ProductVariant::where('stock', '<=', 20)->count();

        return response()->json([
            'data' => [
                'completed_revenue' => $completedRevenue,
                'pending_verification' => $pendingVerification,
                'ready_to_ship' => $readyToShip,
                'shipped_count' => $shippedCount,
                'low_stock_variants' => $lowStockVariants,
            ],
        ]);
    }

    public function index(Request $request): JsonResponse
    {
        $query = Order::with(['user:id,uuid,name,email,phone', 'items', 'paymentMethod', 'shipment'])
            ->latest();

        if ($request->filled('status')) {
            $query->where('status', $request->query('status'));
        }

        if ($request->filled('search')) {
            $search = trim((string) $request->query('search'));
            $query->where(function ($q) use ($search): void {
                $q->where('invoice_number', 'like', "%{$search}%")
                    ->orWhereHas('user', fn ($uq) => $uq->where('name', 'like', "%{$search}%"));
            });
        }

        return response()->json($query->paginate(20));
    }

    public function show(Order $order): JsonResponse
    {
        $order->load(['user:id,uuid,name,email,phone', 'items', 'paymentMethod', 'statusLogs.changedBy:id,name,role', 'shipment', 'returns.items']);

        return response()->json(['data' => $order]);
    }

    public function verifyPayment(Request $request, Order $order): JsonResponse
    {
        $validated = $request->validate([
            'approved' => ['required', 'boolean'],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        if (! in_array($order->status, ['pending_payment', 'verifying'], true)) {
            return response()->json([
                'message' => 'Status pesanan saat ini tidak dapat diverifikasi.',
            ], 422);
        }

        $oldStatus = $order->status;
        $newStatus = $validated['approved'] ? 'processing' : 'cancelled';

        DB::transaction(function () use ($request, $order, $validated, $oldStatus, $newStatus): void {
            if (! $validated['approved']) {
                $order->load('items');
                foreach ($order->items as $item) {
                    ProductVariant::where('id', $item->variant_id)->increment('stock', $item->qty);
                }
            }

            $order->update(['status' => $newStatus]);

            OrderStatusLog::create([
                'order_id' => $order->id,
                'status' => $newStatus,
                'notes' => $validated['notes'] ?? ($validated['approved']
                    ? 'Pembayaran diverifikasi oleh admin.'
                    : 'Pembayaran ditolak dan pesanan dibatalkan.'),
                'changed_by' => $request->user()->id,
            ]);

            AdminActivityLog::create([
                'user_id' => $request->user()->id,
                'action' => $validated['approved'] ? 'approve_payment' : 'reject_payment',
                'target_table' => 'orders',
                'target_id' => $order->id,
                'old_values' => ['status' => $oldStatus],
                'new_values' => ['status' => $newStatus],
                'ip_address' => $request->ip(),
            ]);
        });

        return response()->json([
            'message' => $validated['approved'] ? 'Pembayaran disetujui.' : 'Pesanan dibatalkan dan stok dikembalikan.',
            'data' => $order->fresh(['statusLogs']),
        ]);
    }

    /**
     * Stub endpoint for creating Everpro shipment / waybill until sandbox credentials are available.
     */
    public function createShipment(Request $request, Order $order): JsonResponse
    {
        if (! in_array($order->status, ['processing', 'shipped'], true)) {
            return response()->json([
                'message' => 'Pengiriman hanya dapat dibuat untuk pesanan berstatus diproses.',
            ], 422);
        }

        $validated = $request->validate([
            'waybill_number' => ['nullable', 'string', 'max:100'],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $shipment = DB::transaction(function () use ($request, $order, $validated): OrderShipment {
            $oldStatus = $order->status;
            $waybill = $validated['waybill_number'] ?? ('EVP-STUB-'.strtoupper(Str::random(8)));

            $shipment = OrderShipment::updateOrCreate(
                ['order_id' => $order->id],
                [
                    'everpro_order_id' => 'STUB-'.strtoupper(Str::random(10)),
                    'waybill_number' => $waybill,
                    'label_pdf_url' => null,
                    'tracking_history' => [
                        [
                            'status' => 'pickup_scheduled',
                            'description' => 'Placeholder pengiriman (Everpro sandbox belum terhubung).',
                            'timestamp' => now()->toISOString(),
                        ],
                    ],
                    'shipped_at' => now(),
                ]
            );

            $order->update(['status' => 'shipped']);

            OrderStatusLog::create([
                'order_id' => $order->id,
                'status' => 'shipped',
                'notes' => $validated['notes'] ?? "Resi diterbitkan: {$waybill}",
                'changed_by' => $request->user()->id,
            ]);

            AdminActivityLog::create([
                'user_id' => $request->user()->id,
                'action' => 'create_shipment',
                'target_table' => 'orders',
                'target_id' => $order->id,
                'old_values' => ['status' => $oldStatus],
                'new_values' => ['status' => 'shipped', 'waybill_number' => $waybill],
                'ip_address' => $request->ip(),
            ]);

            return $shipment;
        });

        return response()->json([
            'message' => 'Data pengiriman placeholder berhasil dibuat (Everpro sandbox belum terhubung).',
            'provider' => 'everpro_stub',
            'data' => $shipment,
        ]);
    }

    public function returnsIndex(): JsonResponse
    {
        $returns = OrderReturn::with(['order:id,uuid,invoice_number', 'user:id,uuid,name', 'items.orderItem'])
            ->latest()
            ->paginate(20);

        return response()->json($returns);
    }

    public function processReturn(Request $request, OrderReturn $orderReturn): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:approved,rejected,completed'],
            'admin_notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $oldStatus = $orderReturn->status;

        DB::transaction(function () use ($request, $orderReturn, $validated, $oldStatus): void {
            $orderReturn->update([
                'status' => $validated['status'],
                'admin_notes' => $validated['admin_notes'] ?? $orderReturn->admin_notes,
            ]);

            AdminActivityLog::create([
                'user_id' => $request->user()->id,
                'action' => 'process_return',
                'target_table' => 'order_returns',
                'target_id' => $orderReturn->id,
                'old_values' => ['status' => $oldStatus],
                'new_values' => ['status' => $validated['status']],
                'ip_address' => $request->ip(),
            ]);
        });

        return response()->json([
            'message' => 'Status retur berhasil diperbarui.',
            'data' => $orderReturn->fresh(),
        ]);
    }

    public function salesReport(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'start_date' => ['nullable', 'date'],
            'end_date' => ['nullable', 'date'],
        ]);

        $query = Order::with(['user:id,uuid,name', 'items'])
            ->where('status', 'completed');

        if (! empty($validated['start_date'])) {
            $query->whereDate('created_at', '>=', $validated['start_date']);
        }
        if (! empty($validated['end_date'])) {
            $query->whereDate('created_at', '<=', $validated['end_date']);
        }

        $orders = $query->latest()->get();

        return response()->json([
            'data' => [
                'total_orders' => $orders->count(),
                'total_revenue' => (float) $orders->sum('grand_total'),
                'orders' => $orders,
            ],
        ]);
    }
}
