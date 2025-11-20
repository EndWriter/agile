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
        Schema::table('skills', function (Blueprint $table) {
            $table->dropForeign('skills_certifier_id_foreign');
        });
    
        Schema::table('blocks', function (Blueprint $table) {
            $table->dropForeign('blocks_certifier_id_foreign');
        });
    
        Schema::table('certifications', function (Blueprint $table) {
            $table->dropForeign('certifications_certifier_id_foreign');
        });
        Schema::table('skills', function (Blueprint $table) {
            $table->foreign('certifier_id')->references('id')->on('certifiers')->onDelete('restrict');
        });
    
        Schema::table('blocks', function (Blueprint $table) {
            $table->foreign('certifier_id')->references('id')->on('certifiers')->onDelete('restrict');
        });
    
        Schema::table('certifications', function (Blueprint $table) {
            $table->foreign('certifier_id')->references('id')->on('certifiers')->onDelete('restrict');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('skills', function (Blueprint $table) {
            $table->dropForeign('certifier_id');
        });
    
        Schema::table('blocks', function (Blueprint $table) {
            $table->dropForeign('certifier_id');
        });
    
        Schema::table('certifications', function (Blueprint $table) {
            $table->dropForeign('certifier_id');
        });
        Schema::table('skills', function (Blueprint $table) {
            $table->foreign('certifier_id')->references('id')->on('certifiers')->onDelete('cascade');
        });
    
        Schema::table('blocks', function (Blueprint $table) {
            $table->foreign('certifier_id')->references('id')->on('certifiers')->onDelete('cascade');
        });
    
        Schema::table('certifications', function (Blueprint $table) {
            $table->foreign('certifier_id')->references('id')->on('certifiers')->onDelete('cascade');
        });
    }
};
