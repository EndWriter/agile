<?php

namespace App\Models;

use App\Http\Controllers\Api\FormationController;
use App\Http\Controllers\Api\readers\FormationReaderController;
use App\Http\Controllers\HelperController;
use App\Http\Resources\ProductRessource;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;


/**
 * Class Product
 *
 * @OA\Schema(
 *    schema="Product",
 *    required={"title", "status", "type", "domain"},
 *    @OA\Property(property="id", type="integer", readOnly=true, example=902),
 *    @OA\Property(property="title", type="string", example="Process communication"),
 *    @OA\Property(property="status", type="string", example="en_cours", description="Status of the product"),
 *    @OA\Property(property="internal_code", type="string", example="E2NO00072X"),
 *    @OA\Property(property="external_code", type="string", example=null),
 *    @OA\Property(property="is_custom", type="boolean", example=false),
 *    @OA\Property(property="accreditation_month_duration", type="integer", example=null),
 *    @OA\Property(property="type", type="string", example="MODULE", description="Type of product (MODULE, SKILL, BLOCK, CERTIFICATION )"),
 *    @OA\Property(property="domain", type="string", example="Management"),
 *    @OA\Property(property="subdomain", type="string", example="Management, Gestion & Commerce"),
 *    @OA\Property(property="selling_price", type="number", format="float", example=null),
 *    @OA\Property(property="price_type", type="string", example=null),
 *    @OA\Property(property="admin_site", type="string", example="AFPI Charleville-Mézières (Ardennes)"),
 *    @OA\Property(property="public_type", type="string", example="FC"),
 *    @OA\Property(property="short_title", type="string", example=null),
 *    @OA\Property(property="duration", type="integer", example=28),
 *    @OA\Property(property="is_long_formation", type="boolean", example=false),
 *    @OA\Property(property="level", type="string", example=null),
 *    @OA\Property(property="level_description", type="string", example=null),
 *    @OA\Property(property="multisites_constraints", type="string", example=null),
 *    @OA\Property(property="last_modif", type="string", format="date-time", example="2024-12-09T14:32:37.000000Z"),
 *
 *    @OA\Property(
 *        property="fields",
 *        type="array",
 *        @OA\Items(
 *            type="object",
 *            @OA\Property(property="product_id", type="integer", example=902),
 *            @OA\Property(property="field_type_id", type="integer", example=31),
 *            @OA\Property(property="content", type="string", example=null, nullable=true),
 *            @OA\Property(property="id", type="integer", example=31),
 *            @OA\Property(property="name", type="string", example="product_margin"),
 *            @OA\Property(property="max_length", type="integer", example=null, nullable=true),
 *            @OA\Property(property="default_content", type="string", example=null, nullable=true),
 *            @OA\Property(property="input_type", type="string", example="number"),
 *            @OA\Property(property="title", type="string", example="Marge estimée")
 *        )
 *    ),
 *
 *    @OA\Property(
 *        property="teaching_modalities",
 *        type="array",
 *        @OA\Items(type="object")
 *    ),
 *
 *    @OA\Property(
 *        property="funders",
 *        type="array",
 *        @OA\Items(type="object")
 *    ),
 *
 *    @OA\Property(
 *        property="sites",
 *        type="array",
 *        @OA\Items(
 *            type="object",
 *            @OA\Property(property="id", type="integer", example=6),
 *            @OA\Property(property="name", type="string", example="Pôle Formation UIMM, Saint-Dizier (Haute-Marne)")
 *        )
 *    ),
 *
 *
 *
 *    @OA\Property(
 *        property="similar_products_relation",
 *        type="array",
 *        @OA\Items(type="object")
 *    ),
 *
 *    @OA\Property(
 *        property="commercial_chapters",
 *        type="array",
 *        @OA\Items(type="object")
 *    ),
 *
 *      @OA\Property(
 *            property="created_by",
 *            type="object",
 *            ref="#/components/schemas/User"
 *        ),
 *
 *    @OA\Property(
 *        property="link_object",
 *        type="object",
 *        ref="#/components/schemas/Formation"
 *    ),
 *
 *    @OA\Property(property="certif_type", type="string", example=null, nullable=true)
 * )
 *
 *
 * @OA\Schema(
 *    schema="Field",
 *    @OA\Property(property="id", type="integer", example=31),
 *    @OA\Property(property="name", type="string", example="product_margin"),
 *    @OA\Property(property="max_length", type="integer", example=null, nullable=true),
 *    @OA\Property(property="default_content", type="string", example=null, nullable=true),
 *    @OA\Property(property="input_type", type="string", example="number"),
 *    @OA\Property(property="title", type="string", example="Marge estimée")
 * )
 *
 * @OA\Schema(
 *    schema="ProductField",
 *    allOf={
 *        @OA\Schema(ref="#/components/schemas/Field"),
 *        @OA\Schema(
 *            @OA\Property(property="product_id", type="integer", example=902),
 *            @OA\Property(property="field_type_id", type="integer", example=31),
 *            @OA\Property(property="content", type="string", example=null, nullable=true)
 *        )
 *    }
 * )
 */
class Product extends Model
{

    use HasFactory;

