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
        Schema::create('price_types', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description');
            $table->boolean("is_daily");
            $table->boolean("is_hourly");
            $table->boolean("is_for_group");
            $table->boolean("is_fixed_price");
        });

        DB::statement("INSERT INTO price_types (name, description, is_for_group, is_hourly, is_daily, is_fixed_price) VALUES 
            ('Coût forfaitaire par personne', 'Tarif fixe appliqué à une personne',  FALSE, FALSE, FALSE, TRUE),
            ('Coût forfaitaire groupe', 'Tarif fixe appliqué à un groupe',  TRUE, FALSE, FALSE, TRUE),
            ('Coût horaire par personne', 'Tarif basé sur la durée pour une personne',  FALSE, TRUE, FALSE, FALSE),
            ('Coût horaire par groupe', 'Tarif basé sur la durée pour un groupe',  TRUE, TRUE, FALSE, FALSE),
            ('Coût journalier par personne', 'Tarif appliqué par jour pour une personne',  FALSE, FALSE, TRUE, FALSE),
            ('Coût journalier par groupe', 'Tarif appliqué par jour pour un groupe',  TRUE, FALSE, TRUE, FALSE);
        ");


        Schema::create('product_prices', function (Blueprint $table) {
            $table->float("amount");
            $table->foreignId('product_id')->nullable(true)->constrained("products");
            $table->foreignId('price_type_id')->nullable(true)->constrained("price_types");
            $table->primary(['product_id', 'price_type_id'])->unique();
        });

        Schema::create('teaching_modalities', function (Blueprint $table) {
            $table->id();
            $table->string('name');
        });

        DB::statement("INSERT INTO teaching_modalities (name) VALUES ('Présentiel'), ('Distanciel'), ('Mixte')");

        Schema::create('product_teaching_modalities', function (Blueprint $table) {
            $table->foreignId('product_id')->constrained("products");
            $table->foreignId('teaching_modality_id')->constrained("teaching_modalities");
            $table->primary(['product_id', 'teaching_modality_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_prices');
        Schema::dropIfExists('price_types');
        Schema::dropIfExists('product_teaching_modalities');
        Schema::dropIfExists('teaching_modalities');
    }
};
