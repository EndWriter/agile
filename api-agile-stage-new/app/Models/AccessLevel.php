<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AccessLevel extends Model
{
    const UPDATED_AT = null;
    const CREATED_AT = null;
    protected $fillable = ['name'];

    use HasFactory;

    public function products()
    {
        return $this->belongsToMany(Product::class);
    }
}
