<?php

namespace App\Http\Controllers\Api\readers;

use App\Filters\FormationFilterDuration;
use App\Filters\FormationFilterPublicType;
use App\Filters\FormationFiltersSite;
use App\Filters\FormationFiltersType;
use App\Http\Controllers\Controller;
use App\Http\Controllers\HelperController;
use App\Http\Resources\FormationCollection;
use App\Http\Resources\FormationRessource;
use App\Models\FieldType;
use App\Models\Formation;
use App\Models\FormationField;
use App\Sorts\FormationElementTypeSort;
use App\Sorts\FormationStatusSort;
use App\Sorts\ProductDurationSort;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\QueryBuilder;
use Symfony\Component\HttpFoundation\JsonResponse;
use League\HTMLToMarkdown\HtmlConverter;


class FormationReaderController extends Controller
{
    /**
     * @OA\Get(
     *     path="/formation/view/{id}",
     *     summary="Voir une formation",
     *     tags={"Formations"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="La formation spécifié",
     *         @OA\JsonContent(ref="#/components/schemas/Formation")
     *     )
     * )
     */
    public function get(Formation $formation)
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new FormationRessource($formation, true),
            ]
        );
    }

    // Function to get the formation fields
    // If you need to add a field, you can apply the order here
    // Be careful, in the frontend, elements are linked to other inputs hardcoded in front
    // So if you change the order, be careful to apply modification in the frontend

    /**
     * @OA\Get(
     *     path="/formations/view/form/builder",
     *     summary="Voir les formations Form",
     *     tags={"Formations"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Formation")
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Formation créé",
     *         @OA\JsonContent(ref="#/components/schemas/Formation")
     *     )
     * )
     */
    public function getFormationForm()
    {
        $fields = FieldType::whereIn("id", [DB::raw("SELECT field_type_id FROM formation_fields")])->orderByRaw("
        CASE field_types.name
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
    ")
            ->get();

        // Invoke an helper controller to transform type into titles
        $helperController = new HelperController();

        // Foreach field set the title and defaut content properly
        foreach ($fields as $field) {
            $field->setAttribute('title', $helperController->transformTypeIntoLabel($field->name));
            $field->setAttribute('default_content', $field->default_content);

            // Add the content 
            if ($field->input_type == "number") {
                $field->setAttribute('content', 0);
            } else if ($field->input_type == "textarea" && $field->default_content !== null) {
                // Fill by default the content with the default content to make the creation of formation easier
                $field->setAttribute('content', $field->default_content);
            } else {
                $field->setAttribute('content', "");
            }
        }
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => $fields,
            ]
        );
    }

    public function getMultiple(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'ids' => 'required|array',
        ]);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        }
        $requestData = $validator->validate();

        $formations = Formation::findMany($requestData['ids']);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new FormationCollection($formations, true),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/formations/view/all/{page}",
     *     summary="Voir toutes les formations",
     *     tags={"Formations"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Toutes les formation",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Formation")}))
     *     )
     * )
     */
    public function getAll(Request $request, int $page)
    {

        // Check if user can see all the formations
        $user = $request->user();
        $userRights = $user->rights;
        $showAll = false;

        foreach ($userRights as  $right) {
            if ($right['right'] == "CONTENT" && $right["right_level"] == "EDIT") {
                $showAll = true;
            };
        }

        $query = Formation::withLinkedData()
            ->groupBy(['formations.id', 'certifications.external_code', 'formation_elements.type', "domains.name",  "formations.created_at"]);

        // Determine if user can see all the formations
        if (!$showAll) {
            $query->where('formations.status', 'valide');
        }

        // Apply filters with spatie-query-builder
        $formations = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new FormationStatusSort()))
            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                'domain_id',
                AllowedSort::custom("type", new FormationElementTypeSort()),
                AllowedSort::custom("status", new FormationStatusSort()),
                AllowedSort::custom("duration", new ProductDurationSort()),
            )
            ->allowedFilters([
                'status',
                AllowedFilter::custom("public_type", new FormationFilterPublicType()),
                AllowedFilter::exact('domain_id'),
                AllowedFilter::exact('is_custom'),
                AllowedFilter::custom('sites', new FormationFiltersSite()),
                AllowedFilter::custom('type', new FormationFiltersType()),
                AllowedFilter::custom('duration', new FormationFilterDuration()),
                // Custom callback, if request went true, send all element with accreditation_month_duration > 0
                AllowedFilter::callback(
                    'accreditation_month_duration',
                    fn(Builder $query, $value) => $query->where("accreditation_month_duration", $value == true ? ">" : "=",  0)
                )
            ])
            ->groupBy("formations.id")
            ->orderBy('formations.updated_at', 'desc')
            ->paginate(40, [
                "formations.*",
                "formations.created_at as last_modif",
                DB::raw('STRING_AGG( public_types.name, \', \') as public_type'),
                "formation_elements.type as type",
                DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0)* 1.75, modules.hours_duration, 0)::float)  as hours_duration"),
                "certifications.external_code as external_code",
                "domains.name as domain"
            ], 'page', $page);
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $formations->lastPage(),
                'total_elements' => $formations->total(),

                'content' => new FormationCollection($formations, false),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/formations/view/all/search/{searchable}/{page}",
     *     summary="Recherche parmi les formations",
     *     tags={"Formations"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Résultat de la recherche",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Formation")}))
     *     )
     * )
     */
    public function getSearch(Request $request, string $searchable, int $page)
    {

        // Check if user can see all the products
        $user = $request->user();
        $userRights = $user->rights;
        $showAll = false;
        foreach ($userRights as  $right) {
            if ($right['right'] == "PRODUCT" && $right["right_level"] == "EDIT") {
                $showAll = true;
            };
        }

        $columns = ['formations.title', 'formations.short_title', 'formations.level_description', 'formations.internal_code'];

        $query = Formation::withLinkedData()
            ->groupBy(['formations.id', 'certifications.external_code', 'formation_elements.type', "domains.name",  "formations.created_at"]);

        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });

        // Determine if user can see all the products
        if (!$showAll) {
            $query->where('formations.status', 'publie');
        }

        // Apply filters with spatie-query-builder
        $formations = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new FormationStatusSort()))
            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                'domain_id',
                AllowedSort::custom("type", new FormationElementTypeSort()),
                AllowedSort::custom("status", new FormationStatusSort()),
                AllowedSort::custom("duration", new ProductDurationSort()),
            )
            ->allowedFilters([
                'status',
                AllowedFilter::custom("public_type", new FormationFilterPublicType()),
                AllowedFilter::exact('domain_id'),
                AllowedFilter::exact('is_custom'),
                AllowedFilter::custom('sites', new FormationFiltersSite()),
                AllowedFilter::custom('type', new FormationFiltersType()),
                AllowedFilter::custom('duration', new FormationFilterDuration()),
                // Custom callback, if request went true, send all element with accreditation_month_duration > 0
                AllowedFilter::callback(
                    'accreditation_month_duration',
                    fn(Builder $query, $value) => $query->where("accreditation_month_duration", $value == true ? ">" : "=",  0)
                )
            ])
            ->orderBy('formations.updated_at', 'desc')
            ->paginate(40, [
                "formations.*",
                "formations.created_at as last_modif",
                DB::raw('STRING_AGG( public_types.name, \', \') as public_type'),
                "formation_elements.type as type",
                DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0)* 1.75, modules.hours_duration, 0)::float)  as hours_duration"),
                "certifications.external_code as external_code",
                "domains.name as domain"
            ], 'page', $page);
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $formations->lastPage(),
                'total_elements' => $formations->total(),

                'content' => new FormationCollection($formations, false),
            ]
        );
    }


    /**
     * @OA\Get(
     *     path="/formation/view/valide/{page}",
     *     summary="Toutes les formations valide",
     *     tags={"Formations"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Toutes les formations valides (exemple non représentatif, recherche possible sur les valides avec le même format '/search/{searchable}')",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Formation")}))
     *     )
     * )
     */
    public function getValide(Request $request, int $page)
    {

        // Check if user can see all the products
        $user = $request->user();
        $userRights = $user->rights;
        $showAll = false;
        foreach ($userRights as  $right) {
            if ($right['right'] == "PRODUCT" && $right["right_level"] == "EDIT") {
                $showAll = true;
            };
        }

        $query = Formation::withLinkedData()
            ->groupBy(['formations.id', 'certifications.external_code', 'formation_elements.type', "domains.name",  "formations.created_at"]);


        // Determine if user can see all the products
        if (!$showAll) {
            $query->where('formations.status', 'valide');
        }

        // Apply filters with spatie-query-builder
        $formations = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new FormationStatusSort()))
            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                'domain_id',
                AllowedSort::custom("type", new FormationElementTypeSort()),
                AllowedSort::custom("status", new FormationStatusSort()),
                AllowedSort::custom("duration", new ProductDurationSort()),
            )
            ->allowedFilters([
                'status',
                AllowedFilter::custom("public_type", new FormationFilterPublicType()),
                AllowedFilter::exact('domain_id'),
                AllowedFilter::exact('is_custom'),
                AllowedFilter::custom('sites', new FormationFiltersSite()),
                AllowedFilter::custom('type', new FormationFiltersType()),
                AllowedFilter::custom('duration', new FormationFilterDuration()),
                // Custom callback, if request went true, send all element with accreditation_month_duration > 0
                AllowedFilter::callback(
                    'accreditation_month_duration',
                    fn(Builder $query, $value) => $query->where("accreditation_month_duration", $value == true ? ">" : "=",  0)
                )
            ])
            ->where('formations.status', 'valide')
            ->orderBy('formations.updated_at', 'desc')
            ->paginate(40, [
                "formations.*",
                "formations.created_at as last_modif",
                DB::raw('STRING_AGG( public_types.name, \', \') as public_type'),
                "formation_elements.type as type",
                DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0)* 1.75, modules.hours_duration, 0)::float)  as hours_duration"),
                "certifications.external_code as external_code",
                "domains.name as domain"
            ], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $formations->lastPage(),
                'total_elements' => $formations->total(),

                'content' => new FormationCollection($formations, false),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/formations/view/valide/search/{searchable}/{page}",
     *     summary="Recherche parmi les formations valide",
     *     tags={"Formations"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Formation")
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Formations recherchées",
     *         @OA\JsonContent(ref="#/components/schemas/Formation")
     *     )
     * )
     */
    public function getValideSearch(Request $request, string $searchable, int $page)
    {

        // Check if user can see all the products
        $user = $request->user();
        $userRights = $user->rights;
        $showAll = false;
        foreach ($userRights as  $right) {
            if ($right['right'] == "PRODUCT" && $right["right_level"] == "EDIT") {
                $showAll = true;
            };
        }

        $columns = ['formations.title', 'formations.short_title', 'formations.level_description', 'formations.internal_code'];

        $query = Formation::withLinkedData()
            ->groupBy(['formations.id', 'certifications.external_code', 'formation_elements.type', "domains.name",  "formations.created_at"]);

        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);

            }
        });

        // Determine if user can see all the products
        if (!$showAll) {
            $query->where('formations.status', 'valide');
        }

        // Apply filters with spatie-query-builder
        $formations = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new FormationStatusSort()))
            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                'domain_id',
                AllowedSort::custom("type", new FormationElementTypeSort()),
                AllowedSort::custom("status", new FormationStatusSort()),
                AllowedSort::custom("duration", new ProductDurationSort()),
            )
            ->allowedFilters([
                'status',
                AllowedFilter::custom("public_type", new FormationFilterPublicType()),
                AllowedFilter::exact('domain_id'),
                AllowedFilter::exact('is_custom'),
                AllowedFilter::custom('sites', new FormationFiltersSite()),
                AllowedFilter::custom('type', new FormationFiltersType()),
                AllowedFilter::custom('duration', new FormationFilterDuration()),
                // Custom callback, if request went true, send all element with accreditation_month_duration > 0
                AllowedFilter::callback(
                    'accreditation_month_duration',
                    fn(Builder $query, $value) => $query->where("accreditation_month_duration", $value == true ? ">" : "=",  0)
                )
            ])
            ->where('formations.status', 'valide')
            ->orderBy('formations.updated_at', 'desc')
            ->paginate(40, [
                "formations.*",
                "formations.created_at as last_modif",
                DB::raw('STRING_AGG( public_types.name, \', \') as public_type'),
                "formation_elements.type as type",
                DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0)* 1.75, modules.hours_duration, 0)::float)  as hours_duration"),
                "certifications.external_code as external_code",
                "domains.name as domain"
            ], 'page', $page);
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $formations->lastPage(),
                'total_elements' => $formations->total(),

                'content' => new FormationCollection($formations, false),
            ]
        );
    }
}
