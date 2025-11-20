<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Create images table to replace actual storage by binary storage
        Schema::create('images', function (Blueprint $table) {
            $table->id();
            $table->binary('image_data'); // Store image as binary
            $table->string('mime_type'); // Store the image MIME type (e.g., image/png, image/jpeg)
            $table->timestamps();
        });

        // Create a link for commercial_chapter
        Schema::create('commercial_chapter_images', function (Blueprint $table) {
            $table->primary(['image_id', 'commercial_chapter_id']);
            $table->foreignId('image_id')->constrained("images")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('commercial_chapter_id')->constrained("commercial_chapters")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
        });

        // 
        Schema::create('program_chapter_images', function (Blueprint $table) {
            $table->primary(['image_id', 'program_chapter_id']);
            $table->foreignId('image_id')->constrained("images")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('program_chapter_id')->constrained("program_chapters")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('commercial_chapter_images');
        Schema::dropIfExists('program_chapter_images');
        Schema::dropIfExists('images');
    }
};
