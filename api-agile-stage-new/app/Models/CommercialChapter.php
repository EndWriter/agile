<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CommercialChapter extends Model
{
    use HasFactory;

    public function images()
    {
        return $this->belongsToMany(Image::class, 'commercial_chapter_images');
    }
}
