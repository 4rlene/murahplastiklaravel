<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdminActivityLog;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Voucher;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class AdminCatalogController extends Controller
{
    public function products(): JsonResponse
    {
        $products = Product::with(['category', 'variants', 'images', 'wholesaleTiers'])
            ->latest()
            ->paginate(20);

        return response()->json($products);
    }

    public function storeProduct(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'name' => ['required', 'string', 'max:200'],
            'description' => ['nullable', 'string'],
            'material_type' => ['nullable', 'string', 'max:50'],
            'thickness_micron' => ['nullable', 'integer', 'min:1'],
            'color' => ['nullable', 'string', 'max:50'],
            'min_order_qty' => ['nullable', 'integer', 'min:1'],
            'variants' => ['required', 'array', 'min:1'],
            'variants.*.sku' => ['required', 'string', 'max:100', 'unique:product_variants,sku'],
            'variants.*.size_label' => ['required', 'string', 'max:100'],
            'variants.*.price' => ['required', 'numeric', 'min:0'],
            'variants.*.weight_grams' => ['required', 'integer', 'min:1'],
            'variants.*.stock' => ['required', 'integer', 'min:0'],
        ]);

        $product = DB::transaction(function () use ($request, $validated): Product {
            $product = Product::create([
                'category_id' => $validated['category_id'],
                'name' => $validated['name'],
                'slug' => Str::slug($validated['name']).'-'.Str::lower(Str::random(4)),
                'description' => $validated['description'] ?? null,
                'material_type' => $validated['material_type'] ?? null,
                'thickness_micron' => $validated['thickness_micron'] ?? null,
                'color' => $validated['color'] ?? null,
                'min_order_qty' => $validated['min_order_qty'] ?? 1,
                'is_active' => true,
            ]);

            foreach ($validated['variants'] as $variant) {
                $product->variants()->create($variant);
            }

            AdminActivityLog::create([
                'user_id' => $request->user()->id,
                'action' => 'create_product',
                'target_table' => 'products',
                'target_id' => $product->id,
                'old_values' => null,
                'new_values' => ['name' => $product->name],
                'ip_address' => $request->ip(),
            ]);

            return $product->load(['variants', 'category']);
        });

        return response()->json([
            'message' => 'Produk berhasil ditambahkan.',
            'data' => $product,
        ], 201);
    }

    public function updateStock(Request $request, ProductVariant $variant): JsonResponse
    {
        $validated = $request->validate([
            'stock' => ['required', 'integer', 'min:0'],
            'price' => ['sometimes', 'numeric', 'min:0'],
        ]);

        $oldValues = [
            'stock' => $variant->stock,
            'price' => $variant->price,
        ];

        $variant->update($validated);

        AdminActivityLog::create([
            'user_id' => $request->user()->id,
            'action' => 'update_variant_stock',
            'target_table' => 'product_variants',
            'target_id' => $variant->id,
            'old_values' => $oldValues,
            'new_values' => $validated,
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'message' => 'Stok varian berhasil diperbarui.',
            'data' => $variant->fresh(),
        ]);
    }

    public function vouchers(): JsonResponse
    {
        return response()->json([
            'data' => Voucher::latest()->get(),
        ]);
    }

    public function storeVoucher(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:50', 'unique:vouchers,code'],
            'discount_type' => ['required', 'in:percentage,fixed_amount,free_shipping'],
            'discount_value' => ['required', 'numeric', 'min:0'],
            'max_discount' => ['nullable', 'numeric', 'min:0'],
            'min_purchase' => ['nullable', 'numeric', 'min:0'],
            'quota' => ['required', 'integer', 'min:0'],
            'start_date' => ['required', 'date'],
            'end_date' => ['required', 'date', 'after_or_equal:start_date'],
        ]);

        $voucher = Voucher::create([
            ...$validated,
            'code' => strtoupper(trim($validated['code'])),
            'min_purchase' => $validated['min_purchase'] ?? 0,
            'used_count' => 0,
            'is_active' => true,
        ]);

        AdminActivityLog::create([
            'user_id' => $request->user()->id,
            'action' => 'create_voucher',
            'target_table' => 'vouchers',
            'target_id' => $voucher->id,
            'old_values' => null,
            'new_values' => ['code' => $voucher->code],
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'message' => 'Voucher berhasil dibuat.',
            'data' => $voucher,
        ], 201);
    }
}
