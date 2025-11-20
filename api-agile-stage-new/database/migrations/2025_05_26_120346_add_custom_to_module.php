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
        Schema::table('modules', function (Blueprint $table) {
            $table->boolean('is_custom')->default(false);
            $table->string("title")->nullable(false)->change();
            $table->string("short_title")->nullable();
            $table->integer('quarter_day_duration')->nullable();
            $table->integer('hours_duration')->nullable();
        });

        // Transform half_day_duration into quarter_day_duration
        DB::statement("UPDATE modules SET quarter_day_duration = half_day_duration * 2 ");

        // Drop half_day column
        Schema::table('modules', function (Blueprint $table) {
            $table->dropColumn('half_day_duration');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Recreate half_day_duration column
        Schema::table('modules', function (Blueprint $table) {
            $table->integer('half_day_duration')->nullable();
        });

        // Transform quarter_day_duration back into half_day_duration
        DB::statement("UPDATE modules SET half_day_duration = quarter_day_duration / 2 ");

        Schema::table('modules', function (Blueprint $table) {
            $table->dropColumn('is_custom');
            $table->string("title")->unique()->change();
            $table->dropColumn("short_title");
            $table->dropColumn('quarter_day_duration');
            $table->dropColumn('hours_duration');
        });
    }
};
