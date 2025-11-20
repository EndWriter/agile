<?php

use App\Enums\CertificationType;
use App\Enums\ClientProgramStatus;
use App\Enums\ContentOrigin;
use App\Enums\ContentStatus;
use App\Enums\HistoryTrackedObjectType;
use App\Enums\ProductStatus;
use App\Enums\ProductType;
use App\Enums\ProgramChapterType;
use App\Enums\ProgramFieldGroupeType;
use App\Enums\ProgramFieldType;
use App\Enums\ProgramStatus;
use App\Enums\PublicType;
use App\Enums\RightLevel;
use App\Enums\RightType;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;


return new class extends Migration
{


    public function up()
    {
       
        Schema::create('domains', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('name');
            $table->string('code');
        });

        Schema::create('funders', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('name');
        });

        Schema::create('Quote', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
        });
       
        Schema::create('certifiers', function (Blueprint $table) {
            $table->id('id')->primary();
            $table->string('name')->nullable(true);
        });

        Schema::create('sites', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('name');
            $table->string('adress');
        });

        Schema::create("product_field_types", function (Blueprint $table) {
            $table->id("id")->unique()->primary();
            $table->string("name");
        });

        Schema::create('module_field_types', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('name');        
        });

        Schema::create('commercial_offers', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('client');
        });

        Schema::create('commercial_chapters', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->enum('type', ProgramChapterType::map());
            $table->string('title');
        });

        Schema::create('program_sections', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('name');
            $table->integer('order');
        });

        Schema::create('global_rights', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('name');
        });

        Schema::create('global_right_levels', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('name');
        });

        Schema::create('products', function (Blueprint $table) {
            $table->id('id')->primary();
            $table->string('title');
            $table->enum('status', ProductStatus::map())->default('brouillon');
            $table->boolean('is_custom');
            $table->string('internal_code')->unique()->index();
            // $table->string('external_code')->index();
            $table->enum("public_type", PublicType::map())->default('');  
            $table->integer('accreditation_month_duration')->nullable(true);
            $table->string('short_title')->nullable(true);
            $table->string('level_description')->nullable(true);
            $table->integer('level')->nullable(true);
            $table->foreignId('domain_id')->nullable(true)->constrained("domains")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            
            $table->integer('similar_products_relation')->nullable(true)
            ->comment('Should represent a equivalence relation')->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->timestamp('created_at');
            $table->foreignId('created_by')->nullable(true)->constrained('users');
            $table->timestamp('updated_at')->nullable(true);
            $table->foreignId('updated_by')->nullable(true)->constrained('users');
            $table->timestamp('archived_at')->nullable(true);
            $table->foreignId('archived_by')->nullable(true)->constrained('users');
        });

        Schema::create('sub_domains', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('name');
            $table->string('code');
        });

        Schema::table('products', function (Blueprint $table) {
            $table->foreignId('subdomain_id')->nullable(true)->constrained("sub_domains")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
        });


        Schema::create('modules',  function (Blueprint $table) {
            $table->id('id')->primary();
            $table->string('title');
            $table->string("internal_code")->nullable(true);
            $table->integer("half_day_duration")->nullable(true);
            $table->enum('status', ContentStatus::map());
            $table->foreignId('domain_id')->nullable(false)->constrained('domains');
            $table->foreignId('sub_domain_id')->nullable(true)->constrained('sub_domains');
            $table->timestamp('created_at');
            $table->foreignId('created_by')->nullable(true)->constrained('users');
            $table->timestamp('updated_at')->nullable(true);
            $table->foreignId('updated_by')->nullable(true)->constrained('users');
            $table->timestamp('archived_at')->nullable(true);
            $table->foreignId('archived_by')->nullable(true)->constrained('users');
        });

        Schema::create('skills', function (Blueprint $table) {
            $table->id('id')->primary();
            $table->string('title', 2000);
            $table->enum('origin', ContentOrigin::map()); 
            $table->string('internal_code')->unique()->nullable(true);
            $table->enum('status', ContentStatus::map()); 
            $table->string('external_url')->nullable(true);
            $table->foreignId('certifier_id')->nullable(true)->constrained("certifiers")
            ->onUpdate('NO ACTION')->onDelete('RESTRICT');
            $table->date('external_end_date')->nullable(true);
            $table->date('external_creation_date')->nullable(true);
            $table->string('external_code')->nullable(true);
            $table->timestamp('created_at');
            $table->foreignId('created_by')->nullable(true)->constrained('users');
            $table->timestamp('updated_at')->nullable(true);
            $table->foreignId('updated_by')->nullable(true)->constrained('users');
            $table->timestamp('archived_at')->nullable(true);
            $table->foreignId('archived_by')->nullable(true)->constrained('users');
        });

        Schema::create('skill_modules', function (Blueprint $table) {
            $table->foreignId('skill_id')->constrained("skills")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('module_id')->constrained("modules")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->primary(['skill_id', 'module_id']);
            $table->integer('order');
        });

        Schema::create("blocks", function (Blueprint $table) {
            $table->id("id")->primary()->unique(false);
            $table->string("title");
            $table->string("external_code")->nullable(true);
            $table->string("external_url")->nullable(true);
            $table->date("external_creation_date")->nullable(true);
            $table->date("external_end_date")->nullable(true);
            $table->foreignId('certifier_id')->nullable(true)->constrained("certifiers")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->string('internal_code')->unique()->nullable(true);
            $table->enum('status', ContentStatus::map());
            $table->enum('origin', ContentOrigin::map());
            $table->timestamp('created_at');
            $table->foreignId('created_by')->nullable(true)->constrained('users');
            $table->timestamp('updated_at')->nullable(true);
            $table->foreignId('updated_by')->nullable(true)->constrained('users');
            $table->timestamp('archived_at')->nullable(true);
            $table->foreignId('archived_by')->nullable(true)->constrained('users');
        });

        Schema::create('block_skills', function (Blueprint $table) {
            $table->primary(['block_id', 'skill_id']);
            $table->foreignId('block_id')->constrained("blocks")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('skill_id')->constrained("skills")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->integer('order');
        });

        Schema::create('certifications', function (Blueprint $table) {
            $table->id('id')->primary();
            $table->string('title');
            $table->string("external_code")->nullable(true);
            $table->string("external_url")->nullable(true);
            $table->date("external_creation_date")->nullable(true);
            $table->date("external_end_date")->nullable(true);
            $table->string("internal_code")->nullable(true);
            // $table->integer("level")->nullable(false);
            $table->foreignId('certifier_id')->nullable(true)->constrained("certifiers")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->enum('status', ContentStatus::map());
            $table->enum('origin', ContentOrigin::map());
            $table->enum("public_type", PublicType::map());
            $table->string('type')->nullable(true);
            $table->timestamp('created_at');
            $table->foreignId('created_by')->nullable(true)->constrained('users');
            $table->timestamp('updated_at')->nullable(true);
            $table->foreignId('updated_by')->nullable(true)->constrained('users');
            $table->timestamp('archived_at')->nullable(true);
            $table->foreignId('archived_by')->nullable(true)->constrained('users');
        });

        Schema::create('certification_blocks', function (Blueprint $table) {
            $table->primary(['certification_id', 'block_id']);
            $table->foreignId('certification_id')->constrained("certifications")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('block_id')->constrained("blocks")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->integer('order');
        });

        Schema::create('product_elements', function (Blueprint $table) {
            // $table->id('id')->primary();
            $table->foreignId('product_id')->comment("Should correspond to the non null field")->primary()->constrained('products')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('certification_id')->nullable(true)->constrained("certifications")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('block_id')->nullable(true)->constrained("blocks")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('skill_id')->nullable(true)->constrained("skills")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('module_id')->nullable(true)->constrained("modules")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->enum('type', ProductType::map());

        });
        DB::statement("
            ALTER TABLE product_elements ADD CONSTRAINT check_only_one_non_null
            CHECK (
                (CASE WHEN certification_id IS NOT NULL THEN 1 ELSE 0 END + 
                 CASE WHEN block_id IS NOT NULL THEN 1 ELSE 0 END + 
                 CASE WHEN skill_id IS NOT NULL THEN 1 ELSE 0 END + 
                 CASE WHEN module_id IS NOT NULL THEN 1 ELSE 0 END) = 1
            )
            ");

        DB::statement("COMMENT ON TABLE product_elements IS 'Only one of certification_id, block_id, skill_id, module_id should be not null'");

        Schema::create('product_modules', function (Blueprint $table) {
            $table->foreignId('product_id')->constrained("product_elements", 'product_id')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('module_id')->constrained("modules")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->integer('half_day_duration');
        });

      

        Schema::table('users', function (Blueprint $table) {
            // $table->id('id')->unique()->primary();
            // $table->string('first_name');
            // $table->string('last_name');
            $table->string('password');
        });

        Schema::create('user_rights', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->foreignId('user_id')->constrained("users")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->enum('right', RightType::map());
            $table->enum('right_level', RightLevel::map());
        });

        
        

        Schema::create('product_sites', function (Blueprint $table) {
            // $table->primary(['product_id', 'site_id']);
            $table->foreignId('product_id')->constrained("products")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('site_id')->constrained("sites")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->boolean("is_training_site");
            $table->boolean("is_administrating_site");
        });

        Schema::create("extra_product_modules", function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->foreignId("module_id")->constrained("modules")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->enum("type", ProductType::map())->index();
            $table->foreignId("section_id")->index()->constrained("program_sections")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->integer('order')->index();
            $table->integer('half_day_duration');
        });

        Schema::create('module_fields', function (Blueprint $table) {
            $table->primary(['type_id', 'module_id'])->unique();
            $table->foreignId('module_id')->constrained('modules');
            $table->string('title');
            $table->text('content');
            $table->foreignId("type_id")->constrained("module_field_types")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
        });

      

        Schema::create('field_parameters', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->string('name');
            $table->boolean("is_behaviour");
            $table->boolean("is_validator");
            $table->boolean("is_nativ");
        });

        DB::statement("COMMENT ON TABLE field_parameters IS 'list of nativ parameters : 
            - validators : 
                -- max lenght
                -- min lenght
                -- date
                -- datetime
                -- integer
                -- number
                -- boolean
                -- max value
                -- min value
                - behaviours : 
                -- default title
                -- default content
                -- order in program
                -- order in extraction
                -- logo in program'"
            );

        Schema::create("module_field_type_parameters", function (Blueprint $table) {
            $table->primary(['field_type_id', 'parameter_id']);
            $table->foreignId("field_type_id")->constrained('module_field_types')->unique()
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('parameter_id')->constrained('field_parameters')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->string('parameter_value')->nullable(true);
        });

        Schema::create("product_fields", function (Blueprint $table) {
            $table->primary(['type_id', 'product_id'])->unique();
            $table->foreignId("product_id")->constrained(table: "products")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->string("title");
            $table->text("content");
            $table->foreignId("type_id")->constrained("product_field_types")
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
        });    
         
        Schema::create("product_field_type_parameters", function (Blueprint $table) {
            $table->foreignId('field_type_id')->constrained('product_field_types')->primary()
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('parameter_id')->constrained('field_parameters')->primary()
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->string('parameter_value')->nullable(true);
        });

        Schema::create('programs', function (Blueprint $table) {
            $table->id("id")->unique()->primary();
            $table->string("title");
            $table->foreignId('owner_id')->constrained('users')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->enum('status', ProgramStatus::map());
            $table->enum('public', PublicType::map());
            $table->foreignId('domain_id')->nullable(true)->constrained('domains')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            // $table->foreignId('sub_domain_id')->nullable(true)->constrained('sub_domains')
            // ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('offer_id')->constrained('commercial_offers')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->enum('clientwise_status', ClientProgramStatus::map());
            $table->date('send_date')->nullable(true);
            $table->date('signed_date')->nullable(true);
            $table->date('declined_date')->nullable(true);
            $table->string('internal_code')->unique();
            $table->boolean('is_accreditation');
            $table->boolean('is_custom');
            $table->timestamp('created_at');
            $table->foreignId('created_by')->nullable(true)->constrained('users');
            $table->timestamp('updated_at')->nullable(true);
            $table->foreignId('updated_by')->nullable(true)->constrained('users');
            $table->timestamp('archived_at')->nullable(true);
            $table->foreignId('archived_by')->nullable(true)->constrained('users');
        });

       

        Schema::create('program_chapters', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->foreignId('program_id')->index()->constrained('programs')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->integer('order')->index();
            $table->enum('type', ProgramChapterType::map());
            $table->string('title');
            $table->foreignId('product_id')->nullable(true)->constrained('products')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->boolean('is_visible');
            $table->foreignId('section_id')->constrained('program_sections')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->json('json')->nullable(true);
        });

        Schema::create('product_commercial_chapters', function (Blueprint $table) {
            $table->id()->primary();
            $table->foreignId("product_id")->constrained('products')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId("chapter_id")->constrained('commercial_chapters')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->json('json')->nullable(true);
        });

        
        Schema::create('product_funders', function (Blueprint $table) {
            $table->primary(['product_id', 'funder_id']);
            $table->foreignId('product_id')->constrained('products')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->foreignId('funder_id')->constrained('funders')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
        });
            
       

        Schema::create('histories', function (Blueprint $table) {
            $table->id('id')->unique()->primary();
            $table->enum('object_type', HistoryTrackedObjectType::map());
            // A quoi sert object_type ?
            $table->foreignId('object_id');
            $table->foreignId('user_id')->constrained('users')
            ->onUpdate('NO ACTION')->onDelete('NO ACTION');
            $table->timestamp('date');
        });
    }

    public function down()
    {
        Schema::dropIfExists('histories');
        Schema::dropIfExists('product_funders');
        Schema::dropIfExists('product_commercial_chapters');
        Schema::dropIfExists('program_chapters');
        Schema::dropIfExists('programs');
        Schema::dropIfExists('product_field_type_parameters');
        Schema::dropIfExists('product_fields');
        Schema::dropIfExists('module_field_type_parameters');
        Schema::dropIfExists('field_parameters');
        Schema::dropIfExists('module_fields');
        Schema::dropIfExists('extra_product_modules');
        Schema::dropIfExists('product_sites');
        Schema::dropIfExists('product_modules');
        Schema::dropIfExists('product_elements');
        Schema::dropIfExists('certification_blocks');
        Schema::dropIfExists('certifications');
        Schema::dropIfExists('block_skills');
        Schema::dropIfExists('blocks');
        Schema::dropIfExists('skills');
        Schema::dropIfExists('modules');
        Schema::dropIfExists('sub_domains');
        Schema::dropIfExists('products');
        Schema::dropIfExists('global_right_levels');
        Schema::dropIfExists('global_rights');
        Schema::dropIfExists('program_sections');
        Schema::dropIfExists('commercial_offers');
        Schema::dropIfExists('commercial_chapters');
        Schema::dropIfExists('module_field_types');
        Schema::dropIfExists('product_field_types');
        Schema::dropIfExists('sites');
        Schema::dropIfExists('certifiers');
        Schema::dropIfExists('funders');
        Schema::dropIfExists('domains');
        Schema::dropIfExists('Quote');
        Schema::dropIfExists('user_rights');
    }
    
};
