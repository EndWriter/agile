<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProgramSection extends Model
{
    const UPDATED_AT = null;
    const CREATED_AT = null;
    use HasFactory;

    public function chapters()
    {
        return $this->hasMany(ProgramChapter::class);
    }
}
