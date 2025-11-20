<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FieldType extends Model
{
    const UPDATED_AT = null;
    const CREATED_AT = null;
    use HasFactory;

    public function module_fields()
    {
        return $this->belongsTo(ModuleField::class);
    }

    public function product_fields()
    {
        return $this->belongsTo(ProductField::class);
    }

    public function formation_fields()
    {
        return $this->belongsTo(FormationField::class);
    }
}
