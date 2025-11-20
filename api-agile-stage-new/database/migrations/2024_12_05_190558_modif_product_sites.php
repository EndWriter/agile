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
        // Schema::table('product_sites', function (Blueprint $table) {
        //     $table->dropPrimary();

        // });
        Schema::table('product_sites', function (Blueprint $table) {
            $table->primary(['product_id', 'site_id', 'is_training_site', 'is_administrating_site']);

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
