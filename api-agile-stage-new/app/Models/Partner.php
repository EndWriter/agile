<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Partner extends Model
{
    const UPDATED_AT = null;
    const CREATED_AT = null;
    
    use HasFactory;

    public function products()
    {
        return $this->belongsToMany(Product::class, 'product_partners')
                    ->withPivot('is_secondary');
    }
}