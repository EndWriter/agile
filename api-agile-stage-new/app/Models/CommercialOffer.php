<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CommercialOffer extends Model
{
    use HasFactory;
    const UPDATED_AT = null;
    const CREATED_AT = null;

    public function program()
    {
        return $this->belongsTo(Program::class);
    }
}
