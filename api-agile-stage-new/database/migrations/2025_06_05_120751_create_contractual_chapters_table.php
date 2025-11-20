<?php

use App\Enums\ProgramChapterType;
use App\Enums\ProgramStatus;
use App\Enums\PublicType;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('contractual_chapters', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->enum('type', ProgramChapterType::map());
            $table->string('title');
            $table->timestamp('created_at');
            $table->json('json');
            $table->foreignId('created_by')->nullable(true)->constrained('users');
            $table->timestamp('updated_at')->nullable(true);
            $table->foreignId('updated_by')->nullable(true)->constrained('users');
            $table->timestamp('archived_at')->nullable(true);
            $table->foreignId('archived_by')->nullable(true)->constrained('users');
            $table->enum("public_type", PublicType::map())->nullable(true)->default(null);
            $table->foreignId('certification_type_id')->nullable(true)->constrained("certification_types");
            $table->enum('status', ProgramStatus::map())->default('brouillon');
        });

        DB::statement("ALTER TABLE histories DROP CONSTRAINT IF EXISTS histories_object_type_check;");

        // Ajouter la nouvelle contrainte avec les nouveaux droits
        DB::statement("
        ALTER TABLE histories ADD CONSTRAINT histories_object_type_check 
        CHECK (\"object_type\" IN (
            'module', 
            'skill', 
            'block', 
            'certification', 
            'product', 
            'program', 
            'commercial chapter',
            'formation',
            'contractual chapter'
        ));");

        // Create a link for contractual_chapter
        Schema::create('contractual_chapter_images', function (Blueprint $table) {
            $table->primary(['image_id', 'contractual_chapter_id']);
            $table->foreignId('image_id')->constrained("images")
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('contractual_chapter_id')->constrained("contractual_chapters")
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contractual_chapters');

        DB::statement("DELETE FROM histories WHERE object_type = 'contractual chapter'");

        // Supprimer la contrainte modifiée
        DB::statement("ALTER TABLE histories DROP CONSTRAINT IF EXISTS histories_object_type_check;");

        // Supprimer les lignes avec des valeurs non valides
        DB::statement("DELETE FROM histories
        WHERE \"object_type\" NOT IN (
            'module', 
            'skill', 
            'block', 
            'certification', 
            'product', 
            'program', 
            'commercial chapter',
            'formation'
        );");

        // Restaurer la contrainte précédente
        DB::statement("
        ALTER TABLE histories ADD CONSTRAINT histories_object_type_check 
        CHECK (\"object_type\" IN (
            'module', 
            'skill', 
            'block', 
            'certification', 
            'product', 
            'program', 
            'commercial chapter',
            'formation'
        ));");
    }
};
