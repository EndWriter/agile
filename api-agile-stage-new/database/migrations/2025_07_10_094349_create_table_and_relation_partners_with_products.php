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
        Schema::create('product_partners', function (Blueprint $table) {
            $table->foreignId('product_id')->constrained("products")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('partner_id')->constrained("partners")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->boolean("is_secondary");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_partners');
        Schema::dropIfExists('partners');
    }
};
