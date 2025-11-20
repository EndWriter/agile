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
        Schema::create('teaching_modality_types', function (Blueprint $table) {
            $table->id();
            $table->string('name');
        });

        DB::statement("INSERT INTO teaching_modality_types (name) VALUES ('Présentiel transmissif'), ('Présentiel accompagnement'), ('Distanciel groupe'), ('Distanciel individuel'), ('Auto-formation')");

        Schema::table('modules', function (Blueprint $table) {
            $table->foreignId('teaching_modality_type_id')->nullable()->constrained("teaching_modality_types");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('modules', function (Blueprint $table) {
            $table->dropColumn('teaching_modality_type_id');
        });

        DB::statement("DELETE FROM teaching_modality_types");
        Schema::dropIfExists('teaching_modality_types');
    }
};
