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
        Schema::table('domains', function (Blueprint $table) {
            $table->binary('logo')->nullable();
            $table->integer('ypareo_id')->nullable();
        });

        Schema::table('field_types', function (Blueprint $table) {
            $table->boolean('is_configurable')->default(false);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('domains', function (Blueprint $table) {
            $table->dropColumn(['logo', 'ypareo_id']);
        });

        // Suppression du boolean is_configurable de la table field_types
        Schema::table('field_types', function (Blueprint $table) {
            $table->dropColumn('is_configurable');
        });
    }
};
