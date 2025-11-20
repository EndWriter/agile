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
        Schema::table('commercial_chapters', function (Blueprint $table) {
            $table->timestamp('created_at');
            $table->json('json');
            $table->foreignId('created_by')->nullable(true)->constrained('users');
            $table->timestamp('updated_at')->nullable(true);
            $table->foreignId('updated_by')->nullable(true)->constrained('users');
            $table->timestamp('archived_at')->nullable(true);
            $table->foreignId('archived_by')->nullable(true)->constrained('users');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('commercial_chapters', function(Blueprint $table) {
            $table->dropColumn("created_at");
            $table->dropColumn("created_by");
            $table->dropColumn("updated_at");
            $table->dropColumn("updated_by");
            $table->dropColumn("archived_at");
            $table->dropColumn("archived_by");
        });
    }
};
