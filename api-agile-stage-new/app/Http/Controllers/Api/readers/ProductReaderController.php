<?php

namespace App\Http\Controllers\Api\readers;

use App\Filters\FiltersFunders;
use App\Filters\ProductFiltersSite;
use App\Filters\ProductFiltersType;
use App\Filters\ProductFilterDuration;
use App\Filters\ProductFilterPublicType;
use App\Filters\ProductFiltersDomain;
use App\Http\Controllers\Controller;
use App\Http\Controllers\HelperController;
use App\Http\Resources\ProductCollection;
use App\Http\Resources\ProductExportCollection;
use App\Http\Resources\ProductRessource;
use App\Http\Resources\ProductWithCommercialsCollection;
use App\Models\FieldType;
use App\Models\Product;
use App\Sorts\ProductDurationSort;
use App\Sorts\FormationElementTypeSort;
use App\Sorts\ProductDomainSort;
use App\Sorts\ProductFundersSort;
use App\Sorts\ProductProductStatusSort;
use App\Sorts\ProductStatusSort;
use DB;
use Illuminate\Contracts\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\QueryBuilder;
use Symfony\Component\HttpFoundation\JsonResponse;



class ProductReaderController extends Controller
{
    /**
     * @OA\Get(
     *     path="/products/view/form/builder",
     *     description="Récupération des champs de la fiche produit",
     *     summary="Récupération des champs de la fiche produit",
     *     tags={"Products"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Liste des champs de la fiche produit",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/ProductField")}))
     *     )
     * )
     */
    // Function to get the products fields
    // If you need to add a field, you can apply the order here
    // Be careful, in the frontend, elements are linked to other inputs hardcoded in front
    // So if you change the order, be careful to apply modification in the frontend
    public function getProductForm()
    {
        $fields = FieldType::whereIn("id", [DB::raw("SELECT id FROM field_types WHERE field_types.name LIKE '%product%'")])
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
                END
            ")
            ->where('field_types.is_active', '=', true)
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
                // Fill by default the content with the default content to make the creation of product easier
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
    /**
     * @OA\Get(
     *     path="/products/view/form/builder/custom",
     *     description="Récupération des champs de la fiche produit customisable",
     *     summary="Récupération des champs de la fiche produit customisable",
     *     tags={"Products"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Liste des champs de la fiche produit customisable",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/ProductField")}))
     *     )
     * )
     */
    // Function to get the configurable products fields
    // If you need to add a field, you can apply the order here
    // Be careful, in the frontend, elements are linked to other inputs hardcoded in front
    // So if you change the order, be careful to apply modification in the frontend
    public function getConfigurableProductForm()
    {
        $fields = FieldType::whereIn("id", [DB::raw("SELECT field_type_id FROM product_fields")])
            ->orderByRaw("
                CASE field_types.name
                WHEN 'product_custom_1' THEN 3
                WHEN 'product_custom_2' THEN 4
                WHEN 'product_custom_3' THEN 5
                WHEN 'product_custom_4' THEN 6
                WHEN 'product_custom_5' THEN 7
                WHEN 'product_custom_6' THEN 8
                WHEN 'product_custom_7' THEN 9
                WHEN 'product_custom_8' THEN 10
                WHEN 'product_custom_9' THEN 11
                WHEN 'product_custom_10' THEN 12
                END
            ")
            ->where('field_types.is_configurable', '=', true)
            ->where('field_types.is_active', '=', true)
            ->get();

        // Foreach field set the title and defaut content properly
        foreach ($fields as $field) {
            $field->setAttribute('title', $field->displayed_title);
            $field->setAttribute('default_content', $field->default_content);

            // Add the content 
            if ($field->input_type == "number") {
                $field->setAttribute('content', 0);
            } else if ($field->input_type == "textarea" && $field->default_content !== null) {
                // Fill by default the content with the default content to make the creation of product easier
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
    /**
     * @OA\POST(
     *     path="/products/view/multiple",
     *     summary="Récupération de plusieurs produits par ids",
     *     tags={"Products"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"ids"},
     *             @OA\Property(
     *                 property="ids",
     *                 type="array",
     *                 @OA\Items(type="integer", example=1)
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Tous les produits récupérés par ids",
     *         @OA\JsonContent(
     *             type="array",
     *             @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Product") })
     *         )
     *     )
     * )
     */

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

        // Create a PostgreSQL-compatible CASE statement for ordering
        $orderCaseQuery = "CASE products.id ";
        foreach ($requestData['ids'] as $index => $id) {
            $orderCaseQuery .= "WHEN $id THEN $index ";
        }
        $orderCaseQuery .= "END";

        $products = Product::withLinkedData()
            ->groupBy(['products.id', 'certifications.external_code', 'formation_elements.type'])
            ->whereIn('products.id', $requestData['ids'])
            ->orderByRaw($orderCaseQuery)
            ->get([
                "products.*",
                DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration, 0)::float)  as hours_duration"),
                "certifications.external_code as external_code",
                "formation_elements.type as type"
            ]);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new ProductCollection($products, true),
            ]
        );
    }

