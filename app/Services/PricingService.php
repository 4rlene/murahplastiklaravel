<?php

namespace App\Services;

use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\ProductWholesaleTier;
use App\Models\Voucher;
use Illuminate\Support\Collection;
use Illuminate\Validation\ValidationException;

class PricingService
{
    /**
     * Calculate line items, mixed-size wholesale discounts, weights, and optional voucher discount.
     *
     * @param  array<int, array{variant_id: int, qty: int}>  $requestedItems
     * @param  Collection<int, ProductVariant>|null  $preloadedVariants
     * @return array{
     *     items: array<int, array<string, mixed>>,
     *     subtotal: float,
     *     wholesale_discount: float,
     *     voucher: Voucher|null,
     *     voucher_discount: float,
     *     total_weight_grams: int,
     *     grand_total: float
     * }
     */
    public function calculate(
        array $requestedItems,
        ?string $voucherCode = null,
        float $shippingCost = 0,
        ?Collection $preloadedVariants = null,
        ?Voucher $preloadedVoucher = null,
    ): array {
        if ($requestedItems === []) {
            throw ValidationException::withMessages([
                'items' => ['Keranjang belanja kosong.'],
            ]);
        }

        $variantIds = collect($requestedItems)->pluck('variant_id')->unique()->values();
        $variants = $preloadedVariants ?? ProductVariant::with(['product.wholesaleTiers'])
            ->whereIn('id', $variantIds)
            ->get()
            ->keyBy('id');

        $groupedQtyByProduct = [];
        foreach ($requestedItems as $row) {
            /** @var ProductVariant|null $variant */
            $variant = $variants->get($row['variant_id']);
            if (! $variant || ! $variant->product || ! $variant->product->is_active) {
                throw ValidationException::withMessages([
                    'items' => ['Produk atau varian tidak tersedia.'],
                ]);
            }

            $qty = (int) $row['qty'];
            if ($qty < 1) {
                throw ValidationException::withMessages([
                    'items' => ['Jumlah pembelian minimal 1 pak per varian.'],
                ]);
            }

            $productId = $variant->product_id;
            $groupedQtyByProduct[$productId] = ($groupedQtyByProduct[$productId] ?? 0) + $qty;
        }

        foreach ($groupedQtyByProduct as $productId => $totalProductQty) {
            $firstVariant = $variants->firstWhere('product_id', $productId);
            /** @var Product $product */
            $product = $firstVariant->product;
            if ($totalProductQty < $product->min_order_qty) {
                throw ValidationException::withMessages([
                    'items' => ["Produk {$product->name} minimal pembelian {$product->min_order_qty} pak."],
                ]);
            }
        }

        $now = now();
        $calculatedItems = [];
        $subtotal = 0.0;
        $wholesaleDiscountTotal = 0.0;
        $totalWeightGrams = 0;

        foreach ($requestedItems as $row) {
            /** @var ProductVariant $variant */
            $variant = $variants->get($row['variant_id']);
            $product = $variant->product;
            $qty = (int) $row['qty'];
            $totalProductQty = $groupedQtyByProduct[$product->id];

            $isFlashSaleActive = $product->is_flash_sale
                && $variant->flash_sale_price !== null
                && ($product->flash_sale_end === null || $product->flash_sale_end->gt($now));

            $unitPrice = (float) ($isFlashSaleActive ? $variant->flash_sale_price : $variant->price);

            $discountPerUnit = 0.0;
            if (! $isFlashSaleActive) {
                $tier = $this->resolveWholesaleTier($product->wholesaleTiers, $totalProductQty);
                if ($tier) {
                    $discountPerUnit = $tier->discount_type === 'percentage'
                        ? round($unitPrice * ((float) $tier->discount_value / 100), 2)
                        : min($unitPrice, (float) $tier->discount_value);
                }
            }

            $effectiveUnitPrice = max(0.0, $unitPrice - $discountPerUnit);
            $lineBaseSubtotal = $unitPrice * $qty;
            $lineDiscount = $discountPerUnit * $qty;
            $lineSubtotal = $effectiveUnitPrice * $qty;
            $lineWeight = $variant->weight_grams * $qty;

            $subtotal += $lineBaseSubtotal;
            $wholesaleDiscountTotal += $lineDiscount;
            $totalWeightGrams += $lineWeight;

            $calculatedItems[] = [
                'product_id' => $product->id,
                'variant_id' => $variant->id,
                'product_name' => $product->name,
                'size_label' => $variant->size_label,
                'sku' => $variant->sku,
                'is_flash_sale' => $isFlashSaleActive,
                'unit_price' => $unitPrice,
                'applied_discount_per_unit' => $discountPerUnit,
                'effective_unit_price' => $effectiveUnitPrice,
                'qty' => $qty,
                'weight_grams' => $lineWeight,
                'subtotal' => $lineSubtotal,
            ];
        }

        $netAfterWholesale = max(0.0, $subtotal - $wholesaleDiscountTotal);
        $voucher = $preloadedVoucher;
        $voucherDiscount = 0.0;

        if ($voucherCode !== null && trim($voucherCode) !== '') {
            $voucher ??= Voucher::where('code', strtoupper(trim($voucherCode)))->first();
            $voucherDiscount = $this->calculateVoucherDiscount($voucher, $netAfterWholesale, $shippingCost);
        }

        $grandTotal = max(0.0, $netAfterWholesale + $shippingCost - $voucherDiscount);

        return [
            'items' => $calculatedItems,
            'subtotal' => round($subtotal, 2),
            'wholesale_discount' => round($wholesaleDiscountTotal, 2),
            'voucher' => $voucher,
            'voucher_discount' => round($voucherDiscount, 2),
            'total_weight_grams' => $totalWeightGrams,
            'grand_total' => round($grandTotal, 2),
        ];
    }

