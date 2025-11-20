<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Supprimer l'ancienne contrainte
        DB::statement("ALTER TABLE user_rights DROP CONSTRAINT IF EXISTS user_rights_right_check;");
        
        // Ajouter la nouvelle contrainte avec les nouveaux droits
        DB::statement("
        ALTER TABLE user_rights ADD CONSTRAINT user_rights_right_check 
        CHECK (\"right\" IN (
            'CONTENT', 
            'PRODUCT', 
            'OFFER', 
            'EXPORT', 
            'ADMIN', 
            'DEVIS', 
            'COMMERCIAL'
        ));");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Supprimer la contrainte modifiée
        DB::statement("ALTER TABLE user_rights DROP CONSTRAINT IF EXISTS user_rights_right_check;");
        
        DB::statement("DELETE FROM user_rights
        WHERE \"right\" NOT IN (
             'CONTENT', 
            'PRODUCT', 
            'OFFER', 
            'EXPORT', 
            'ADMIN'
        );");
        // Restaurer la contrainte précédente
        DB::statement("
        ALTER TABLE user_rights ADD CONSTRAINT user_rights_right_check 
        CHECK (\"right\" IN (
            'CONTENT', 
            'PRODUCT', 
            'OFFER', 
            'EXPORT', 
            'ADMIN'
        ));");
    }
};
