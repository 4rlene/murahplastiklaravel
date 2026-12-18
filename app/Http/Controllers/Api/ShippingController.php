<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\StoreProfile;
use App\Models\UserAddress;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ShippingController extends Controller
{
    /**
     * Stub endpoint for Everpro courier rates until sandbox credentials are available.
     */
    public function rates(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'address_id' => ['required', 'integer'],
            'total_weight_grams' => ['nullable', 'integer', 'min:1'],
        ]);

        $address = UserAddress::where('id', $validated['address_id'])
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        $storeProfile = StoreProfile::first();
        $weightGrams = (int) ($validated['total_weight_grams'] ?? 1000);
        $weightKg = max(1, (int) ceil($weightGrams / 1000));

        return response()->json([
            'message' => 'Tarif kurir placeholder (Everpro sandbox belum terhubung).',
            'provider' => 'everpro_stub',
            'data' => [
                'origin' => [
                    'subdistrict_id' => $storeProfile?->origin_subdistrict_id,
                    'postal_code' => $storeProfile?->origin_postal_code,
                ],
                'destination' => [
                    'address_id' => $address->id,
                    'subdistrict_id' => $address->everpro_subdistrict_id,
                    'postal_code' => $address->postal_code,
                ],
                'total_weight_grams' => $weightGrams,
                'rates' => [
                    [
                        'courier_code' => 'jne',
                        'courier_service' => 'JNE REG',
                        'service_type' => 'Reguler',
                        'cost' => 9000 * $weightKg,
                        'etd' => '2-3 hari kerja',
                    ],
                    [
                        'courier_code' => 'sicepat',
                        'courier_service' => 'SiCepat REG',
                        'service_type' => 'Reguler',
                        'cost' => 8500 * $weightKg,
                        'etd' => '2-3 hari kerja',
                    ],
                    [
                        'courier_code' => 'jnt',
                        'courier_service' => 'J&T EZ',
                        'service_type' => 'Reguler',
                        'cost' => 10000 * $weightKg,
                        'etd' => '1-3 hari kerja',
                    ],
                    [
                        'courier_code' => 'jtr',
                        'courier_service' => 'JNE Trucking (Kargo)',
                        'service_type' => 'Kargo',
                        'cost' => max(25000, 4500 * $weightKg),
                        'etd' => '4-7 hari kerja',
                    ],
                ],
            ],
        ]);
    }
}
