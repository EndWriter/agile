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
        Schema::table('formation_elements', function (Blueprint $table) {
            $table->primary('formation_id');
        });

        Schema::table('formation_elements', function (Blueprint $table) {
            $table->foreign('formation_id')->references('id')->on('formations');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('formation_elements', function (Blueprint $table) {
            $table->foreignId("formation_id")->constrained("formations");
        });
    }
};