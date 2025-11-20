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
        Schema::create('contacts', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('mail')->notNull();
        });

        Schema::table('products', function (Blueprint $table) {
            $table->integer('contact_id')->nullable();
            $table->foreign('contact_id')->references('id')->on('contacts');
        });

        Schema::create('partners', function (Blueprint $table) {
            $table->integer('id')->primary();
            $table->string('name')->notNull();
            $table->binary('logo')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Suppression de la table partner
        Schema::dropIfExists('partners');

        // Suppression de la colonne contact_id de la table produit
        Schema::table('products', function (Blueprint $table) {
            $table->dropForeign(['contact_id']);
            $table->dropColumn('contact_id');
        });

        // Suppression de la table contact
        Schema::dropIfExists('contact');
    }
};
