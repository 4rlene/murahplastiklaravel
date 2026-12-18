<?php

namespace Database\Seeders;

use App\Models\Banner;
use App\Models\PaymentMethod;
use App\Models\StoreProfile;
use App\Models\Voucher;
use Illuminate\Database\Seeder;

class StoreAndPromoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        StoreProfile::updateOrCreate(
            ['id' => 1],
            [
                'store_name' => 'Murah Plastik by MUPA Group',
                'phone' => '0812-8888-6720',
                'origin_subdistrict_id' => null,
                'origin_postal_code' => '15111',
                'origin_address' => 'Gudang Murah Plastik, Tangerang, Banten',
                'origin_latitude' => null,
                'origin_longitude' => null,
            ]
        );

        PaymentMethod::updateOrCreate(
            ['bank_name' => 'BCA', 'account_number' => '1234567890'],
            [
                'account_holder' => 'MUPA Group',
                'logo_url' => null,
                'is_active' => true,
            ]
        );

        Banner::updateOrCreate(
            ['title' => 'Koleksi Andalan Usaha'],
            [
                'image_url' => 'assets/img/packing-lifestyle.jpg',
                'target_url' => null,
                'position' => 'home_hero',
                'sort_order' => 1,
                'is_active' => true,
            ]
        );

        $vouchers = [
            [
                'code' => 'MUPABARU',
                'discount_type' => 'percentage',
                'discount_value' => 10,
                'max_discount' => null,
                'min_purchase' => 100000,
                'quota' => 500,
            ],
            [
                'code' => 'GROSIR50',
                'discount_type' => 'fixed_amount',
                'discount_value' => 25000,
                'max_discount' => null,
                'min_purchase' => 100000,
                'quota' => 200,
            ],
            [
                'code' => 'ONGKIR10',
                'discount_type' => 'free_shipping',
                'discount_value' => 10000,
                'max_discount' => 10000,
                'min_purchase' => 0,
                'quota' => 300,
            ],
            [
                'code' => 'GROSIR10',
                'discount_type' => 'percentage',
                'discount_value' => 10,
                'max_discount' => null,
                'min_purchase' => 0,
                'quota' => 300,
            ],
        ];

        foreach ($vouchers as $voucher) {
            Voucher::updateOrCreate(
                ['code' => $voucher['code']],
                [
                    'discount_type' => $voucher['discount_type'],
                    'discount_value' => $voucher['discount_value'],
                    'max_discount' => $voucher['max_discount'],
                    'min_purchase' => $voucher['min_purchase'],
                    'quota' => $voucher['quota'],
                    'used_count' => 0,
                    'start_date' => now()->subDay(),
                    'end_date' => now()->addYear(),
                    'is_active' => true,
                ]
            );
        }
    }
}
