<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProductPartner extends Model
{
    use HasFactory;

    const UPDATED_AT = null;
    const CREATED_AT = null;
    public $incrementing = false;

    public function product()
    {
        return $this->belongsTo(Product::class, 'product_id');
    }

    public function partner()
    {
        return $this->belongsTo(Partner::class);
    }
}
