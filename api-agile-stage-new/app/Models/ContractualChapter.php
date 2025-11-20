<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ContractualChapter extends Model
{
    use HasFactory;

    public function images()
    {
        return $this->belongsToMany(Image::class, 'contractual_chapter_images');
    }
}