    public function fields()
    {
        $fields = $this->hasMany(ProductField::class)->leftJoin("field_types", "product_fields.field_type_id", "=", "field_types.id")
            ->orderByRaw("
         CASE field_types.name
        WHEN 'product_contacts' THEN 3
        WHEN 'product_funders_description' THEN 4
        WHEN 'product_long_public' THEN 5
        WHEN 'product_public' THEN 6
        WHEN 'product_long_prerequisites' THEN 7
        WHEN 'product_prerequisites' THEN 8
        WHEN 'product_cost' THEN 9
        WHEN 'product_access' THEN 10
        WHEN 'formation_long_evaluation' THEN 11
        WHEN 'product_success_rate' THEN 12
        WHEN 'product_success_rate_description' THEN 13
        WHEN 'product_professionnal_integration_rate' THEN 14
        WHEN 'product_professionnal_integration_rate_description' THEN 15
        END");


        return $fields;
    }
    public function getFieldsWithTitles()
    {
        $fields = $this->fields()->get(); // Fetch the data

        $helperController = new HelperController();

        foreach ($fields as $field) {
            $field->setAttribute('title', $helperController->transformTypeIntoLabel($field->name));
            $field->setAttribute('content', $field->content);
        }

        return $fields;
    }

    public function formation()
    {
        return $this->belongsTo(Formation::class);
    }

    public function public_type()
    {
        return $this->belongsTo(PublicType::class);
    }

    public function funders()
    {
        return $this->belongsToMany(Funder::class, "product_funders");
    }

    public function commercial_chapters()
    {
        return $this->belongsToMany(CommercialChapter::class, 'product_commercial_chapters', 'product_id', 'chapter_id');
    }

    public function price()
    {
        return $this->hasOne(ProductPrice::class);
    }

    public function exports()
    {
        return $this->belongsToMany(Export::class, 'product_exports', 'product_id', 'export_id');
    }

    public function price_type()
    {
        return $this->hasOneThrough(PriceType::class, ProductPrice::class, "product_id",  "id", "id", "price_type_id");
    }

    public function getPriceTypeName()
    {
        $priceName = $this->price_type()->get()->pluck("name");
        if (count($priceName) > 0) {
            return $priceName[0];
        } else {
            return null;
        }
    }


    public function teaching_modalities()
    {

        return $this->belongsToMany(
            TeachingModalitie::class,
            "product_teaching_modalities",
            "product_id",
            "teaching_modality_id"
        );
    }

    public function getTeachingModalitiesName()
    {
        return $this->teaching_modalities()->get();
    }


    public function admin_site()
    {
        return $this->belongsTo(Site::class);
    }

    public function access_level()
    {
        return $this->belongsTo(AccessLevel::class);
    }

    public function getAdminSiteName()
    {
        $adminSiteName = $this->admin_site()->get()->pluck('name');
        if (count($adminSiteName) > 0) {
            return $adminSiteName[0];
        } else {
            return null;
        }
    }

    public function getAccessLevelName()
    {
        $adminSiteName = $this->admin_site()->get()->pluck('name');
        if (count($adminSiteName) > 0) {
            return $adminSiteName[0];
        } else {
            return null;
        }
    }

    // Find the type of the formation
    public function getFormationType()
    {
        return $this->formation->type;
    }

    // Find if it s a custom product
    public function getIsCustom()
    {
        return $this->formation->is_custom;
    }

    // Find if it s an accreditation product
    public function getAccreditationMonthDuration()
    {

        return $this->formation->accreditation_month_duration;
    }


    public function getFormation()
    {
        // Create a FormationController
        $formationController = new FormationReaderController();
        // Get the response as FormationRessource with the dedicated controller
        $response = $formationController->get($this->formation);
        // Find the formation in the response
        $transformFormation = json_decode($response->content(), true)['content'];
        return $transformFormation;
    }

    public function partners()
    {
        return $this->belongsToMany(Partner::class, 'product_partners')
                    ->withPivot('is_secondary');
    }

    // Function to handle all the left join of product table
    public function scopeWithLinkedData($query)
    {
        return $query
            ->leftJoin("formations", "products.formation_id", "=", "formations.id")
            ->leftJoin("formation_elements", "formations.id", "=", "formation_elements.formation_id")
            ->leftJoin('formation_public_types', 'formations.id', '=', 'formation_public_types.formation_id')
            ->leftJoin('public_types', 'formation_public_types.public_type_id', '=', 'public_types.id')
            ->leftJoin("certifications", "formation_elements.certification_id", "=", "certifications.id")
            ->leftJoin("certification_types", "certifications.certification_type_id", "=", "certification_types.id")
            ->leftJoin("certification_blocks", "formation_elements.certification_id", "=", "certification_blocks.certification_id")
            ->leftJoin("block_skills", function ($join) {
                $join->on("certification_blocks.block_id", "=", "block_skills.block_id")
                    ->orOn("formation_elements.block_id", "=", "block_skills.block_id");
            })
            ->leftJoin("skill_modules", function ($join) {
                $join->on("block_skills.skill_id", "=", "skill_modules.skill_id")
                    ->orOn("formation_elements.skill_id", "=", "skill_modules.skill_id");
            })
            ->leftJoin("modules", function ($join) {
                $join->on("skill_modules.module_id", "=", "modules.id")
                    ->orOn("formation_elements.module_id", "=", "modules.id");
            });
    }

    public function getReturnProduct()
    {
        $product = Product::withLinkedData()
            ->where('products.id', '=', $this->id)
            ->groupBy(['products.id', 'certification_types.name', 'formation_elements.type'])
            ->first(['products.*', 'certification_types.name as certification_type', 'formation_elements.type as type',  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0)* 1.75, modules.hours_duration, 0)::float)  as hours_duration")]);

        return $product;
    }
}
