<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FormationElement extends Model
{
    const UPDATED_AT = null;
    const CREATED_AT = null;
    protected $primaryKey = 'product_id';

    public $incrementing = false; 

    use HasFactory;

    public function skill() {
        return $this->belongsTo(Skill::class, 'skill_id');
    }
    public function module() {
        return $this->belongsTo(Module::class, 'module_id');
    }
    public function block() {
        return $this->belongsTo(Block::class, 'block_id');
    }
    public function certification() {
        return $this->belongsTo(Certification::class, 'certification_id');
    }
    public function product() {
        return $this->belongsTo(Product::class,'product_id');
    }
}
