<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductVariant;
use App\Models\ProductWholesaleTier;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CatalogSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categoriesData = [
            ['name' => 'OPP Lem Tipis', 'slug' => 'opp-lem-tipis', 'sort_order' => 1],
            ['name' => 'OPP Lem Tebal', 'slug' => 'opp-lem-tebal', 'sort_order' => 2],
            ['name' => 'Super Tebal', 'slug' => 'super-tebal', 'sort_order' => 3],
            ['name' => 'Tanpa Lem', 'slug' => 'tanpa-lem', 'sort_order' => 4],
            ['name' => 'Gusset Roti', 'slug' => 'gusset-roti', 'sort_order' => 5],
            ['name' => 'Ziplock/Klip', 'slug' => 'ziplock-klip', 'sort_order' => 6],
        ];

        $categories = [];
        foreach ($categoriesData as $cat) {
            $categories[$cat['slug']] = Category::updateOrCreate(
                ['slug' => $cat['slug']],
                [
                    'name' => $cat['name'],
                    'icon_url' => null,
                    'sort_order' => $cat['sort_order'],
                ]
            );
        }

        $productsData = [
            [
                'category' => 'opp-lem-tipis',
                'name' => 'OPP Lem Tipis',
                'description' => 'Plastik OPP dengan lem tipis 30 mikron, 100 lembar per pak. Cocok untuk kue kering, stiker, dan aksesori.',
                'material_type' => 'OPP',
                'thickness_micron' => 30,
                'color' => 'Bening',
                'min_order_qty' => 1,
                'is_flash_sale' => true,
                'image' => 'assets/img/opp-tebal.jpg',
                'tiers' => [
                    ['min_qty' => 5, 'max_qty' => 9, 'discount_type' => 'fixed_amount', 'discount_value' => 1000],
                    ['min_qty' => 10, 'max_qty' => 49, 'discount_type' => 'fixed_amount', 'discount_value' => 1500],
                    ['min_qty' => 50, 'max_qty' => null, 'discount_type' => 'fixed_amount', 'discount_value' => 3000],
                ],
                'variants' => [
                    ['sku' => 'MP-OPP-TP-0812', 'size_label' => '8 × 12 cm', 'price' => 7500, 'flash_sale_price' => null, 'weight_grams' => 100, 'stock' => 180],
                    ['sku' => 'MP-OPP-TP-1015', 'size_label' => '10 × 15 cm', 'price' => 11000, 'flash_sale_price' => null, 'weight_grams' => 100, 'stock' => 120],
                    ['sku' => 'MP-OPP-TP-1220', 'size_label' => '12 × 20 cm', 'price' => 13500, 'flash_sale_price' => null, 'weight_grams' => 150, 'stock' => 84],
                    ['sku' => 'MP-OPP-TP-1525', 'size_label' => '15 × 25 cm', 'price' => 16000, 'flash_sale_price' => 12500, 'weight_grams' => 220, 'stock' => 92],
                ],
            ],
            [
                'category' => 'opp-lem-tebal',
                'name' => 'OPP Lem Tebal',
                'description' => 'Plastik OPP lem tebal 40 mikron, 100 lembar per pak. Lebih kaku dan mengkilap untuk kaos, hijab, dan retail.',
                'material_type' => 'OPP',
                'thickness_micron' => 40,
                'color' => 'Bening',
                'min_order_qty' => 1,
                'is_flash_sale' => true,
                'image' => 'assets/img/opp-super.jpg',
                'tiers' => [
                    ['min_qty' => 5, 'max_qty' => 9, 'discount_type' => 'fixed_amount', 'discount_value' => 2000],
                    ['min_qty' => 10, 'max_qty' => 49, 'discount_type' => 'fixed_amount', 'discount_value' => 3000],
                    ['min_qty' => 50, 'max_qty' => null, 'discount_type' => 'fixed_amount', 'discount_value' => 5000],
                ],
                'variants' => [
                    ['sku' => 'MP-OPP-TB-2030', 'size_label' => '20 × 30 cm', 'price' => 30000, 'flash_sale_price' => 24000, 'weight_grams' => 420, 'stock' => 68],
                    ['sku' => 'MP-OPP-TB-3040', 'size_label' => '30 × 40 cm', 'price' => 48000, 'flash_sale_price' => null, 'weight_grams' => 700, 'stock' => 51],
                ],
            ],
            [
                'category' => 'super-tebal',
                'name' => 'OPP Super Tebal',
                'description' => 'Plastik OPP super tebal 50 mikron dengan double seal, 100 lembar per pak. Ideal untuk pakaian berat dan paket retail.',
                'material_type' => 'OPP',
                'thickness_micron' => 50,
                'color' => 'Bening',
                'min_order_qty' => 1,
                'is_flash_sale' => false,
                'image' => 'assets/img/opp-super.jpg',
                'tiers' => [
                    ['min_qty' => 5, 'max_qty' => 9, 'discount_type' => 'fixed_amount', 'discount_value' => 2000],
                    ['min_qty' => 10, 'max_qty' => 49, 'discount_type' => 'fixed_amount', 'discount_value' => 4000],
                    ['min_qty' => 50, 'max_qty' => null, 'discount_type' => 'fixed_amount', 'discount_value' => 7000],
                ],
                'variants' => [
                    ['sku' => 'MP-OPP-SP-2535', 'size_label' => '25 × 35 cm', 'price' => 45000, 'flash_sale_price' => null, 'weight_grams' => 600, 'stock' => 45],
                ],
            ],
            [
                'category' => 'tanpa-lem',
                'name' => 'OPP Tanpa Lem',
                'description' => 'Plastik bening PP 30 mikron tanpa lem, 100 lembar per pak.',
                'material_type' => 'PP',
                'thickness_micron' => 30,
                'color' => 'Bening',
                'min_order_qty' => 1,
                'is_flash_sale' => false,
                'image' => 'assets/img/opp-tanpa-lem.jpg',
                'tiers' => [
                    ['min_qty' => 5, 'max_qty' => 9, 'discount_type' => 'fixed_amount', 'discount_value' => 500],
                    ['min_qty' => 10, 'max_qty' => 49, 'discount_type' => 'fixed_amount', 'discount_value' => 1000],
                    ['min_qty' => 50, 'max_qty' => null, 'discount_type' => 'fixed_amount', 'discount_value' => 2000],
                ],
                'variants' => [
                    ['sku' => 'MP-OPP-TL-1020', 'size_label' => '10 × 20 cm', 'price' => 9500, 'flash_sale_price' => null, 'weight_grams' => 180, 'stock' => 150],
                ],
            ],
            [
                'category' => 'gusset-roti',
                'name' => 'Gusset Roti',
                'description' => 'Kantong gusset roti sisi 5 cm, 100 lembar per pak. Favorit bakery dan UMKM makanan.',
                'material_type' => 'PP',
                'thickness_micron' => 30,
                'color' => 'Bening',
                'min_order_qty' => 1,
                'is_flash_sale' => true,
                'image' => 'assets/img/gusset-roti.jpg',
                'tiers' => [
                    ['min_qty' => 5, 'max_qty' => 9, 'discount_type' => 'fixed_amount', 'discount_value' => 1000],
                    ['min_qty' => 10, 'max_qty' => 49, 'discount_type' => 'fixed_amount', 'discount_value' => 2500],
                    ['min_qty' => 50, 'max_qty' => null, 'discount_type' => 'fixed_amount', 'discount_value' => 5000],
                ],
                'variants' => [
                    ['sku' => 'MP-GUS-1225', 'size_label' => '12 × 25 cm (Sisi 5 cm)', 'price' => 24000, 'flash_sale_price' => 18000, 'weight_grams' => 300, 'stock' => 90],
                ],
            ],
            [
                'category' => 'ziplock-klip',
                'name' => 'Ziplock Bening',
                'description' => 'Plastik ziplock klip bening 60 mikron bahan PE, 100 lembar per pak.',
                'material_type' => 'PE',
                'thickness_micron' => 60,
                'color' => 'Bening',
                'min_order_qty' => 1,
                'is_flash_sale' => true,
                'image' => 'assets/img/ziplock.jpg',
                'tiers' => [
                    ['min_qty' => 5, 'max_qty' => 9, 'discount_type' => 'fixed_amount', 'discount_value' => 1000],
                    ['min_qty' => 10, 'max_qty' => 49, 'discount_type' => 'fixed_amount', 'discount_value' => 2000],
                    ['min_qty' => 50, 'max_qty' => null, 'discount_type' => 'fixed_amount', 'discount_value' => 4000],
                ],
                'variants' => [
                    ['sku' => 'MP-ZIP-1015', 'size_label' => '10 × 15 cm', 'price' => 20000, 'flash_sale_price' => 15000, 'weight_grams' => 250, 'stock' => 110],
                ],
            ],
        ];

        foreach ($productsData as $item) {
            $slug = Str::slug($item['name']);
            $product = Product::updateOrCreate(
                ['slug' => $slug],
                [
                    'category_id' => $categories[$item['category']]->id,
                    'name' => $item['name'],
                    'description' => $item['description'],
                    'material_type' => $item['material_type'],
                    'thickness_micron' => $item['thickness_micron'],
                    'color' => $item['color'],
                    'min_order_qty' => $item['min_order_qty'],
                    'is_flash_sale' => $item['is_flash_sale'],
                    'flash_sale_end' => $item['is_flash_sale'] ? now()->addHours(12) : null,
                    'is_active' => true,
                ]
            );

            ProductImage::updateOrCreate(
                ['product_id' => $product->id, 'image_url' => $item['image']],
                ['is_primary' => true, 'sort_order' => 1]
            );

            foreach ($item['variants'] as $variant) {
                ProductVariant::updateOrCreate(
                    ['sku' => $variant['sku']],
                    [
                        'product_id' => $product->id,
                        'size_label' => $variant['size_label'],
                        'price' => $variant['price'],
                        'flash_sale_price' => $variant['flash_sale_price'],
                        'weight_grams' => $variant['weight_grams'],
                        'stock' => $variant['stock'],
                    ]
                );
            }

            foreach ($item['tiers'] as $tier) {
                ProductWholesaleTier::updateOrCreate(
                    [
                        'product_id' => $product->id,
                        'min_qty' => $tier['min_qty'],
                        'max_qty' => $tier['max_qty'],
                    ],
                    [
                        'discount_type' => $tier['discount_type'],
                        'discount_value' => $tier['discount_value'],
                    ]
                );
            }
        }
    }
}
