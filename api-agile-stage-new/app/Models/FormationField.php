<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FormationField extends Model
{
    const UPDATED_AT = null;
    const CREATED_AT = null;

    protected $primaryKey = null;
    public $incrementing = false;


    use HasFactory;

    public function formation()
    {
        return $this->belongsTo(Formation::class, 'formation_id');
    }

    public function type()
    {
        return $this->belongsTo(FieldType::class);
    }
}
