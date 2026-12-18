<?php

use App\Http\Controllers\Api\AddressController;
use App\Http\Controllers\Api\Admin\AdminCatalogController;
use App\Http\Controllers\Api\Admin\AdminOrderController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\CatalogController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ShippingController;
use Illuminate\Support\Facades\Route;

// Modul 1: Auth
Route::prefix('auth')->group(function (): void {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:login');

    Route::middleware('auth:sanctum')->group(function (): void {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

// Modul 2: Katalog & Filter Publik
Route::get('/home', [CatalogController::class, 'home']);
Route::get('/categories', [CatalogController::class, 'categories']);
Route::get('/products', [CatalogController::class, 'products']);
Route::get('/products/{slug}', [CatalogController::class, 'show']);
Route::post('/size-recommendation', [CatalogController::class, 'recommendSize']);

// Modul 3: Keranjang, Alamat, Ongkir (Stub Everpro), Voucher & Checkout (Authenticated)
Route::middleware('auth:sanctum')->group(function (): void {
    Route::get('/addresses', [AddressController::class, 'index']);
    Route::post('/addresses', [AddressController::class, 'store']);
    Route::put('/addresses/{address}', [AddressController::class, 'update']);
    Route::delete('/addresses/{address}', [AddressController::class, 'destroy']);

    Route::get('/cart', [CartController::class, 'index']);
    Route::post('/cart', [CartController::class, 'store']);
    Route::put('/cart/{cartItem}', [CartController::class, 'update']);
    Route::delete('/cart/{cartItem}', [CartController::class, 'destroy']);

    Route::post('/shipping/rates', [ShippingController::class, 'rates']);
    Route::post('/vouchers/check', [OrderController::class, 'checkVoucher']);
    Route::post('/checkout', [OrderController::class, 'checkout']);

    Route::get('/orders', [OrderController::class, 'index']);
    Route::get('/orders/{order}', [OrderController::class, 'show']);
    Route::post('/orders/{order}/payment-proof', [OrderController::class, 'uploadPaymentProof']);
    Route::post('/orders/{order}/returns', [OrderController::class, 'requestReturn']);
});

// Modul 4: Admin & Owner
Route::prefix('admin')
    ->middleware(['auth:sanctum', 'role:owner,admin'])
    ->group(function (): void {
        Route::get('/dashboard', [AdminOrderController::class, 'dashboard']);
        Route::get('/orders', [AdminOrderController::class, 'index']);
        Route::get('/orders/{order}', [AdminOrderController::class, 'show']);
        Route::post('/orders/{order}/verify-payment', [AdminOrderController::class, 'verifyPayment']);
        Route::post('/orders/{order}/shipment', [AdminOrderController::class, 'createShipment']);

        Route::get('/returns', [AdminOrderController::class, 'returnsIndex']);
        Route::post('/returns/{orderReturn}/process', [AdminOrderController::class, 'processReturn']);

        Route::get('/products', [AdminCatalogController::class, 'products']);
        Route::post('/products', [AdminCatalogController::class, 'storeProduct']);
        Route::patch('/variants/{variant}/stock', [AdminCatalogController::class, 'updateStock']);

        Route::middleware('role:owner')->group(function (): void {
            Route::get('/reports/sales', [AdminOrderController::class, 'salesReport']);
            Route::get('/vouchers', [AdminCatalogController::class, 'vouchers']);
            Route::post('/vouchers', [AdminCatalogController::class, 'storeVoucher']);
        });
    });
