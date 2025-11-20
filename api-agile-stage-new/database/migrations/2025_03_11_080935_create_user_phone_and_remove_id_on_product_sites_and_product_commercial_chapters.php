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
        Schema::table('users', function (Blueprint $table) {
            $table->string("phone", 10)->nullable(true);
            
        });

        Schema::table('product_sites', function (Blueprint $table) {
            if (Schema::hasColumn('product_sites','id')) {
                $table->dropColumn("id");
            }
        });

        Schema::table('product_commercial_chapters', function (Blueprint $table) {
            if (Schema::hasColumn('product_commercial_chapters','id')) {
                $table->dropColumn("id");
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Schema::table('users', function (Blueprint $table) {
        //     $table->dropColumn("phone");
        // });

        Schema::table('product_sites', function (Blueprint $table) {
            $table->integer("id")->nullable(true);
        });

        Schema::table('product_commercial_chapters', function (Blueprint $table) {
            $table->integer("id")->nullable(true);
        });
    }
};
