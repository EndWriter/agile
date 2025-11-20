<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProgramChapter extends Model
{
    const UPDATED_AT = null;
    const CREATED_AT = null;
    use HasFactory;

    public function program()
    {
        return $this->belongsTo(Program::class);
    }

    public function section()
    {
        return $this->belongsTo(ProgramSection::class, 'section_id');
    }

    public function images()
    {
        return $this->belongsToMany(Image::class, 'program_chapter_images');
    }
}
