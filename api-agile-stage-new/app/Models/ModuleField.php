<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Thiagoprz\CompositeKey\HasCompositeKey;

class ModuleField extends Model
{
    use HasFactory;
    const UPDATED_AT = null;
    const CREATED_AT = null;
    protected $primaryKey = null;
    public $incrementing = false;

    public function module()
    {
        return $this->belongsTo(Module::class);
    }

    public function fieldType()
    {
        return $this->belongsTo(FieldType::class);
    }
}
