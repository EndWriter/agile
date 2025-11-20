<?php

use App\Http\Controllers\HelperController;
use App\Models\FieldType;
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
        Schema::table('field_types', function (Blueprint $table) {
            $table->string('displayed_title', 255)->nullable();
        });

        $helperController = new HelperController();

        DB::table('field_types')->get()->each(function ($record) use ($helperController) {
            DB::table('field_types')
                ->where('id', $record->id)
                ->update([
                    'displayed_title' => $helperController->transformTypeIntoLabel($record->name)
                ]);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('field_types', function (Blueprint $table) {
            $table->dropColumn('displayed_title');
        });
    }
};
