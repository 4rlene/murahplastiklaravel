<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Banner;
use App\Models\Category;
use App\Models\PaymentMethod;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Voucher;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CatalogController extends Controller
{
    public function home(): JsonResponse
    {
        $categories = Category::orderBy('sort_order')->get();
        $banners = Banner::where('is_active', true)->orderBy('sort_order')->get();
        $flashSaleProducts = Product::with(['category', 'images', 'variants', 'wholesaleTiers'])
            ->where('is_active', true)
            ->where('is_flash_sale', true)
            ->limit(8)
            ->get();

        $featuredProducts = Product::with(['category', 'images', 'variants', 'wholesaleTiers'])
            ->where('is_active', true)
            ->latest()
            ->limit(8)
            ->get();

        $paymentMethods = PaymentMethod::where('is_active', true)->get();
        $vouchers = Voucher::where('is_active', true)
            ->where('start_date', '<=', now())
            ->where('end_date', '>=', now())
            ->get(['id', 'code', 'discount_type', 'discount_value', 'max_discount', 'min_purchase', 'end_date']);

        return response()->json([
            'data' => [
                'banners' => $banners,
                'categories' => $categories,
                'flash_sale_products' => $flashSaleProducts,
                'featured_products' => $featuredProducts,
                'payment_methods' => $paymentMethods,
                'vouchers' => $vouchers,
            ],
        ]);
    }

    public function categories(): JsonResponse
    {
        $categories = Category::withCount(['products' => fn ($q) => $q->where('is_active', true)])
            ->orderBy('sort_order')
            ->get();

        return response()->json([
            'data' => $categories,
        ]);
    }

    public function products(Request $request): JsonResponse
    {
        $query = Product::with(['category', 'images', 'variants', 'wholesaleTiers'])
            ->where('is_active', true);

        if ($request->filled('category')) {
            $categorySlug = (string) $request->query('category');
            $query->whereHas('category', fn ($q) => $q->where('slug', $categorySlug));
        }

        if ($request->filled('material_type')) {
            $materials = explode(',', (string) $request->query('material_type'));
            $query->whereIn('material_type', $materials);
        }

        if ($request->filled('thickness_micron')) {
            $thicknesses = array_map('intval', explode(',', (string) $request->query('thickness_micron')));
            $query->whereIn('thickness_micron', $thicknesses);
        }

        if ($request->filled('color')) {
            $query->where('color', $request->query('color'));
        }

        if ($request->boolean('is_flash_sale')) {
            $query->where('is_flash_sale', true);
        }

        if ($request->filled('size')) {
            $size = (string) $request->query('size');
            $query->whereHas('variants', fn ($q) => $q->where('size_label', 'like', "%{$size}%"));
        }

        if ($request->filled('min_price')) {
            $minPrice = (float) $request->query('min_price');
            $query->whereHas('variants', fn ($q) => $q->where('price', '>=', $minPrice));
        }

        if ($request->filled('max_price')) {
            $maxPrice = (float) $request->query('max_price');
            $query->whereHas('variants', fn ($q) => $q->where('price', '<=', $maxPrice));
        }

        if ($request->filled('search')) {
            $search = trim((string) $request->query('search'));
            $query->where(function ($q) use ($search): void {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('material_type', 'like', "%{$search}%")
                    ->orWhereHas('variants', fn ($vq) => $vq->where('size_label', 'like', "%{$search}%")
                        ->orWhere('sku', 'like', "%{$search}%"));
            });
        }

        $sort = $request->query('sort', 'latest');
        match ($sort) {
            'price_asc' => $query->orderBy(
                ProductVariant::select('price')
                    ->whereColumn('product_id', 'products.id')
                    ->orderBy('price')
                    ->limit(1)
            ),
            'price_desc' => $query->orderByDesc(
                ProductVariant::select('price')
                    ->whereColumn('product_id', 'products.id')
                    ->orderBy('price')
                    ->limit(1)
            ),
            default => $query->latest(),
        };

        $perPage = min(50, max(1, (int) $request->query('per_page', 12)));

        return response()->json($query->paginate($perPage));
    }

    public function show(string $slug): JsonResponse
    {
        $product = Product::with(['category', 'images', 'variants', 'wholesaleTiers'])
            ->where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        return response()->json([
            'data' => $product,
        ]);
    }

    public function recommendSize(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'width_cm' => ['required', 'numeric', 'min:1'],
            'length_cm' => ['required', 'numeric', 'min:1'],
            'thickness_cm' => ['nullable', 'numeric', 'min:0'],
            'with_glue' => ['nullable', 'boolean'],
        ]);

        $thickness = (float) ($validated['thickness_cm'] ?? 0);
        $withGlue = (bool) ($validated['with_glue'] ?? true);

        $requiredWidth = round((float) $validated['width_cm'] + $thickness + 2, 1);
        $requiredLength = round((float) $validated['length_cm'] + $thickness + ($withGlue ? 4 : 3), 1);

        $availableSizes = [
            ['label' => '8 × 12 cm', 'w' => 8, 'h' => 12],
            ['label' => '10 × 15 cm', 'w' => 10, 'h' => 15],
            ['label' => '10 × 20 cm', 'w' => 10, 'h' => 20],
            ['label' => '12 × 20 cm', 'w' => 12, 'h' => 20],
            ['label' => '12 × 25 cm', 'w' => 12, 'h' => 25],
            ['label' => '15 × 25 cm', 'w' => 15, 'h' => 25],
            ['label' => '20 × 30 cm', 'w' => 20, 'h' => 30],
            ['label' => '25 × 35 cm', 'w' => 25, 'h' => 35],
            ['label' => '30 × 40 cm', 'w' => 30, 'h' => 40],
        ];

        $matched = collect($availableSizes)->first(
            fn (array $size) => $size['w'] >= $requiredWidth && $size['h'] >= $requiredLength
        );

        return response()->json([
            'data' => [
                'required_min_width_cm' => $requiredWidth,
                'required_min_length_cm' => $requiredLength,
                'recommended_size' => $matched ? $matched['label'] : '30 × 40 cm',
                'is_custom_size_needed' => $matched === null,
            ],
        ]);
    }
}
