<?php

namespace App\Http\Controllers\Api\readers;

use App\Filters\ProductFilterPublicType;
use App\Filters\ProductFiltersDomain;
use App\Filters\ProductFiltersType;
use App\Http\Controllers\Controller;
use App\Http\Resources\ProductExportCollection;
use App\Models\Export;
use App\Models\Product;
use App\Sorts\FormationElementTypeSort;
use App\Sorts\ProductStatusSort;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\QueryBuilder;
use Symfony\Component\HttpFoundation\JsonResponse;

class ExportReaderController extends Controller
{

    /**
     * @OA\POST(
     *     path="/products/view/export",
     *     summary="Récupération des produits publiés avec leur exports",
     *     tags={"Products with exports"},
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
     *         description="Tous les produits publiés avec leur exports",
     *         @OA\JsonContent(
     *             type="array",
     *             @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Product") })
     *         )
     *     )
     * )
     */

    public function getExport(Request $request, int $page): JsonResponse
    {
        // Get the sorting key
        $sorting = $request->input('sort');
        $sortingColumn = ltrim($sorting, '-'); // Remove '-' for sorting

        // Find if the sort is an export
        $findIfItsAnExport = Export::where('name', '=', $sortingColumn)->first();


        // Use the link data to get all the elements we need to use
        $query = Product::withLinkedData()->groupBy(['products.id', 'certifications.external_code', 'formation_elements.type']);

        // If element is an export apply a custom sort
        if ($findIfItsAnExport) {
            // Remove the actual key
            $request->query->remove('sort');

            // Calculate the direction to determine an array of values
            $direction = str_contains($sorting, '-') ? ['1', '2'] : ['2', '1'];

            // Join the linked tables and use the array to order by proper direction
            $query->leftJoin("product_exports", "products.id", "=", "product_exports.product_id")
                ->leftJoin("exports", "product_exports.export_id", "=", "exports.id")
                ->orderBy(
                    DB::raw("MAX(CASE WHEN exports.name = '{$sortingColumn}' THEN '{$direction[0]}' ELSE '{$direction[1]}' END)")
                );
        }

        // User can see all the published products
        $query->where('products.status', 'publie');

        // Apply filters with spatie-query-builder
        $products = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new ProductStatusSort()))
            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                AllowedSort::custom("type", new FormationElementTypeSort()),
                AllowedSort::custom("status", new ProductStatusSort()),
            )
            ->allowedFilters([
                AllowedFilter::custom("public_type", new ProductFilterPublicType()),
                'status',
                AllowedFilter::custom('domain_id', new ProductFiltersDomain()),
                AllowedFilter::custom('type', new ProductFiltersType()),

            ])
            ->orderBy('products.updated_at', 'desc')
            ->paginate(40, ["products.*", "formation_elements.type as type"], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $products->lastPage(),
                'total_elements' => $products->total(),
                'content' => new ProductExportCollection($products, false),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/exports/view/all/{page}/search/{searchable}",
     *     summary="Recherche parmi tout les produits",
     *     tags={"Products with exports"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Résultat de la recherche",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Product")}))
     *     )
     * )
     */

    public function getSearchExport(Request $request, string $searchable, int $page): JsonResponse
    {
        // Get the sorting key
        $sorting = $request->input('sort');
        $sortingColumn = ltrim($sorting, '-'); // Remove '-' for sorting

        // Find if the sort is an export
        $findIfItsAnExport = Export::where('name', '=', $sortingColumn)->first();

        $columns = ['products.title', 'products.short_title', 'products.internal_code'];

        // Use the link data to get all the elements we need to use
        $query = Product::withLinkedData()->groupBy(['products.id', 'certifications.external_code', 'formation_elements.type']);

        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                // $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });

        // If element is an export apply a custom sort
        if ($findIfItsAnExport) {
            // Remove the actual key
            $request->query->remove('sort');

            // Calculate the direction to determine an array of values
            $direction = str_contains($sorting, '-') ? ['1', '2'] : ['2', '1'];

            // Join the linked tables and use the array to order by proper direction
            $query->leftJoin("product_exports", "products.id", "=", "product_exports.product_id")
                ->leftJoin("exports", "product_exports.export_id", "=", "exports.id")
                ->orderBy(
                    DB::raw("MAX(CASE WHEN exports.name = '{$sortingColumn}' THEN '{$direction[0]}' ELSE '{$direction[1]}' END)")
                );
        }



        // Determine if user can see all the products
        $query->where('products.status', 'publie');

        // Apply filters with spatie-query-builder
        $products = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new ProductStatusSort()))
            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                AllowedSort::custom("type", new FormationElementTypeSort()),
                AllowedSort::custom("status", new ProductStatusSort()),
            )
            ->allowedFilters([
                AllowedFilter::custom("public_type", new ProductFilterPublicType()),
                'status',
                AllowedFilter::custom('domain_id', new ProductFiltersDomain()),
                AllowedFilter::custom('type', new ProductFiltersType()),

            ])
            ->orderBy('products.updated_at', 'desc')
            ->paginate(40, ["products.*", "formation_elements.type as type"], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $products->lastPage(),
                'total_elements' => $products->total(),
                'content' => new ProductExportCollection($products, false),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/config/exports",
     *     summary="Liste des exports",
     *     tags={"Products with exports"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des exports",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *              @OA\Items(
     *                     @OA\Property(property="name", type="string", example="YPareo")
     * )
     *             )
     *         )
     *     )
     * )
     */

    public function getExportNames()
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => Export::all()->pluck('name'),
            ]
        );
    }
}
