<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'order_id',
    'everpro_order_id',
    'waybill_number',
    'label_pdf_url',
    'tracking_history',
    'shipped_at',
    'delivered_at',
])]
class OrderShipment extends Model
{
    use HasFactory;

    protected function casts(): array
    {
        return [
            'tracking_history' => 'array',
            'shipped_at' => 'datetime',
            'delivered_at' => 'datetime',
        ];
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }
}
