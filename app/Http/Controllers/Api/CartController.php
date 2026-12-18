<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CartItem;
use App\Services\PricingService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CartController extends Controller
{
    public function __construct(private readonly PricingService $pricing)
    {
    }

    public function index(Request $request): JsonResponse
    {
        $cartItems = $request->user()
            ->cartItems()
            ->with(['variant.product.wholesaleTiers'])
            ->get();

        if ($cartItems->isEmpty()) {
            return response()->json([
                'data' => [
                    'items' => [],
                    'subtotal' => 0,
                    'wholesale_discount' => 0,
                    'total_weight_grams' => 0,
                    'grand_total' => 0,
                ],
            ]);
        }

        $requested = $cartItems->map(fn (CartItem $item) => [
            'variant_id' => $item->variant_id,
            'qty' => $item->qty,
        ])->all();

        $summary = $this->pricing->calculate(
            $requested,
            $request->query('voucher_code')
        );

        return response()->json([
            'data' => [
                'items' => collect($summary['items'])->map(function (array $line) use ($cartItems): array {
                    $cartItem = $cartItems->firstWhere('variant_id', $line['variant_id']);

                    return [
                        'cart_item_id' => $cartItem?->id,
                        ...$line,
                    ];
                })->values(),
                'subtotal' => $summary['subtotal'],
                'wholesale_discount' => $summary['wholesale_discount'],
                'voucher_discount' => $summary['voucher_discount'],
                'total_weight_grams' => $summary['total_weight_grams'],
                'grand_total' => $summary['grand_total'],
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'items' => ['required', 'array', 'min:1'],
            'items.*.variant_id' => ['required', 'integer', 'exists:product_variants,id'],
            'items.*.qty' => ['required', 'integer', 'min:1'],
        ]);

        $user = $request->user();

        foreach ($validated['items'] as $entry) {
            $cartItem = CartItem::firstOrNew([
                'user_id' => $user->id,
                'variant_id' => $entry['variant_id'],
            ]);
            $cartItem->qty = ($cartItem->exists ? $cartItem->qty : 0) + (int) $entry['qty'];
            $cartItem->save();
        }

        return $this->index($request);
    }

    public function update(Request $request, CartItem $cartItem): JsonResponse
    {
        if ($cartItem->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Item keranjang tidak ditemukan.'], 404);
        }

        $validated = $request->validate([
            'qty' => ['required', 'integer', 'min:1'],
        ]);

        $cartItem->update(['qty' => $validated['qty']]);

        return $this->index($request);
    }

    public function destroy(Request $request, CartItem $cartItem): JsonResponse
    {
        if ($cartItem->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Item keranjang tidak ditemukan.'], 404);
        }

        $cartItem->delete();

        return $this->index($request);
    }
}
