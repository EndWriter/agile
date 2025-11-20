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
        Schema::table('field_types', function (Blueprint $table) {
            $table->boolean('is_active')->default(value: true);
        });


        DB::statement("INSERT INTO field_types (name, max_length, default_content, input_type, displayed_title, is_configurable, is_active) VALUES 
            ('product_custom_1', null, null, 'textarea', null, true, false ),
            ('product_custom_2', null, null, 'textarea', null, true, false ),
            ('product_custom_3', null, null, 'textarea', null, true, false ),
            ('product_custom_4', null, null, 'textarea', null, true, false ),
            ('product_custom_5', null, null, 'textarea', null, true, false ),
            ('product_custom_6', null, null, 'textarea', null, true, false ),
            ('product_custom_7', null, null, 'textarea', null, true, false ),
            ('product_custom_8', null, null, 'textarea', null, true, false ),
            ('product_custom_9', null, null, 'textarea', null, true, false ),
            ('product_custom_10', null, null, 'textarea', null, true, false )
        ");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('field_types', function (Blueprint $table) {
            $table->dropColumn('is_active');
        });

        DB::statement("DELETE FROM product_fields as pf WHERE pf.field_type_id IN (SELECT id FROM field_types as ft WHERE ft.is_configurable = true)");


        DB::statement("DELETE FROM field_types as ft WHERE ft.is_configurable = true");
    }
};
