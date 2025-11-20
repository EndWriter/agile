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
        Schema::create('certification_types', function (Blueprint $table) {
            $table->id();
            $table->string("name")->nullable(false);
            $table->string("code")->nullable(false);
        });

        Schema::table('certifications', function (Blueprint $table) {
            $table->foreignId('certification_type_id')->nullable(true)->constrained("certification_types")
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');
        });

        $certificationsType = [
            ['code' => 'BC', 'name' => 'Bac Pro : Baccalauréat Professionnel'],
            ['code' => 'TP', 'name' => 'Titre Pro : Titre Professionnel'],
            ['code' => 'LP', 'name' => 'Licence Pro : Licence Professionnelle'],
            ['code' => 'BA', 'name' => 'Bachelor'],
            ['code' => 'IN', 'name' => 'Ingénieur'],
            ['code' => 'MS', 'name' => 'MS : Master of Science'],
            ['code' => 'MU', 'name' => 'Master : Master reconnu par les universités'],
            ['code' => 'MA', 'name' => 'Mastère : Titre de niveau 7'],
            ['code' => 'CC', 'name' => 'CCPM : Certificat de Compétences Professionnelles de la Métallurgie'],
            ['code' => 'CQ', 'name' => 'CQP : Certificat de Qualification Professionnelle'],
            ['code' => 'CM', 'name' => 'CQPM : Certificat de Qualification Paritaire de la Métallurgie'],
            ['code' => 'CI', 'name' => 'CQPI : CQP Interbranches'],
            ['code' => 'CS', 'name' => 'CS : Certification de Spécialisation'],
            ['code' => 'ME', 'name' => 'Ecoles UIMM : Ecole du Management ou école PSSE'],
            ['code' => 'BT', 'name' => 'BTS : Brevet de Technicien Supérieur'],
            ['code' => 'DC', 'name' => 'DCG : Diplôme de Comptabilité de de Gestion'],
            ['code' => 'DS', 'name' => 'DSCG : Diplôme Supérieur de Comptabilité de de Gestion'],
            ['code' => 'CA', 'name' => 'CAP : Certificat d\'aptitude professionnelle'],
            ['code' => 'TI', 'name' => 'TITRE : Titre'],
        ];

        foreach ($certificationsType as $type) {
            DB::table('certification_types')->updateOrInsert($type);
        }

        DB::statement("
            UPDATE certifications
            SET certification_type_id = ctype.id
            FROM certification_types ctype
            WHERE ctype.name = certifications.type
        ");

        Schema::table('certifications', function (Blueprint $table) {
            $table->dropColumn('type');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('certifications', function (Blueprint $table) {
            $table->string('type')->nullable();
        });

        DB::statement("
            UPDATE certifications
            SET type = (
                SELECT name
                FROM certification_types
                WHERE certification_types.id = certifications.certification_type_id
            )
        ");

        Schema::table('certifications', function (Blueprint $table) {
            $table->dropForeign(['certification_type_id']); // Drop foreign key
            $table->dropColumn('certification_type_id');    // Drop column
        });

        Schema::dropIfExists('certification_types');
    }
};
