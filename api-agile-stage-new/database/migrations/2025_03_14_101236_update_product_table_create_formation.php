<?php

use App\Enums\ContentStatus;
use App\Enums\ProductStatus;
use App\Enums\PublicType;
use App\Models\Product;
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
        $fieldsInFormationArray = [
            'formation_long_objectives',
            'formation_objectives',
            'formation_long_program',
            'formation_program',
            'formation_long_method',
            'formation_method',
            'formation_training_benefits',
            'formation_handicap',
            'formation_delay',
            'formation_duration',
            'formation_training_pace',
            'formation_long_evaluation',
            'formation_evaluation',
            'formation_validation',
            'formation_long_job_description',
            'formation_job_description',
            'formation_long_practical_applications',
            'formation_practical_applications',
            'formation_career_opportunities',
            'formation_further_study'
        ];

        $productFieldsArray = [
            'product_margin',
            'product_tva',
            'product_contacts',
            'product_funders_description',
            'product_long_public',
            'product_public',
            'product_long_prerequisites',
            'product_prerequisites',
            'product_cost',
            'product_access',
            'product_success_rate',
            'product_success',
            'product_professionnal_integration_rate',
            'product_professionnal_integration'
        ];

        $fieldsInFormation = "('" . implode("', '", $fieldsInFormationArray) . "')";
        $fieldsInProducts = "('" . implode("', '", $productFieldsArray) . "')";


        /* CREATE PUBLIC TYPE TABLE */
        Schema::create("public_types", function (Blueprint $table) {
            $table->id('id')->primary();
            $table->string('name');
        });

        /* FILL THE PUBLIC TYPE */
        DB::statement("INSERT INTO public_types (name) VALUES ('FI'), ('FC'), ('DE')");

        /* CREATE FIELD TYPE TABLE */
        Schema::create("field_types", function (Blueprint $table) {
            $table->id('id')->primary();
            $table->string('name');
            $table->integer('max_length')->nullable();
            $table->string('default_content')->nullable();
            $table->string('input_type')->nullable();
        });

        /* CREATE NEW FORMATION TABLE */
        Schema::create("formations", function (Blueprint $table) {
            $table->id()->primary();
            $table->string('title');
            $table->enum('status', ContentStatus::map());
            $table->boolean('is_custom');
            $table->boolean('is_long_formation')->default(false);
            $table->string('internal_code')->nullable()->index();
            $table->integer('accreditation_month_duration')->nullable(true);
            $table->string('short_title')->nullable(true);
            $table->string('multisites_constraints')->nullable(true);
            $table->string('level_description')->nullable(true);
            $table->integer('level')->nullable(true);
            $table->foreignId('domain_id')->nullable(true)->constrained("domains")
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('subdomain_id')->nullable(true)->constrained("sub_domains")
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');

            $table->timestamp('created_at');
            $table->foreignId('created_by')->nullable(false)->constrained('users');
            $table->timestamp('updated_at')->nullable(true);
            $table->foreignId('updated_by')->nullable(true)->constrained('users');
            $table->timestamp('archived_at')->nullable(true);
            $table->foreignId('archived_by')->nullable(true)->constrained('users');
        });

        /* CREATE NEW FORMATION FIELDS */
        Schema::create("formation_fields", function (Blueprint $table) {
            $table->primary(['field_type_id', 'formation_id'])->unique();
            $table->foreignId('field_type_id')->constrained('field_types');
            $table->foreignId("formation_id")->constrained("formations");
            $table->text('content')->nullable();
        });

        /* CREATE FORMATION PUBLIC TYPES TABLE */
        Schema::create("formation_public_types", function (Blueprint $table) {
            $table->foreignId('formation_id')->constrained('formations');
            $table->foreignId('public_type_id')->constrained('public_types');
            $table->primary(['public_type_id', 'formation_id'])->unique();
        });

        /* CREATE CERTIFICATION PUBLIC TYPE TABLE */
        Schema::create("certification_public_types", function (Blueprint $table) {
            $table->foreignId('certification_id')->constrained('certifications');
            $table->foreignId('public_type_id')->constrained('public_types');
            $table->primary(['public_type_id', 'certification_id'])->unique();
        });

        /* CREATE PROGRAM PUBLIC TYPE TABLE */
        Schema::create("program_public_types", function (Blueprint $table) {
            $table->foreignId('program_id')->constrained('programs');
            $table->foreignId('public_type_id')->constrained('public_types');
            $table->primary(['public_type_id', 'program_id'])->unique();
        });

        /* CREATE COMMERCIAL CHAPTER PUBLIC TYPE TABLE */
        Schema::create("commercial_chapter_public_types", function (Blueprint $table) {
            $table->foreignId('commercial_chapter_id')->constrained('commercial_chapters');
            $table->foreignId('public_type_id')->constrained('public_types');
            $table->primary(['public_type_id', 'commercial_chapter_id'])->unique();
        });

        /* CREATE NEW PRODUCT TABLE */
        Schema::create("new_products", function (Blueprint $table) {
            $table->id()->primary();
            $table->string('title');
            $table->string('internal_code');
            $table->string('short_title')->nullable();
            $table->foreignId('formation_id')->constrained('formations');
            $table->foreignId("public_type_id")->nullable()->constrained("public_types");
            $table->foreignId("admin_site_id")->nullable()->constrained("sites");
            $table->integer('similar_products_relation')->nullable(true);
            $table->enum('status', ProductStatus::map());
            $table->timestamp('created_at');
            $table->foreignId('created_by')->nullable(false)->constrained('users');
            $table->timestamp('updated_at')->nullable(true);
            $table->foreignId('updated_by')->nullable(true)->constrained('users');
            $table->timestamp('archived_at')->nullable(true);
            $table->foreignId('archived_by')->nullable(true)->constrained('users');
        });

        /* CREATE NEW PRODUCT FIELDS TABLE */
        Schema::create("new_product_fields", function (Blueprint $table) {
            $table->foreignId('product_id')->constrained('new_products');
            $table->foreignId('field_type_id')->constrained('field_types');
            $table->text('content')->nullable();
            $table->primary(['product_id', 'field_type_id'])->unique();
        });

        /* CREATE NEW MODULE FIELDS TABLE */
        Schema::create("new_module_fields", function (Blueprint $table) {
            $table->foreignId('module_id')->constrained('modules');
            $table->foreignId('field_type_id')->constrained('field_types');
            $table->text('content')->nullable();
            $table->primary(['field_type_id', 'module_id'])->unique();
        });

        // ADD NEW FIELDS TO MODULE FIELD TYPE AND PRODUCT FIELD TYPES (max_length, default_content, type)
        Schema::table("module_field_types", function (Blueprint $table) {
            $table->integer('max_length')->nullable();
            $table->string('default_content')->nullable();
            $table->string('input_type')->nullable();
        });

        Schema::table("product_field_types", function (Blueprint $table) {
            $table->integer('max_length')->nullable();
            $table->string('default_content')->nullable();
            $table->string('input_type')->nullable();
        });

        DB::statement("SELECT setval('new_products_id_seq', (SELECT MAX(id) FROM new_products));");


        // CREATE ONE PRODUCT AND ONE FORMATION FROM EACH EXISTING PRODUCT
        DB::statement("INSERT INTO formations (id, title, status, short_title, accreditation_month_duration, is_custom, domain_id, subdomain_id, level, level_description, created_at, created_by)
          SELECT id, title, CASE WHEN status = 'publie' THEN 'valide' ELSE status END, short_title, accreditation_month_duration, is_custom, domain_id, subdomain_id, level, level_description, NOW(), created_by FROM products");

        // USE THE ID OF THE PRODUCT TO FIND THE FORMATION LINKED
        DB::statement("INSERT INTO new_products(id, formation_id, status, title, short_title, internal_code, similar_products_relation, admin_site_id, public_type_id, 
        created_at, created_by, updated_at, updated_by, archived_at, archived_by)
        SELECT p.id, p.id, p.status, p.title, p.short_title, COALESCE(p.internal_code, 'PRO8DB'), p.similar_products_relation, 
        (SELECT s.id FROM sites as s FULL JOIN product_sites as ps ON ps.site_id = s.id WHERE ps.product_id = p.id AND ps.is_administrating_site = true LIMIT 1), 
        (SELECT pt.id from public_types as pt WHERE p.public_type = pt.name), created_at, created_by, updated_at, updated_by, archived_at, archived_by FROM products as p");

        // VERIFY THE COUNT IS GOOD
        // dump(DB::select("SELECT COUNT(*) FROM products;"));
        // dump(DB::select("SELECT COUNT(*) FROM new_products;"));
        // UPDATE ALL MODULE FIELDS TO MATCH THE NEW METHOD
        DB::statement("UPDATE module_field_types as mft set 
        max_length = cast((SELECT parameter_value FROM module_field_type_parameters as mftp WHERE mftp.field_type_id = mft.id AND parameter_id = 1 ) as int), 
        default_content  = cast((SELECT parameter_value FROM module_field_type_parameters as mftp WHERE mftp.field_type_id = mft.id AND parameter_id = 12 ) as varchar(255)),
         input_type  = cast((SELECT parameter_value FROM module_field_type_parameters as mftp WHERE mftp.field_type_id = mft.id AND parameter_id = 2 ) as varchar(255))
        ");

        // UPDATE ALL PRODUCT FIELDS TO MATCH THE NEW METHOD
        DB::statement("UPDATE product_field_types as pft set 
        max_length = cast((SELECT parameter_value FROM product_field_type_parameters as pftp WHERE pftp.field_type_id = pft.id AND parameter_id = 1 LIMIT 1) as int), 
        default_content =  cast((SELECT parameter_value FROM product_field_type_parameters as pftp WHERE pftp.field_type_id = pft.id AND parameter_id = 12 LIMIT 1) as varchar(255)),
        input_type =  cast((SELECT parameter_value FROM product_field_type_parameters as pftp WHERE pftp.field_type_id = pft.id AND parameter_id = 2 LIMIT 1) as varchar(255))");

        // REMOVE ALL THE USELESS TABLES 
        Schema::drop("product_field_type_parameters");
        Schema::drop("module_field_type_parameters");
        Schema::drop("field_parameters");

        // MERGE PRODUCT FIELD TYPES INTO FIELD TYPES
        DB::statement("MERGE INTO field_types as ft
        USING product_field_types as pft
        ON ft.name = pft.name
        WHEN NOT MATCHED AND CONCAT('product_', cast(pft.name as varchar(255))) IN " . $fieldsInProducts . " THEN
            INSERT ( name, max_length, default_content, input_type)
            VALUES ( CONCAT('product_', cast(pft.name as varchar(255))), pft.max_length, pft.default_content, pft.input_type)");

        // MERGE PRODUCT FIELD TYPES INTO FIELD TYPES AS FORMATION TYPES
        DB::statement("MERGE INTO field_types as ft
         USING product_field_types as pft
         ON ft.name = pft.name
         WHEN NOT MATCHED AND CONCAT('formation_', cast(pft.name as varchar(255))) IN " . $fieldsInFormation . " 
             THEN
             INSERT ( name, max_length, default_content, input_type)
             VALUES ( CONCAT('formation_', cast(pft.name as varchar(255))), pft.max_length, pft.default_content, pft.input_type)");

        // MERGE MODULE FIELD TYPES INTO FIELD TYPES
        DB::statement("MERGE INTO field_types as ft
        USING module_field_types as mft
        ON ft.name = mft.name
        WHEN NOT MATCHED THEN
            INSERT (name, max_length, default_content, input_type)
            VALUES (CONCAT('module_', mft.name), mft.max_length, mft.default_content, mft.input_type)");

        // INSERT MISSING FIELDS
        DB::statement("INSERT INTO field_types(name, max_length, default_content, input_type)
        VALUES ('product_cost', null, null, 'textarea'), 
        ('product_margin', null, null, 'number'), 
        ('product_tva', null, null, 'number'), 
        ('product_funders_description', null, 'Décrivez les règles de financements possibles', 'textarea'), 
        ('product_success_rate', null, null, 'number'), 
        ('product_professionnal_integration_rate', null, null, 'number')
        ");

        $productFieldsArray = [
            'product_selling_price',
            'product_margin',
            'product_tva',
            'product_contacts',
            'product_funders_description',
            'product_long_public',
            'product_public',
            'product_long_prerequisites',
            'product_prerequisites',
            'product_price',
            'product_access',
            'product_success_rate',
            'product_professionnal_integration_rate'
        ];

        // DELETE ALL PRODUCT FIELDS NOT LINKED WITH AN ACTUAL NEW PRODUCT
        DB::statement("DELETE FROM product_fields WHERE product_id NOT IN (SELECT id FROM new_products) ");

        // FILL NEW PRODUCT_FIELDS
        DB::statement("
            INSERT INTO new_product_fields (product_id, field_type_id, content)
            SELECT 
                pf.product_id, 
                ft.id, 
                pf.content 
            FROM product_fields as pf 
            LEFT JOIN product_field_types as pft ON pft.id = pf.type_id  
            LEFT JOIN field_types as ft ON REPLACE(ft.name, 'product_', '') = pft.name
            WHERE ft.name IN " . $fieldsInProducts . "
            ORDER BY CASE ft.name
                WHEN 'product_selling_price' THEN 1
                WHEN 'product_margin' THEN 2
                WHEN 'product_tva' THEN 3
                WHEN 'product_contacts' THEN 4
                WHEN 'product_funders_description' THEN 5
                WHEN 'product_long_public' THEN 6
                WHEN 'product_public' THEN 7
                WHEN 'product_long_prerequisites' THEN 8
                WHEN 'product_prerequisites' THEN 9
                WHEN 'product_price' THEN 10
                WHEN 'product_access' THEN 11
                WHEN 'product_success_rate' THEN 12
                WHEN 'product_professionnal_integration_rate' THEN 13
                ELSE 14
            END
        ");

        // FILL THE NEW FIELDS IN PRODUCT FIELDS WITH BLANCK VALUES
        DB::statement("
        INSERT INTO new_product_fields (product_id, field_type_id, content)
        SELECT 
            p.id AS product_id,
            ft.id AS field_type_id,
            NULL AS content
        FROM products AS p
        CROSS JOIN field_types AS ft
        WHERE ft.name IN " . $fieldsInProducts . "
          AND NOT EXISTS (
              SELECT 1 
              FROM new_product_fields AS pf 
              WHERE pf.product_id = p.id AND pf.field_type_id = ft.id
          )
    ");

        // FILL NEW MODULE_FIELDS
        DB::statement("INSERT INTO new_module_fields (module_id, field_type_id, content)
         SELECT module_id, ft.id, pf.content FROM module_fields as pf 
         LEFT JOIN module_field_types as pft ON pft.id = pf.type_id  
         LEFT JOIN field_types as ft ON ft.name = CONCAT('module_',pft.name)
         ");

        // FILL NEW FORMATION FIELDS
        DB::statement("
            INSERT INTO formation_fields(formation_id, field_type_id, content) 
            SELECT 
                pf.product_id, 
                ft.id, 
                pf.content 
            FROM product_fields as pf 
            LEFT JOIN product_field_types as pft ON pft.id = pf.type_id
            LEFT JOIN field_types as ft ON CONCAT('formation_',pft.name) = ft.name
            WHERE ft.name IN " . $fieldsInFormation . "
            ORDER BY CASE ft.name
                WHEN 'formation_long_objectives' THEN 2
                WHEN 'formation_objectives' THEN 3
                WHEN 'formation_long_program' THEN 4
                WHEN 'formation_program' THEN 5
                WHEN 'formation_long_method' THEN 6
                WHEN 'formation_method' THEN 7
                WHEN 'formation_training_benefits' THEN 8
                WHEN 'formation_handicap' THEN 9
                WHEN 'formation_delay' THEN 10
                WHEN 'formation_duration' THEN 11
                WHEN 'formation_training_pace' THEN 12
                WHEN 'formation_long_evaluation' THEN 13
                WHEN 'formation_evaluation' THEN 14
                WHEN 'formation_validation' THEN 15
                WHEN 'formation_long_job_description' THEN 16
                WHEN 'formation_job_description' THEN 17
                WHEN 'formation_long_practical_applications' THEN 18
                WHEN 'formation_practical_applications' THEN 19
                WHEN 'formation_career_opportunities' THEN 20
                WHEN 'formation_further_study' THEN 21
                ELSE 22
            END
        ");
        // FILL NEW FORMATION FIELDS - CORRECTED VERSION
        DB::statement("
        INSERT INTO formation_fields(formation_id, field_type_id, content) 
        SELECT 
            f.id, 
            ft.id, 
            '' 
        FROM formations as f
        CROSS JOIN field_types as ft
        WHERE ft.name IN " . $fieldsInFormation . "
        AND ft.id NOT IN (SELECT ff.field_type_id FROM formation_fields as ff WHERE ff.formation_id = f.id)
        ORDER BY CASE ft.name
            WHEN 'formation_long_objectives' THEN 2
            WHEN 'formation_objectives' THEN 3
            WHEN 'formation_long_program' THEN 4
            WHEN 'formation_program' THEN 5
            WHEN 'formation_long_method' THEN 6
            WHEN 'formation_method' THEN 7
            WHEN 'formation_training_benefits' THEN 8
            WHEN 'formation_handicap' THEN 9
            WHEN 'formation_delay' THEN 10
            WHEN 'formation_duration' THEN 11
            WHEN 'formation_training_pace' THEN 12
            WHEN 'formation_long_evaluation' THEN 13
            WHEN 'formation_evaluation' THEN 14
            WHEN 'formation_validation' THEN 15
            WHEN 'formation_long_job_description' THEN 16
            WHEN 'formation_job_description' THEN 17
            WHEN 'formation_long_practical_applications' THEN 18
            WHEN 'formation_practical_applications' THEN 19
            WHEN 'formation_career_opportunities' THEN 20
            WHEN 'formation_further_study' THEN 21
            ELSE 22
        END
        ");

        // DROP PREVIOUS MODULE FIELDS AND PRODUCT FIELDS
        Schema::dropIfExists("module_fields");
        Schema::dropIfExists("product_fields");

        // RENAME NEW FIELDS
        Schema::rename("new_module_fields", "module_fields");
        Schema::rename("new_product_fields", "product_fields");

        // UPDATE MODULE FIELDS ID TO MATCH THE FIELD TYPES ID
        // DB::statement("UPDATE module_fields as mf SET field_type_id = (SELECT ft.id FROM field_types as ft 
        // LEFT JOIN module_field_types as mft ON mf.field_type_id = mft.id
        // WHERE ft.name = mft.name AND ft.max_length = mft.max_length 
        // AND ft.default_content = mft.default_content )");

        // UPDATE PRODUCT FIELDS ID TO MATCH THE FIELD TYPES ID
        // DB::statement("UPDATE product_fields as pf SET field_type_id = (SELECT ft.id FROM field_types as ft 
        // LEFT JOIN product_field_types as pft ON pf.field_type_id = pft.id
        // WHERE ft.name = pft.name AND ft.max_length = pft.max_length 
        // AND ft.default_content = pft.default_content)");


        // SO HERE WE GET THE field_types fill with all the previous data

        // POPULATE NEW PRODUCTS FIELDS WITH THE NEED FIELDS GET IN PRODUCTS 
        // DB::statement("INSERT INTO product_fields(product_id, field_type_id, content) 
        // SELECT p.id, ft.id, pf.content FROM products as p 
        // LEFT JOIN product_fields as pf ON p.id = pf.product_id 
        // LEFT JOIN field_types as ft ON pf.field_type_id = ft.id
        // WHERE ft.name NOT IN $fieldsInFormation");

        // Supprimer l'ancienne contrainte
        DB::statement("ALTER TABLE histories DROP CONSTRAINT IF EXISTS histories_object_type_check;");

        // Ajouter la nouvelle contrainte avec les nouveaux droits
        DB::statement("
        ALTER TABLE histories ADD CONSTRAINT histories_object_type_check 
        CHECK (\"object_type\" IN (
            'module', 
            'skill', 
            'block', 
            'certification', 
            'product', 
            'program', 
            'commercial chapter',
            'formation'
        ));");

        // DB::statement("SELECT setval('histories_id_seq', (SELECT MAX(id) FROM histories));");

        // DELETE ALL HISTORY WHICH ARE NOT IN PRODUCT
        DB::statement("DELETE from histories where object_type = 'product' AND object_id NOT IN (SELECT id from products) ");

        // INSERT PRODUCT HISTORY TO CTHOSE WHICH DON T GET ONE, WHY I DON T KNOW BUT SOME PRODUCTS DOESNT GET HISTORY
        DB::statement("INSERT INTO histories (object_type, object_id, user_id, date)
        SELECT 'product', p.id, p.created_by, p.created_at FROM new_products as p WHERE p.id NOT IN (SELECT h.object_id from histories as h WHERE h.object_type = 'product')
        ");

        // COPY PRODUCT HISTORY TO CREATE NEW ONE FOR FORMATION
        DB::statement("INSERT INTO histories (object_type, object_id, user_id, date)
        SELECT 'formation', h.object_id, h.user_id, h.date 
        FROM histories as h 
        
        WHERE h.object_type = 'product'");


        // LINKED PUBLIC TYPE TO FORMATIONS
        DB::statement("INSERT INTO formation_public_types (formation_id, public_type_id) 
        SELECT id, 
        (SELECT id FROM public_types as pt WHERE (SELECT public_type FROM products WHERE id = f.id) = pt.name) 
        FROM formations as f");

        // LINKED PUBLIC TYPE TO CERTIFICATIONS
        DB::statement("INSERT INTO certification_public_types (certification_id, public_type_id) 
        SELECT id, 
        (SELECT id FROM public_types as pt WHERE c.public_type = pt.name)
        FROM certifications as c");

        // LINKED PUBLIC TYPE TO PROGRAMS
        DB::statement("INSERT INTO program_public_types (program_id, public_type_id) 
        SELECT id, 
        (SELECT id FROM public_types as pt WHERE p.public = pt.name) 
        FROM programs as p");

        // LINKED PUBLIC TYPE TO COMMERCIAL CHAPTERS
        DB::statement("INSERT INTO commercial_chapter_public_types (commercial_chapter_id, public_type_id) 
         SELECT id, 
         (SELECT id FROM public_types as pt WHERE cc.public_type = pt.name) 
         FROM commercial_chapters as cc WHERE EXISTS (SELECT 1 FROM public_types as pt WHERE cc.public_type = pt.name)");

        // UPDATE ALL THE ADJACENT TABLES OFF PRODUCTS 

        /* UPDATE PRODUCT SITES */
        Schema::table("product_sites", function (Blueprint $table) {
            $table->foreignId("formation_id")->nullable()->constained("formations");
        });

        // Find a way to update product_id too and being able to remove it easily
        // INSERT INTO product_sites(new_product_id, site_id, is_training_site, is_administrating_site) 
        // VALUES (SELECT product_id, site_id, is_training_site, is_administrating_site FROM product_sites)

        // DELETE ALL THE NON EXISTING PRODUCT
        DB::statement("DELETE from product_sites where product_id NOT IN (SELECT id from products)");
        DB::statement("DELETE from product_elements where product_id NOT IN (SELECT id from products)");

        // Assign the values
        DB::statement("UPDATE product_sites set formation_id = product_id ");

        // Corrected code to drop the foreign key from prodct_sites that i forgot to change the constraint name after rename it
        DB::statement('ALTER TABLE product_sites DROP CONSTRAINT IF EXISTS program_sites_product_id_foreign');


        // Drop the prev column
        Schema::table("product_sites", function (Blueprint $table) {
            // $table->dropPrimary();
            // $table->primary(["formation_id", "site_id"]);
            $table->dropColumn("product_id");
            $table->foreignId("formation_id")->change()->constrained("formations");
        });

        // Rename the table
        Schema::rename("product_sites", "formation_sites");

        /* UPDATE PRODUCT FUNDERS */
        Schema::table("product_funders", function (Blueprint $table) {
            $table->foreignId("new_product_id")->nullable()->constrained("new_products");
        });

        // Assign the values
        DB::statement("UPDATE product_funders set new_product_id = product_id");

        // Drop the prev column and rename the new
        Schema::table("product_funders", function (Blueprint $table) {
            $table->dropForeign(["product_id"]);
            $table->dropColumn("product_id");
            $table->renameColumn("new_product_id", "product_id");
            $table->foreignId("product_id")->change();
        });

        // DROP MODULE PRODUCT TABLE WHICH IS UNUSE
        Schema::dropIfExists("product_modules");

        /* UPDATE PRODUCT ELEMENTS  */

        Schema::table("product_elements", function (Blueprint $table) {
            $table->foreignId("formation_id")->nullable(true)->constained("formation");
        });

        // Assign the values
        DB::statement("UPDATE product_elements set formation_id = product_id");


        // Drop previous key
        Schema::table('product_elements', function (Blueprint $table) {
            // $table->dropPrimary(["product_id"]);
            // $table->dropForeign(["product_id"]);
            $table->dropColumn("product_id");
            $table->foreignId("formation_id")->change();
        });

        // Rename the table
        Schema::rename("product_elements", "formation_elements");


        /* UPDATE PROGRAM CHAPTERS */
        Schema::table("program_chapters", function (Blueprint $table) {
            $table->foreignId("new_product_id")->nullable(true)->constained("new_products");
        });

        // Assign values
        DB::statement("UPDATE program_chapters set new_product_id = product_id");

        // Drop the prev column and rename the new
        Schema::table("program_chapters", function (Blueprint $table) {
            $table->dropForeign(["product_id"]);
            $table->dropColumn("product_id");
            $table->renameColumn("new_product_id", "product_id");
        });

        /* UPDATE PRODUCT COMMERCIAL CHAPTERS */
        Schema::table("product_commercial_chapters", function (Blueprint $table) {
            $table->foreignId("new_product_id")->nullable(true)->constained("new_products");
        });

        // Assign values
        DB::statement("UPDATE product_commercial_chapters set new_product_id = product_id");

        // Drop the prev column and rename the new
        Schema::table("product_commercial_chapters", function (Blueprint $table) {
            $table->dropForeign(["product_id"]);
            $table->dropColumn("product_id");
            $table->renameColumn("new_product_id", "product_id");
            $table->foreignId("product_id")->change();
        });

        /* DROP TABLES */
        Schema::drop("products");
        Schema::drop("product_field_types");
        Schema::drop("module_field_types");

        /* RENAME ELEMENTS */
        Schema::rename("new_products", "products");

        /* CREATE EXPORT TABLE */
        Schema::create("exports", function (Blueprint $table) {
            $table->id()->primary();
            $table->string("name");
        });

        /* CREATE PRODUCT EXPORT TABLE */
        Schema::create("product_exports", function (Blueprint $table) {
            $table->foreignId("product_id")->constained("products");
            $table->foreignId("export_id")->constained("exports");
        });

        DB::statement("SELECT setval('formations_id_seq', (SELECT MAX(id) FROM formations));");
        DB::statement("SELECT setval('new_products_id_seq', (SELECT MAX(id) FROM products));");
    }



    public function down(): void
    {

        $productFieldsArray = [
            'product_contacts',
            'product_long_public',
            'product_public',
            'product_long_prerequisites',
            'product_prerequisites',
            'product_access',
            'product_qualification_level',
            'product_long_objectives',
            'product_objectives',
            'product_long_program',
            'product_program',
            'product_long_method',
            'product_method',
            'product_training_benefits',
            'product_handicap',
            'product_delay',
            'product_duration',
            'product_training_pace',
            'product_long_evaluation',
            'product_evaluation',
            'product_validation',
            'product_long_job_description',
            'product_job_description',
            'product_long_practical_applications',
            'product_practical_applications',
            'product_career_opportunities',
            'product_further_study'
        ];

        $fieldsInProducts = "('" . implode("', '", $productFieldsArray) . "')";

        // Drop the newly created tables
        Schema::dropIfExists('exports');
        Schema::dropIfExists('product_exports');

        // Rename the tables back to their original names
        Schema::rename('products', 'new_products');
        Schema::rename('product_fields', 'new_product_fields');
        Schema::rename('module_fields', 'new_module_fields');

        // Recreate the old product table
        Schema::create('products', function (Blueprint $table) {
            $table->id('id')->primary();
            $table->string('title');
            $table->enum('status', ProductStatus::map())->default('brouillon');
            $table->boolean('is_custom');
            $table->string('internal_code')->nullable();
            $table->enum("public_type", PublicType::map())->nullable();
            $table->integer('accreditation_month_duration')->nullable(true);
            $table->string('short_title')->nullable(true);
            $table->string('level_description')->nullable(true);
            $table->integer('level')->nullable(true);
            $table->foreignId('domain_id')->nullable(true)->constrained("domains")
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('subdomain_id')->nullable(true)->constrained("sub_domains")
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->integer('similar_products_relation')->nullable(true)
                ->comment('Should represent an equivalence relation')->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->timestamp('created_at');
            $table->foreignId('created_by')->nullable(true)->constrained('users');
            $table->timestamp('updated_at')->nullable(true);
            $table->foreignId('updated_by')->nullable(true)->constrained('users');
            $table->timestamp('archived_at')->nullable(true);
            $table->foreignId('archived_by')->nullable(true)->constrained('users');
        });

        // Populate the old products table with data from new_products
        DB::statement("INSERT INTO products (id, title, short_title, accreditation_month_duration, is_custom, domain_id, subdomain_id, level, 
        level_description, status, internal_code, public_type, similar_products_relation, created_at, created_by, updated_at, updated_by, archived_at, archived_by)
        SELECT id, title, short_title, accreditation_month_duration, is_custom, domain_id, subdomain_id, level, level_description, status, 
        (SELECT internal_code FROM new_products as np WHERE np.formation_id = f.id LIMIT 1),
        (SELECT name from public_types as pt LEFT JOIN new_products as np ON np.public_type_id = pt.id WHERE pt.id = np.public_type_id LIMIT 1), 
        (SELECT similar_products_relation FROM new_products as np WHERE np.formation_id = f.id LIMIT 1), 
        created_at, created_by, updated_at, updated_by, archived_at, archived_by FROM formations as f");

        // Recreate the old field types tables
        Schema::create('product_field_types', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('name');
        });

        Schema::create('module_field_types', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('name');
        });

        // Recreate the old field parameters table
        Schema::create('field_parameters', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('name');
            $table->boolean("is_behaviour");
            $table->boolean("is_validator");
            $table->boolean("is_nativ");
        });

        // Recreate the old product field parameters table
        Schema::create('product_field_type_parameters', function (Blueprint $table) {
            $table->foreignId('field_type_id')->constrained('product_field_types')->primary()
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('parameter_id')->constrained('field_parameters')->primary()
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->string('parameter_value')->nullable(true);
        });

        // Recreate the old module field parameters table
        Schema::create('module_field_type_parameters', function (Blueprint $table) {
            $table->primary(['field_type_id', 'parameter_id']);
            $table->foreignId('field_type_id')->constrained('module_field_types')->unique()
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('parameter_id')->constrained('field_parameters')
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->string('parameter_value')->nullable(true);
        });

        // Recreate the old product fields table
        Schema::create('product_fields', function (Blueprint $table) {
            $table->primary(['type_id', 'product_id'])->unique();
            $table->foreignId('product_id')->constrained('products')
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->string('title')->nullable();
            $table->text('content')->nullable();
            $table->foreignId('type_id')->constrained('product_field_types')
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');
        });

        // Recreate the old module fields table
        Schema::create('module_fields', function (Blueprint $table) {
            $table->primary(['type_id', 'module_id'])->unique();
            $table->foreignId('module_id')->constrained('modules');
            $table->string('title')->nullable();
            $table->text('content')->nullable();
            $table->foreignId('type_id')->constrained('module_field_types')
                ->onUpdate('NO ACTION')->onDelete('NO ACTION');
        });

        // INSERT FIELD PARAMETERS
        DB::statement("
        INSERT INTO field_parameters (id, name, is_behaviour, is_validator, is_nativ) VALUES
        (1, 'max_length', false, true, true),
        (2, 'type', false, true, true),
        (3, 'min_length', false, true, true),
        (4, 'date', false, true, true),
        (5, 'datetime', false, true, true),
        (6, 'integer', false, true, true),
        (7, 'number', false, true, true),
        (8, 'boolean', false, true, true),
        (9, 'max_value', false, true, true),
        (10, 'min_value', false, true, true),
        (11, 'tooltip', true, false, true),
        (12, 'placeholder', true, false, true),
        (13, 'required', true, false, true),
        (14, 'default_title', true, false, true),
        (15, 'default_content', true, false, true),
        (16, 'order_in_program', true, false, true),
        (17, 'order_in_extraction', true, false, true),
        (18, 'logo_in_program', true, false, true)");

        // INSERT THE NAME OF PRODUCT_FIELDS
        DB::statement("INSERT INTO product_field_types(name)
        SELECT DISTINCT REPLACE(name, 'product_', '') FROM field_types as ft WHERE ft.name LIKE 'product_%' ");

        // INSERT THE NAME OF PRODUCT_FIELDS
        DB::statement("INSERT INTO product_field_types(name)
          SELECT DISTINCT REPLACE(name, 'formation_', '') FROM field_types as ft WHERE ft.name LIKE 'formation_%' ");

        // INSERT INPUT TYPE IN PRODUCT FIELDS PARAMETERS
        DB::statement("INSERT INTO product_field_type_parameters (field_type_id, parameter_id, parameter_value)
        SELECT pft.id, 2, (SELECT input_type FROM field_types as ft WHERE REPLACE(ft.name, 'product_', '') = pft.name LIMIT 1 ) FROM product_field_types as pft
        WHERE  (SELECT input_type FROM field_types as ft WHERE REPLACE(ft.name, 'product_', '') = pft.name LIMIT 1) IS NOT NULL");

        //  INSERT DEFAULT CONTENT IN PRODUCT FIELDS PARAMETERS
        DB::statement("INSERT INTO product_field_type_parameters (field_type_id, parameter_id, parameter_value)
          SELECT pft.id, 12, (SELECT default_content FROM field_types as ft WHERE REPLACE(ft.name, 'product_', '') = pft.name LIMIT 1) FROM product_field_types as pft
          WHERE  (SELECT default_content FROM field_types as ft WHERE REPLACE(ft.name, 'product_', '') = pft.name LIMIT 1) IS NOT NULL");

        //  INSERT LIMIT IN PRODUCT FIELDS PARAMETERS
        DB::statement("INSERT INTO product_field_type_parameters (field_type_id, parameter_id, parameter_value)
        SELECT pft.id, 1, (SELECT max_length FROM field_types as ft WHERE REPLACE(ft.name, 'product_', '') = pft.name LIMIT 1) FROM product_field_types as pft 
        WHERE  (SELECT max_length FROM field_types as ft WHERE REPLACE(ft.name, 'product_', '') = pft.name LIMIT 1) IS NOT NULL");

        // INSERT INPUT TYPE IN PRODUCT FIELDS PARAMETERS
        DB::statement("INSERT INTO product_field_type_parameters (field_type_id, parameter_id, parameter_value)
              SELECT pft.id, 2, (SELECT input_type FROM field_types as ft WHERE REPLACE(ft.name, 'formation_', '') = pft.name) FROM product_field_types as pft
              WHERE  (SELECT input_type FROM field_types as ft WHERE REPLACE(ft.name, 'formation_', '') = pft.name) IS NOT NULL");

        //  INSERT DEFAULT CONTENT IN PRODUCT FIELDS PARAMETERS
        DB::statement("INSERT INTO product_field_type_parameters (field_type_id, parameter_id, parameter_value)
                SELECT pft.id, 12, (SELECT default_content FROM field_types as ft WHERE REPLACE(ft.name, 'formation_', '') = pft.name) FROM product_field_types as pft
                WHERE  (SELECT default_content FROM field_types as ft WHERE REPLACE(ft.name, 'formation_', '') = pft.name) IS NOT NULL");

        //  INSERT LIMIT IN PRODUCT FIELDS PARAMETERS
        DB::statement("INSERT INTO product_field_type_parameters (field_type_id, parameter_id, parameter_value)
              SELECT pft.id, 1, (SELECT max_length FROM field_types as ft WHERE REPLACE(ft.name, 'formation_', '') = pft.name) FROM product_field_types as pft 
              WHERE  (SELECT max_length FROM field_types as ft WHERE REPLACE(ft.name, 'formation_', '') = pft.name) IS NOT NULL");


        DB::statement("INSERT INTO module_field_types(name)
        SELECT DISTINCT REPLACE(name, 'module_', '') FROM field_types as ft WHERE ft.name LIKE 'module_%' ");

        // INSERT INPUT TYPE IN MODULE FIELDS PARAMETERS
        DB::statement("INSERT INTO module_field_type_parameters (field_type_id, parameter_id, parameter_value)
        SELECT pft.id, 2, (SELECT input_type FROM field_types as ft WHERE REPLACE(ft.name, 'module_', '') = pft.name) FROM module_field_types as pft
        WHERE  (SELECT input_type FROM field_types as ft WHERE REPLACE(ft.name, 'module_', '') = pft.name) IS NOT NULL");

        //  INSERT DEFAULT CONTENT IN module FIELDS PARAMETERS
        DB::statement("INSERT INTO module_field_type_parameters (field_type_id, parameter_id, parameter_value)
        SELECT pft.id, 12, (SELECT default_content FROM field_types as ft WHERE REPLACE(ft.name, 'module_', '') = pft.name) FROM module_field_types as pft
        WHERE  (SELECT default_content FROM field_types as ft WHERE REPLACE(ft.name, 'module_', '') = pft.name) IS NOT NULL");

        //  INSERT LIMIT IN module FIELDS PARAMETERS
        DB::statement("INSERT INTO module_field_type_parameters (field_type_id, parameter_id, parameter_value)
        SELECT pft.id, 1, (SELECT max_length FROM field_types as ft WHERE REPLACE(ft.name, 'module_', '') = pft.name) FROM module_field_types as pft 
        WHERE  (SELECT max_length FROM field_types as ft WHERE REPLACE(ft.name, 'module_', '') = pft.name) IS NOT NULL");


        // dd(DB::select("SELECT * FROM product_field_types"), DB::select("SELECT * FROM field_types LIMIT 30"));

        // Rebascule des fields products
        // We need to redefine the fields from each formation id, and find the first product that we find to complete the missing info
        DB::statement("INSERT INTO product_fields (product_id, type_id, content)
        SELECT ff.formation_id, 
        COALESCE(pf.type_id, ff.field_type_id) AS type_id, -- Coalesce find the first non null value in an array
        COALESCE(pf.content, ff.content) AS content 
        FROM formation_fields as ff 
        LEFT JOIN field_types as ft ON ft.id = ff.field_type_id -- Join field types to get the name
        LEFT JOIN product_fields as pf ON pf.product_id = (SELECT id FROM new_products as np WHERE np.formation_id = ff.formation_id LIMIT 1) 
        WHERE REPLACE(ft.name, 'formation_', '') IN (SELECT name FROM product_field_types) OR REPLACE(ft.name, 'product_', '') IN (SELECT name FROM product_field_types)");


        // Rebascule des fields formation
        // DB::statement("INSERT INTO product_fields (product_id, type_id, content)
        //    SELECT product_id, field_type_id, content FROM new_product_fields WHERE field_type_id IN (SELECT id FROM product_field_types)");

        // dd(DB::select("SELECT * FROM  module_field_types LIMIT 30"));
        DB::statement("INSERT INTO module_fields (module_id, type_id, content)
        SELECT module_id, (SELECT id FROM module_field_types as mft WHERE mft.name = REPLACE(ft.name, 'module_', '') LIMIT 1), content FROM new_module_fields as nmf LEFT JOIN field_types as ft ON ft.id = field_type_id");

        // DELETE ALL THE HISTORIES LINKED TO A FORMATION
        DB::statement("DELETE FROM histories WHERE object_type = 'formation'");

        // Supprimer la contrainte modifiée
        DB::statement("ALTER TABLE histories DROP CONSTRAINT IF EXISTS histories_object_type_check;");

        // Supprimer les lignes avec des valeurs non valides
        DB::statement("DELETE FROM histories
        WHERE \"object_type\" NOT IN (
             'module', 
            'skill', 
            'block', 
            'certification', 
            'product', 
            'program', 
            'commercial chapter'
        );");

        // Restaurer la contrainte précédente
        DB::statement("
        ALTER TABLE histories ADD CONSTRAINT histories_object_type_check 
        CHECK (\"object_type\" IN (
            'module', 
            'skill', 
            'block', 
            'certification', 
            'product', 
            'program', 
            'commercial chapter'
        ));");

        // Rename the tables back to their original names
        Schema::rename('formation_elements', 'product_elements');

        // Remove formation key from product_elements
        Schema::table('product_elements', function (Blueprint $table) {
            $table->foreignId('product_id')->nullable()->constrained('products');
        });

        DB::statement("UPDATE product_elements set product_id = formation_id");

        Schema::table('product_elements', function (Blueprint $table) {
            $table->dropColumn("formation_id");
            $table->foreignId('product_id')->change();
        });

        // Rename formation_sites
        Schema::rename('formation_sites', 'product_sites');

        // Restore the original foreign keys and columns
        Schema::table('product_sites', function (Blueprint $table) {
            $table->foreignId('product_id')->nullable()->constrained('products');
        });
        // Assign the values
        DB::statement("UPDATE product_sites set product_id = formation_id");

        // Drop the prev column
        Schema::table("product_sites", function (Blueprint $table) {
            // $table->dropPrimary();
            // $table->primary(["formation_id", "site_id"]);
            $table->dropForeign(['formation_id']);
            $table->dropColumn('formation_id');
            $table->foreignId("product_id")->change();
        });

        // Funders
        Schema::table('product_funders', function (Blueprint $table) {
            $table->renameColumn('product_id', 'new_product_id');
            $table->foreignId('product_id')->nullable()->constrained('products');
        });
        // DELETE ALL the non existing values
        DB::statement("DELETE FROM product_funders WHERE new_product_id NOT IN (SELECT id FROM products)");
        // Assign the values back
        DB::statement("UPDATE product_funders set product_id = new_product_id");


        Schema::table('product_funders', function (Blueprint $table) {
            $table->dropForeign(['new_product_id']);
            $table->dropColumn('new_product_id');
            $table->foreignId('product_id')->change();
        });


        /* PROGRAM CHAPTERS */

        Schema::table('program_chapters', function (Blueprint $table) {
            $table->renameColumn('product_id', 'new_product_id');
            $table->foreignId('product_id')->nullable()->constrained('products');
        });

        DB::statement("DELETE FROM program_chapters WHERE new_product_id NOT IN (SELECT id from products)");

        DB::statement("UPDATE program_chapters set product_id = new_product_id");

        Schema::table('program_chapters', function (Blueprint $table) {
            $table->dropColumn('new_product_id');
        });


        /* PRODUCT COMMERCIAL CHAPTERS */
        Schema::table('product_commercial_chapters', function (Blueprint $table) {
            $table->renameColumn('product_id', 'new_product_id');
            $table->foreignId('product_id')->nullable()->constrained('products');
        });
        // DELETE ALL the non existing values
        DB::statement("DELETE FROM product_commercial_chapters WHERE new_product_id NOT IN (SELECT id FROM products)");
        // Assign the values back
        DB::statement("UPDATE product_commercial_chapters set product_id = new_product_id");

        Schema::table('product_commercial_chapters', function (Blueprint $table) {
            $table->dropColumn('new_product_id');
            $table->foreignId('product_id')->change();
        });



        // Drop the new tables
        Schema::dropIfExists('new_product_fields');
        Schema::dropIfExists('new_module_fields');
        Schema::dropIfExists('formation_fields');
        Schema::dropIfExists('formation_public_types');
        Schema::dropIfExists('certification_public_types');
        Schema::dropIfExists('program_public_types');
        Schema::dropIfExists('commercial_chapter_public_types');
        Schema::dropIfExists('new_products');
        Schema::dropIfExists('formations');
        Schema::dropIfExists('field_types');
        Schema::dropIfExists('public_types');
    }
};


/**
 * Reverse the migrations.
 */
    // public function down(): void
    // {

    //     Schema::drop("exports");
    //     Schema::drop("product_exports");


    //     /* RECREATE OLD PRODUCT */
    //     Schema::create('old_products', function (Blueprint $table) {
    //         $table->id('id')->primary();
    //         $table->string('title');
    //         $table->enum('status', ProductStatus::map())->default('brouillon');
    //         $table->boolean('is_custom');
    //         $table->string('internal_code')->unique()->index();
    //         // $table->string('external_code')->index();
    //         $table->enum("public_type", PublicType::map())->default('');  
    //         $table->integer('accreditation_month_duration')->nullable(true);
    //         $table->string('short_title')->nullable(true);
    //         $table->string('level_description')->nullable(true);
    //         $table->integer('level')->nullable(true);
    //         $table->foreignId('domain_id')->nullable(true)->constrained("domains")
    //         ->onUpdate('NO ACTION')->onDelete('NO ACTION'); 
    //         $table->foreignId('subdomain_id')->nullable(true)->constrained("domains")
    //         ->onUpdate('NO ACTION')->onDelete('NO ACTION');

    //         $table->integer('similar_products_relation')->nullable(true)
    //         ->comment('Should represent a equivalence relation')->onUpdate('NO ACTION')->onDelete('NO ACTION');
    //         $table->timestamp('created_at');
    //         $table->foreignId('created_by')->nullable(true)->constrained('users');
    //         $table->timestamp('updated_at')->nullable(true);
    //         $table->foreignId('updated_by')->nullable(true)->constrained('users');
    //         $table->timestamp('archived_at')->nullable(true);
    //         $table->foreignId('archived_by')->nullable(true)->constrained('users');
    //     });


    //     DB::statement("INSERT INTO old_products (id, title,  short_title, accreditation_month_duration, is_custom, domain_id, sub_domain_id, level, level_description, status, internal_code, similar_products_relation,
    //     created_at, created_by, updated_at, updated_by, archived_at, archived_by)
    //      VALUES (SELECT id, title, short_title, accreditation_month_duration, is_custom, domain_id, sub_domain_id, level, level_description, 
    //      (SELECT status, internal_code, similar_products_relation,  created_at, created_by, updated_at, updated_by, archived_at, archived_by FROM products as p  WHERE p.formation_id = f.id) FROM formations as f)");

    //     /* RECREATE OLD FIELD TYPES */
    //     Schema::create("product_field_types", function (Blueprint $table) {
    //         $table->id("id")->unique()->primary();
    //         $table->string("name");
    //     });

    //     Schema::create('module_field_types', function (Blueprint $table) {
    //         $table->id('id')->unique()->primary();
    //         $table->string('name');        
    //     });

    //     /* RECREATE OLD FIELD PARAMETERS  */
    //     Schema::create('field_parameters', function (Blueprint $table) {
    //         $table->id('id')->unique()->primary();
    //         $table->string('name');
    //         $table->boolean("is_behaviour");
    //         $table->boolean("is_validator");
    //         $table->boolean("is_nativ");
    //     });

    //     /* RECREATE OLD PRODUCT FIELD PARAMETERS  */
    //     Schema::create("product_field_type_parameters", function (Blueprint $table) {
    //         $table->foreignId('field_type_id')->constrained('product_field_types')->primary()
    //         ->onUpdate('NO ACTION')->onDelete('NO ACTION');
    //         $table->foreignId('parameter_id')->constrained('field_parameters')->primary()
    //         ->onUpdate('NO ACTION')->onDelete('NO ACTION');
    //         $table->string('parameter_value')->nullable(true);
    //     });

    //     /* RECREATE OLD MODULE FIELD PARAMETERS  */
    //     Schema::create("module_field_type_parameters", function (Blueprint $table) {
    //         $table->primary(['field_type_id', 'parameter_id']);
    //         $table->foreignId("field_type_id")->constrained('module_field_types')->unique()
    //         ->onUpdate('NO ACTION')->onDelete('NO ACTION');
    //         $table->foreignId('parameter_id')->constrained('field_parameters')
    //         ->onUpdate('NO ACTION')->onDelete('NO ACTION');
    //         $table->string('parameter_value')->nullable(true);
    //     });

    //     /* CREATE OLD PRODUCT FIELDS TABLE */

    //     Schema::create("old_product_fields", function (Blueprint $table) {
    //         $table->primary(['type_id', 'product_id'])->unique();
    //         $table->foreignId("product_id")->constrained(table: "old_products")
    //         ->onUpdate('NO ACTION')->onDelete('NO ACTION');
    //         $table->string("title");
    //         $table->text("content");
    //         $table->foreignId("type_id")->constrained("product_field_types")
    //         ->onUpdate('NO ACTION')->onDelete('NO ACTION');
    //     });

    //      /* CREATE OLD MODULE FIELDS TABLE */
    //      Schema::create('old_module_fields', function (Blueprint $table) {
    //         $table->primary(['type_id', 'module_id'])->unique();
    //         $table->foreignId('module_id')->constrained('modules');
    //         $table->string('title');
    //         $table->text('content');
    //         $table->foreignId("type_id")->constrained("module_field_types")
    //         ->onUpdate('NO ACTION')->onDelete('NO ACTION');
    //     });

    // }