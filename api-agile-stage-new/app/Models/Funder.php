<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Funder extends Model
{
    const UPDATED_AT = null;
    const CREATED_AT = null;

    use HasFactory;

    public function funders()
    {
        return $this->hasMany(ProductFunders::class, 'funder_id');
    }
}
