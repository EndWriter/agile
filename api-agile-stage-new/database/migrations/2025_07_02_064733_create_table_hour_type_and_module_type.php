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
        Schema::create('module_types', function (Blueprint $table) {
            $table->integer('id')->autoIncrement();
            $table->string('name');
            $table->integer('ypareo_id')->nullable();
            $table->primary('id', 'module_type_pk');
        });

        Schema::create('hour_types', function (Blueprint $table) {
            $table->integer('id')->autoIncrement();
            $table->string('name');
            $table->integer('ypareo_id')->nullable();
            $table->primary('id', 'hour_type_pk');
        });

        Schema::table('modules', function (Blueprint $table) {
            $table->integer('hour_type_id')->nullable();
            $table->integer('module_type_id')->nullable();
            
            $table->foreign('hour_type_id')->references('id')->on('hour_types')->onDelete('set null');
            $table->foreign('module_type_id')->references('id')->on('module_types')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('modules', function (Blueprint $table) {
            $table->dropForeign(['hour_type_id']);
            $table->dropForeign(['module_type_id']);
            $table->dropColumn(['hour_type_id', 'module_type_id']);
        });

        Schema::dropIfExists('hour_types');
        Schema::dropIfExists('module_types');
    }
};