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
        Schema::table('product_prices', function (Blueprint $table) {
            $table->float('margin')->nullable();
            $table->integer('tva')->nullable();
        });

        // Copy the values from the old field types to the new columns
        DB::statement("
            UPDATE product_prices pp
            SET margin = pf.content::float
            FROM product_fields pf
            JOIN field_types ft ON pf.field_type_id = ft.id
            WHERE ft.name = 'product_margin' AND pp.product_id = pf.product_id
        ");

        // Remove the old product fields
        DB::statement("
            DELETE FROM product_fields
            WHERE field_type_id IN (
                SELECT id FROM field_types WHERE name IN ('product_margin', 'product_tva')
            )
        ");

        // Remove the old field types
        DB::statement("DELETE FROM field_types WHERE name IN ('product_tva', 'product_margin')");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('product_prices', function (Blueprint $table) {
            $table->dropColumn('margin');
            $table->dropColumn('tva');
        });

        // Recreate the old field types
        DB::statement("INSERT INTO field_types (name, max_length, default_content, input_type) VALUES 
            ('product_tva', null, null, 'number'),
            ('product_margin', null, null, 'number')
        ");
        // Recreate the product fields for the old field types
        DB::statement("
            INSERT INTO product_fields (field_type_id, product_id, content)
            SELECT ft.id, pp.product_id, pp.margin::text
            FROM product_prices pp
            JOIN field_types ft ON ft.name = 'product_margin'
            WHERE pp.margin IS NOT NULL
        ");
    }
};
