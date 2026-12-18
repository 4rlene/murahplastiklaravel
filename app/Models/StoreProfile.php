<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'store_name',
    'phone',
    'origin_subdistrict_id',
    'origin_postal_code',
    'origin_address',
    'origin_latitude',
    'origin_longitude',
])]
class StoreProfile extends Model
{
    use HasFactory;

    protected $table = 'store_profile';

    protected function casts(): array
    {
        return [
            'origin_latitude' => 'decimal:7',
            'origin_longitude' => 'decimal:7',
        ];
    }
}
