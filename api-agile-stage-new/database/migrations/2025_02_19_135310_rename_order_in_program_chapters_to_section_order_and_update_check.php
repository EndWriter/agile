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
        /* Rename order in section order to clarify */ 
        Schema::table('program_chapters', function (Blueprint $table) {
            $table->renameColumn("order", "section_order");
        });

        /* COMMERCIAL CHAPTER */ 

        // Remove and ADD new constraints commercial to commercial_chapters
        DB::statement("ALTER TABLE commercial_chapters DROP CONSTRAINT commercial_chapters_type_check;");
        DB::statement("
        ALTER TABLE commercial_chapters ADD CONSTRAINT commercial_chapters_type_check 
        CHECK (type IN (
            'Front cover', 
            'Summary', 
            'Duration summary', 
            'Free page 1', 
            'Free page 2', 
            'Free page 3', 
            'Product description', 
            'Commercial',
            'Stage'
        ));");


        /* PROGRAM CHAPTER */ 


        // ADD new constraints commercial to program_chapters
        DB::statement("ALTER TABLE program_chapters DROP CONSTRAINT program_chapters_type_check;");
        DB::statement("
        ALTER TABLE program_chapters ADD CONSTRAINT program_chapters_type_check 
        CHECK (type IN (
            'Front cover', 
            'Summary', 
            'Duration summary', 
            'Free page 1', 
            'Free page 2', 
            'Free page 3', 
            'Product description', 
            'Commercial',
            'Stage'
        ));");

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('program_chapters', function (Blueprint $table) {
            $table->renameColumn( "section_order", "order");
        });

        

        // REMOVE existing constraints commercial to commercial_chapters
        DB::statement("UPDATE commercial_chapters
        SET type = 'Free page 1'
        WHERE type NOT IN (
            'Front cover', 
            'Summary', 
            'Duration summary', 
            'Free page 1', 
            'Free page 2', 
            'Free page 3', 
            'Product description'
        );");

        DB::statement("ALTER TABLE commercial_chapters DROP CONSTRAINT commercial_chapters_type_check;");
        DB::statement("
        ALTER TABLE commercial_chapters ADD CONSTRAINT commercial_chapters_type_check 
        CHECK (type IN (
            'Front cover', 
            'Summary', 
            'Duration summary', 
            'Free page 1', 
            'Free page 2', 
            'Free page 3', 
            'Product description'
        ));");

        // REMOVE existing constraints commercial to program_chapters
        DB::statement("UPDATE program_chapters
        SET type = 'Product description'
        WHERE type NOT IN (
            'Front cover', 
            'Summary', 
            'Duration summary', 
            'Free page 1', 
            'Free page 2', 
            'Free page 3', 
            'Product description'
        );");
        DB::statement("ALTER TABLE program_chapters DROP CONSTRAINT program_chapters_type_check;");
        DB::statement("
        ALTER TABLE program_chapters ADD CONSTRAINT program_chapters_type_check 
        CHECK (type IN (
            'Front cover', 
            'Summary', 
            'Duration summary', 
            'Free page 1', 
            'Free page 2', 
            'Free page 3', 
            'Product description'
        ));");
        
    }
};
