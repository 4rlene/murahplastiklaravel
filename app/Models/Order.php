<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Support\Str;

#[Fillable([
    'uuid',
    'invoice_number',
    'user_id',
    'shipping_address_snapshot',
    'courier_code',
    'courier_service',
    'shipping_cost',
    'total_weight_grams',
    'subtotal',
    'wholesale_discount',
    'voucher_id',
    'voucher_discount',
    'grand_total',
    'payment_method_id',
    'payment_proof_url',
    'status',
])]
class Order extends Model
{
    use HasFactory;

    protected static function booted(): void
    {
        static::creating(function (Order $order): void {
            if (empty($order->uuid)) {
                $order->uuid = (string) Str::uuid();
            }
        });
    }

    protected function casts(): array
    {
        return [
            'shipping_address_snapshot' => 'array',
            'shipping_cost' => 'decimal:2',
            'total_weight_grams' => 'integer',
            'subtotal' => 'decimal:2',
            'wholesale_discount' => 'decimal:2',
            'voucher_discount' => 'decimal:2',
            'grand_total' => 'decimal:2',
        ];
    }

    /**
     * Use UUID as the public route key to prevent IDOR.
     */
    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function voucher(): BelongsTo
    {
        return $this->belongsTo(Voucher::class);
    }

    public function paymentMethod(): BelongsTo
    {
        return $this->belongsTo(PaymentMethod::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function statusLogs(): HasMany
    {
        return $this->hasMany(OrderStatusLog::class)->orderBy('created_at');
    }

    public function shipment(): HasOne
    {
        return $this->hasOne(OrderShipment::class);
    }

    public function returns(): HasMany
    {
        return $this->hasMany(OrderReturn::class);
    }
}
