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
        Schema::table('certifications', function (Blueprint $table) {
            $table->integer("level")->nullable(value: true)->default(0);
        });
        // Schema::table('program_sites', function (Blueprint $table) {
        //     $table->dropPrimary();
        // });
        // Schema::rename('program_sites', 'product_sites');

        Schema::table('product_sites', function (Blueprint $table) {
            $table->primary(['product_id', 'site_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
    
    }
};
