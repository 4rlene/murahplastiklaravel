<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\UserAddress;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = [
            [
                'email' => 'owner@murahplastic.id',
                'name' => 'Owner Murah Plastik',
                'phone' => '0812-8888-6720',
                'role' => 'owner',
            ],
            [
                'email' => 'gudang@murahplastic.id',
                'name' => 'Rina Gudang',
                'phone' => '0813-1122-3344',
                'role' => 'admin',
            ],
            [
                'email' => 'cs@murahplastic.id',
                'name' => 'Dina CS',
                'phone' => '0812-9900-1122',
                'role' => 'admin',
            ],
            [
                'email' => 'nadia.putri@example.com',
                'name' => 'Nadia Putri',
                'phone' => '0812-3456-7890',
                'role' => 'customer',
            ],
        ];

        $customer = null;

        foreach ($users as $data) {
            $user = User::firstOrNew(['email' => $data['email']]);
            if (! $user->exists) {
                $user->uuid = (string) Str::uuid();
            }
            $user->name = $data['name'];
            $user->phone = $data['phone'];
            $user->password = Hash::make('password');
            $user->role = $data['role'];
            $user->is_active = true;
            $user->email_verified_at ??= now();
            $user->save();

            if ($data['email'] === 'nadia.putri@example.com') {
                $customer = $user;
            }
        }

        UserAddress::updateOrCreate(
            [
                'user_id' => $customer->id,
                'postal_code' => '16415',
                'full_address' => 'Jl. Melati No. 18, RT 03/RW 02. Rumah pagar putih, dekat toko roti.',
            ],
            [
                'recipient_name' => 'Nadia Putri',
                'phone' => '0812-3456-7890',
                'province' => 'Jawa Barat',
                'city' => 'Kota Depok',
                'district' => 'Cilodong',
                'subdistrict' => 'Sukamaju',
                'everpro_subdistrict_id' => null,
                'latitude' => null,
                'longitude' => null,
                'is_default' => true,
            ]
        );
    }
}
