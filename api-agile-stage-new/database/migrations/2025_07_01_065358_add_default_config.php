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
        DB::statement("INSERT INTO configs (id, footer_line_1, footer_line_2, footer_line_3, footer_line_4, footer_line_5, structure_name) 
            VALUES(1, 'Nom du pôle    Site web : nom du site web' , 'Département : Numéro Rue/Avenue - Code Postal/Ville - Tél.' ,
             'Département : Numéro Rue/Avenue - Code Postal/Ville - Tél.', 
             'Département : Numéro Rue/Avenue - Code Postal/Ville - Tél.', 
             'Département : Numéro Rue/Avenue - Code Postal/Ville - Tél.', 
             'Nom du pôle'
              )");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        DB::statement("DELETE FROM configs");
    }
};