    public function calculateVoucherDiscount(?Voucher $voucher, float $netSubtotal, float $shippingCost): float
    {
        if (! $voucher || ! $voucher->is_active) {
            throw ValidationException::withMessages([
                'voucher_code' => ['Kode voucher tidak valid atau tidak aktif.'],
            ]);
        }

        $now = now();
        if ($voucher->start_date->gt($now) || $voucher->end_date->lt($now)) {
            throw ValidationException::withMessages([
                'voucher_code' => ['Masa berlaku voucher sudah habis atau belum dimulai.'],
            ]);
        }

        if ($voucher->quota > 0 && $voucher->used_count >= $voucher->quota) {
            throw ValidationException::withMessages([
                'voucher_code' => ['Kuota voucher sudah habis.'],
            ]);
        }

        if ($netSubtotal < (float) $voucher->min_purchase) {
            throw ValidationException::withMessages([
                'voucher_code' => ['Total belanja belum memenuhi minimal pembelian voucher.'],
            ]);
        }

        return match ($voucher->discount_type) {
            'percentage' => (function () use ($voucher, $netSubtotal): float {
                $discount = round($netSubtotal * ((float) $voucher->discount_value / 100), 2);
                if ($voucher->max_discount !== null) {
                    $discount = min($discount, (float) $voucher->max_discount);
                }

                return min($netSubtotal, $discount);
            })(),
            'fixed_amount' => min($netSubtotal, (float) $voucher->discount_value),
            'free_shipping' => min($shippingCost, (float) $voucher->discount_value),
            default => 0.0,
        };
    }

    /**
     * @param  Collection<int, ProductWholesaleTier>  $tiers
     */
    private function resolveWholesaleTier(Collection $tiers, int $totalQty): ?ProductWholesaleTier
    {
        return $tiers
            ->filter(fn (ProductWholesaleTier $tier) => $totalQty >= $tier->min_qty
                && ($tier->max_qty === null || $totalQty <= $tier->max_qty))
            ->sortByDesc('min_qty')
            ->first();
    }
}
