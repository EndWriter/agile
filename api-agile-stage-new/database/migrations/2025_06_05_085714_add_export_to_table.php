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
        DB::statement("INSERT INTO exports(name) VALUES ('YPareo') , ('Site web'), ('Inter'), ('EDOF'), ('CARIF') ");
        Schema::table('product_exports', function (Blueprint $table) {
            $table->primary(['product_id', 'export_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        DB::statement("DELETE FROM product_exports ");
        DB::statement("DELETE FROM exports ");

        Schema::table('product_exports', function (Blueprint $table) {
            $table->dropPrimary(['product_id', 'export_id']);
        });
    }
};
