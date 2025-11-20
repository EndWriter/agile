<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FormationSite extends Model
{
    use HasFactory;
    const UPDATED_AT = null;
    const CREATED_AT = null;
    protected $primaryKey = null;

    protected $fillable = ['formation_id', 'site_id', 'is_administrating_site', 'is_training_site'];
    public $incrementing = false;
}