    /**
     * @OA\POST(
     *     path="/products/view/multiple/commercials",
     *     summary="Récupération de plusieurs produits par ids avec les fiches commerciales liés",
     *     tags={"Products"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"ids"},
     *             @OA\Property(
     *                 property="ids",
     *                 type="array",
     *                 @OA\Items(type="integer", example=1)
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Tout les produits et les fiches commerciales liées récupérés par ids",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Product")}))
     *     )
     * )
     */
    public function getMultipleWithCommercials(Request $request): JsonResponse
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

        // Create a PostgreSQL-compatible CASE statement for ordering
        $orderCaseQuery = "CASE products.id ";
        foreach ($requestData['ids'] as $index => $id) {
            $orderCaseQuery .= "WHEN $id THEN $index ";
        }
        $orderCaseQuery .= "END";

        // Fetch products with linked data and group by necessary fields
        $products = Product::withLinkedData()
            ->groupBy(['products.id', 'certifications.external_code', 'formation_elements.type'])
            ->orderByRaw($orderCaseQuery)
            ->findMany($requestData['ids'], [
                "products.*",
                DB::raw("SUM(COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration, 0)::float)  as hours_duration"),
                "certifications.external_code as external_code",
                "formation_elements.type as type"
            ]);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new ProductWithCommercialsCollection($products, true),
            ]
        );
    }
    /**
     * @OA\Get(
     *     path="/products/view/all/{page}/search/{searchable}",
     *     summary="Recherche parmi tout les produits",
     *     tags={"Products"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Résultat de la recherche",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Product")}))
     *     )
     * )
     */
    public function getSearch(Request $request, string $searchable, int $page): JsonResponse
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
        $columns = ['products.title', 'products.short_title', 'products.internal_code'];
        $query = Product::withLinkedData()->groupBy(['products.id', 'certifications.external_code', 'formation_elements.type']);
        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });



        if (!$showAll) {
            $query->where('products.status', 'publie');
        }
        $products = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new ProductStatusSort()))
            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                AllowedSort::custom("type", new FormationElementTypeSort()),
                AllowedSort::custom("funders", new ProductFundersSort()),
                AllowedSort::custom("status", new ProductStatusSort()),
                AllowedSort::custom("duration", new ProductDurationSort()),
            )
            ->allowedFilters([
                AllowedFilter::custom("public_type", new ProductFilterPublicType()),
                'status',
                AllowedFilter::custom('domain_id', new ProductFiltersDomain()),
                AllowedFilter::callback(
                    'is_custom',
                    fn(Builder $query, $value) => $query->where("formations.is_custom", $value)
                ),
                AllowedFilter::custom('sites', new ProductFiltersSite()),
                AllowedFilter::custom('funders', new FiltersFunders()),
                AllowedFilter::custom('type', new ProductFiltersType()),
                AllowedFilter::custom('duration', new ProductFilterDuration()),
                // Custom callback, if request went true, send all element with accreditation_month_duration > 0
                AllowedFilter::callback(
                    'accreditation_month_duration',
                    fn(Builder $query, $value) => $query->where("accreditation_month_duration", $value == true ? ">" : "=",  0)
                )
            ])
            ->orderBy('products.updated_at', 'desc')
            ->paginate(40, ["products.*",  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0)* 1.75, modules.hours_duration, 0)::float)  as hours_duration"), "certifications.external_code as external_code", "formation_elements.type as type"], 'page', $page);
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $products->lastPage(),
                'total_elements' => $products->total(),
                'content' => new ProductCollection($products, false),
            ]
        );
    }
    /**
     * @OA\Get(
     *     path="/products/view/all/{page}",
     *     summary="Voir tout les produits",
     *     tags={"Products"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Tout les produits",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Product")}))
     *     )
     * )
     */
    public function getAll(Request $request, int $page): JsonResponse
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

        // Left join on product.elements to get child element
        $query = Product::withLinkedData()->groupBy(['products.id', 'certifications.external_code', 'formation_elements.type']);

        // Determine if user can see all the products
        if (!$showAll) {
            $query->where('products.status', 'publie');
        }
        // Apply filters with spatie-query-builder
        $products = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new ProductStatusSort()))
            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                AllowedSort::custom("type", new FormationElementTypeSort()),
                AllowedSort::custom("funders", new ProductFundersSort()),
                AllowedSort::custom("status", new ProductStatusSort()),
                AllowedSort::custom("duration", new ProductDurationSort()),
            )
            ->allowedFilters([
                AllowedFilter::custom("public_type", new ProductFilterPublicType()),
                'status',
                AllowedFilter::custom('domain_id', new ProductFiltersDomain()),
                AllowedFilter::callback(
                    'is_custom',
                    fn(Builder $query, $value) => $query->where("formations.is_custom", $value)
                ),
                AllowedFilter::custom('sites', new ProductFiltersSite()),
                AllowedFilter::custom('funders', new FiltersFunders()),
                AllowedFilter::custom('type', new ProductFiltersType()),
                AllowedFilter::custom('duration', new ProductFilterDuration()),
                // Custom callback, if request went true, send all element with accreditation_month_duration > 0
                AllowedFilter::callback(
                    'accreditation_month_duration',
                    fn(Builder $query, $value) => $query->where("accreditation_month_duration", $value == true ? ">" : "=",  0)
                )
            ])
            ->orderBy('products.updated_at', 'desc')
            ->paginate(40, ["products.*",  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0)* 1.75, modules.hours_duration, 0)::float)  as hours_duration"), "certifications.external_code as external_code", "formation_elements.type as type"], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $products->lastPage(),
                'total_elements' => $products->total(),
                'content' => new ProductCollection($products, false),
            ]
        );
    }
    /**
     * @OA\Get(
     *     path="/products/view/{id}",
     *     summary="Voir un produit",
     *     tags={"Products"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Le produit spécifié",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Product")}))
     *     )
     * )
     */
    public function get(Product $product): JsonResponse
    {
        $query = Product::withLinkedData()
            ->with(['partners' => function($query) {
                $query->select('partners.id', 'partners.name');
            }])
            ->where('products.id', $product->id);

        $product = $query->groupBy(['products.id', 'certification_types.name', 'formation_elements.type'])
            ->first(['products.*', 'certification_types.name as certification_type', 'formation_elements.type as type',  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0)* 1.75, modules.hours_duration, 0)::float)  as hours_duration")]);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new ProductRessource($product, true),
            ]
        );
    }
    /**
     * @OA\Get(
     *     path="/products/view/valide/{page}",
     *     summary="Voir tout les produits publiés",
     *     tags={"Products"},
     *         description="Tout les produits publiés, (exemple non représentatif, recherche possible sur les valides avec le même format plus '/search/{searchable}')",
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Tout les produits publiés, (exemple non représentatif, recherche possible sur les valides avec le même format '/search/{searchable}')",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Product")}))
     *     )
     * )
     */
    public function getValide(int $page): JsonResponse
    {
        $query = Product::withLinkedData();

        $products = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::callback("status", fn(Builder $query, $value) => $query->where("products.status", "publie")))
            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                AllowedSort::custom("type", new FormationElementTypeSort()),
                AllowedSort::custom("duration", new ProductDurationSort()),
            )
            ->allowedFilters([
                'status',
                AllowedFilter::custom('public_type', new ProductFilterPublicType()),
                AllowedFilter::custom('sites', new ProductFiltersSite()),
                AllowedFilter::custom('type', new ProductFiltersType()),
                AllowedFilter::custom('duration', new ProductFilterDuration()),
            ])
            ->where('products.status', 'publie')
            ->orderBy('products.updated_at', 'desc')
            ->groupBy(['products.id', 'certification_types.name', 'formation_elements.type'])
            ->paginate(40, ['products.*', 'certification_types.name as certification_type', 'formation_elements.type as type',  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0)* 1.75, modules.hours_duration, 0)::float)  as hours_duration")], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $products->lastPage(),
                'total_elements' => $products->total(),
                'content' => new ProductCollection($products, false),
            ]
        );
    }


    public function getValideSearch(string $searchable, int $page): JsonResponse
    {
        $columns = ['products.title', 'products.short_title',  'products.internal_code'];

        $query = Product::withLinkedData();
        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });

        $products = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::callback("status", fn(Builder $query, $value) => $query->where("products.status", "publie")))
            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                AllowedSort::custom("type", new FormationElementTypeSort()),
                AllowedSort::custom("duration", new ProductDurationSort()),
            )
            ->allowedFilters([
                'status',
                AllowedFilter::custom("public_type", new ProductFilterPublicType()),
                AllowedFilter::custom('sites', new ProductFiltersSite()),
                AllowedFilter::custom('type', new ProductFiltersType()),
                AllowedFilter::custom('duration', new ProductFilterDuration()),
            ])
            ->where('products.status', 'publie')
            ->orderBy('products.updated_at', 'desc')
            ->groupBy(['products.id', 'certification_types.name', 'formation_elements.type'])
            ->paginate(40, ['products.*', 'certification_types.name as certification_type', 'formation_elements.type as type',  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0)* 1.75, modules.hours_duration, 0)::float)  as hours_duration")], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $products->lastPage(),
                'total_elements' => $products->total(),
                'content' => new ProductCollection($products, false),
            ]
        );
    }
}
