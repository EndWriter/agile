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
            $table->dropForeign(['certifier_id']); // Drop foreign key on 'certifier_id'
        });

        Schema::table('blocks', function (Blueprint $table) {
            $table->dropForeign(['certifier_id']); // Drop foreign key on 'certifier_id'
        });

        Schema::table('certifications', function (Blueprint $table) {
            $table->dropForeign(['certifier_id']); // Drop foreign key on 'certifier_id'
        });

        Schema::table('certifiers', function (Blueprint $table) {
            $table->dropPrimary('certifiers_pkey'); // Drop the primary key
            $table->primary('id'); // Recreate the primary key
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


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('skills', function (Blueprint $table) {
            $table->dropForeign(['certifier_id']); // Drop foreign key on 'certifier_id'
        });
        Schema::table('blocks', function (Blueprint $table) {
            $table->dropForeign(['certifier_id']); // Drop foreign key on 'certifier_id'
        });
        Schema::table('certifications', function (Blueprint $table) {
            $table->dropForeign(['certifier_id']); // Drop foreign key on 'certifier_id'
        });
        Schema::table('certifiers', function (Blueprint $table) {
            $table->dropPrimary('certifiers_pkey'); // Drop the primary key
            $table->primary(['id', 'name']); // Recreate the primary key
        });
    }
};
