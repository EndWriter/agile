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
        // Insert new field_types
        DB::statement("INSERT INTO field_types (name, max_length, default_content, input_type) VALUES ('product_success_rate_description', null, null, 'textarea'),
        ('product_professional_integration_rate_description', null, null, 'textarea')
        ");

        // Add the new fields to the product_fields table for each product
        DB::statement("
            INSERT INTO product_fields (field_type_id, product_id, content)
            SELECT ft.id, p.id, null
            FROM products p
            CROSS JOIN field_types ft
            WHERE ft.name IN (
                'product_success_rate_description',
                'product_professional_integration_rate_description'
            )
        ");
    }
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // First, delete product_fields entries referencing the inserted field types
        DB::statement("
        DELETE FROM product_fields
        WHERE field_type_id IN (
            SELECT id FROM field_types
            WHERE name IN (
                'product_success_rate_description',
                'product_professional_integration_rate_description'
            )
        )
    ");

        // Then, delete the field_types themselves
        DB::statement("
        DELETE FROM field_types
        WHERE name IN (
            'product_success_rate_description',
            'product_professional_integration_rate_description'
        )
    ");
    }
};
