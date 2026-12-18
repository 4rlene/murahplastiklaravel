<?php

namespace Tests\Feature;

use App\Models\AdminActivityLog;
use App\Models\Order;
use App\Models\PaymentMethod;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\User;
use Database\Seeders\CatalogSeeder;
use Database\Seeders\StoreAndPromoSeeder;
use Database\Seeders\UserSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ApiFlowTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed([
            UserSeeder::class,
            StoreAndPromoSeeder::class,
            CatalogSeeder::class,
        ]);
    }

    public function test_auth_and_address_flow(): void
    {
        $register = $this->postJson('/api/auth/register', [
            'name' => 'Budi Santoso',
            'email' => 'budi@example.com',
            'phone' => '081299990000',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
        ]);

        $register->assertCreated()
            ->assertJsonStructure([
                'data' => ['user' => ['uuid', 'name', 'email', 'role'], 'token'],
            ]);

        $token = $register->json('data.token');

        $this->withToken($token)
            ->getJson('/api/auth/me')
            ->assertOk()
            ->assertJsonPath('data.email', 'budi@example.com');

        $address = $this->withToken($token)
            ->postJson('/api/addresses', [
                'recipient_name' => 'Budi Santoso',
                'phone' => '081299990000',
                'province' => 'Jawa Barat',
                'city' => 'Kota Bandung',
                'district' => 'Coblong',
                'subdistrict' => 'Dago',
                'postal_code' => '40135',
                'full_address' => 'Jl. Ir. H. Juanda No. 10',
            ]);

        $address->assertCreated()
            ->assertJsonPath('data.is_default', true);

        $this->withToken($token)
            ->postJson('/api/auth/logout')
            ->assertOk();
    }

    public function test_catalog_filters_and_size_recommendation(): void
    {
        $this->getJson('/api/home')
            ->assertOk()
            ->assertJsonStructure([
                'data' => ['banners', 'categories', 'flash_sale_products', 'payment_methods', 'vouchers'],
            ]);

        $this->getJson('/api/products?material_type=OPP&thickness_micron=40')
            ->assertOk()
            ->assertJsonCount(1, 'data');

        $this->getJson('/api/products/opp-lem-tipis')
            ->assertOk()
            ->assertJsonPath('data.slug', 'opp-lem-tipis');

        $this->postJson('/api/size-recommendation', [
            'width_cm' => 10,
            'length_cm' => 15,
            'thickness_cm' => 2,
            'with_glue' => true,
        ])->assertOk()
            ->assertJsonPath('data.recommended_size', '15 × 25 cm');
    }

    public function test_cart_mixed_size_wholesale_checkout_and_idor_protection(): void
    {
        Storage::fake('public');

        $customer = User::where('email', 'nadia.putri@example.com')->firstOrFail();
        $address = $customer->addresses()->firstOrFail();
        $paymentMethod = PaymentMethod::firstOrFail();

        // OPP Lem Tipis has 4 variants; variant 1 (8x12 @7500) & variant 2 (10x15 @11000)
        // Mixed qty: 3 + 3 = 6 packs -> hits min_qty 5 tier (discount 1000/pack)
        $product = Product::where('slug', 'opp-lem-tipis')->firstOrFail();
        $v1 = ProductVariant::where('product_id', $product->id)->where('sku', 'MP-OPP-TP-0812')->firstOrFail();
        $v2 = ProductVariant::where('product_id', $product->id)->where('sku', 'MP-OPP-TP-1015')->firstOrFail();

        $this->actingAs($customer, 'sanctum')
            ->postJson('/api/cart', [
                'items' => [
                    ['variant_id' => $v1->id, 'qty' => 3],
                    ['variant_id' => $v2->id, 'qty' => 3],
                ],
            ])
            ->assertOk()
            ->assertJsonPath('data.subtotal', 55500)
            ->assertJsonPath('data.wholesale_discount', 6000);

        $this->actingAs($customer, 'sanctum')
            ->postJson('/api/shipping/rates', [
                'address_id' => $address->id,
                'total_weight_grams' => 600,
            ])
            ->assertOk()
            ->assertJsonPath('provider', 'everpro_stub');

        $checkout = $this->actingAs($customer, 'sanctum')
            ->postJson('/api/checkout', [
                'address_id' => $address->id,
                'payment_method_id' => $paymentMethod->id,
                'courier_code' => 'jne',
                'courier_service' => 'JNE REG',
                'voucher_code' => 'GROSIR10',
                // Attempt client-side tampering (must be ignored by server)
                'subtotal' => 1,
                'grand_total' => 1,
            ]);

        $checkout->assertCreated()
            ->assertJsonPath('data.status', 'pending_payment')
            ->assertJsonPath('data.subtotal', '55500.00')
            ->assertJsonPath('data.wholesale_discount', '6000.00');

        $orderUuid = $checkout->json('data.uuid');

        // Verify stock decremented
        $this->assertSame(177, $v1->fresh()->stock);
        $this->assertSame(117, $v2->fresh()->stock);

        // IDOR check: another customer cannot access Nadia's order
        $otherUser = User::factory()->create(['role' => 'customer']);
        $this->actingAs($otherUser, 'sanctum')
            ->getJson("/api/orders/{$orderUuid}")
            ->assertNotFound();

        // Upload payment proof
        $this->actingAs($customer, 'sanctum')
            ->postJson("/api/orders/{$orderUuid}/payment-proof", [
                'payment_proof' => UploadedFile::fake()->image('bukti-bca.jpg'),
            ])
            ->assertOk()
            ->assertJsonPath('data.status', 'verifying');
    }

    public function test_admin_and_owner_rbac_shipment_stub_and_audit_log(): void
    {
        $customer = User::where('email', 'nadia.putri@example.com')->firstOrFail();
        $admin = User::where('email', 'gudang@murahplastic.id')->firstOrFail();
        $owner = User::where('email', 'owner@murahplastic.id')->firstOrFail();

        $address = $customer->addresses()->firstOrFail();
        $paymentMethod = PaymentMethod::firstOrFail();
        $variant = ProductVariant::firstOrFail();

        $orderRes = $this->actingAs($customer, 'sanctum')
            ->postJson('/api/checkout', [
                'address_id' => $address->id,
                'payment_method_id' => $paymentMethod->id,
                'courier_code' => 'jne',
                'courier_service' => 'JNE REG',
                'items' => [
                    ['variant_id' => $variant->id, 'qty' => 2],
                ],
            ])->assertCreated();

        $orderUuid = $orderRes->json('data.uuid');

        // Customer blocked from admin endpoint
        $this->actingAs($customer, 'sanctum')
            ->getJson('/api/admin/dashboard')
            ->assertForbidden();

        // Admin approves payment
        $this->actingAs($admin, 'sanctum')
            ->postJson("/api/admin/orders/{$orderUuid}/verify-payment", [
                'approved' => true,
            ])
            ->assertOk()
            ->assertJsonPath('data.status', 'processing');

        // Admin creates Everpro stub shipment
        $this->actingAs($admin, 'sanctum')
            ->postJson("/api/admin/orders/{$orderUuid}/shipment", [])
            ->assertOk()
            ->assertJsonPath('provider', 'everpro_stub');

        $this->assertSame('shipped', Order::where('uuid', $orderUuid)->value('status'));

        // Staff admin blocked from owner-only sales report
        $this->actingAs($admin, 'sanctum')
            ->getJson('/api/admin/reports/sales')
            ->assertForbidden();

        // Owner can access sales report
        $this->actingAs($owner, 'sanctum')
            ->getJson('/api/admin/reports/sales')
            ->assertOk()
            ->assertJsonStructure(['data' => ['total_orders', 'total_revenue', 'orders']]);

        // Audit logs recorded
        $this->assertGreaterThanOrEqual(2, AdminActivityLog::count());
    }
}
