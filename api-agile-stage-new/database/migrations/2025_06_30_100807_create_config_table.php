<?php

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
        Schema::create('configs', function (Blueprint $table) {
            $table->integer('id')->primary();
            $table->string('educational_engineering_mail')->nullable();
            $table->string('sales_management_mail')->nullable();
            $table->string('planing_department_mail')->nullable();
            $table->string('administration_department_mail')->nullable();
            $table->string('footer_line_1')->nullable();
            $table->string('footer_line_2')->nullable();
            $table->string('footer_line_3')->nullable();
            $table->string('footer_line_4')->nullable();
            $table->string('footer_line_5')->nullable();
            $table->binary('top_cover_image')->nullable();
            $table->binary('bottom_cover_image')->nullable();
            $table->string('structure_name')->nullable(false);
            $table->binary('structure_logo')->nullable();

            // Contrainte pour s'assurer que id = 1 uniquement
        });
        DB::statement('ALTER TABLE configs ADD CONSTRAINT chk_configs_id CHECK (id = 1)');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('configs');
    }
};
