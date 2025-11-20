<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Filters\CertificationTypeFilter;
use App\Filters\FiltersType;
use App\Filters\ProductFiltersType;
use App\Http\Resources\ProductCollection;
use App\Http\Resources\SimilarProductCollection;
use App\Models\Domain;
use App\Models\Product;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\Filters\Filter;
use Spatie\QueryBuilder\QueryBuilder;
use Validator;



class SimilarRelationController extends Controller
{
    public function get(Request $request)
    {
        $validator = Validator::make($request->all(), [
            "ids" => "required|array"
        ]);
        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 201,
                    'message' => 'Aucune formation similaire trouvée',
                    'content' => null,

                ]
            );
        }
        $requestData = $validator->validate();

        // Initlialize the array to store similar products relation IDs
        $similarProductsRelationIds = [];

        // Initialize the array to store products
        $products = [];

        // Loop through the IDs in the request
        foreach ($requestData['ids'] as $id) {
            // Check if the ID is an integer or an array
            // If is an array, extract 'id' key
            if (!is_integer($id) && !is_null($id)) {
                $id = $id['id'];
            }
            // Find the product by ID
            $product = Product::withLinkedData()->where('products.id', "=", $id)
                ->groupBy(['products.id', 'certification_types.name', 'formation_elements.type'])
                ->first(['products.*', 'certification_types.name as certification_type', DB::raw("SUM(COALESCE(NULLIF(modules.quarter_day_duration, 0), modules.hours_duration , 0)::float) * 3.5 as hours_duration"), 'formation_elements.type as type']);

            if ($product === null) {
                continue;
            }
            // Check if the product has a similar_products_relation
            // If it does, add it to the array
            // If it doesn't, add the product ID itself
            $similarRelationId = $product->similar_products_relation !== null ? $product->similar_products_relation : $product->id;
            $products[] = $product;
            // If the similar relation ID is not already in the array, add it
            if (!in_array($similarRelationId, $similarProductsRelationIds)) {
                $similarProductsRelationIds[] = $similarRelationId;
            }
        }


        $linked_products = Product::withLinkedData()->whereIn('similar_products_relation', $similarProductsRelationIds)
            ->whereIn('products.status', ["publie", "valide"])
            ->groupBy(['products.id', 'certification_types.name', 'formation_elements.type'])
            ->get(['products.*', 'certification_types.name as certification_type', DB::raw("SUM(COALESCE(NULLIF(modules.quarter_day_duration, 0), modules.hours_duration, 0)::float) * 3.5 as hours_duration"), 'formation_elements.type as type']);


        if (count($linked_products) > 0) {
            foreach ($linked_products as $linkedProduct) {
                if (!in_array($linkedProduct, $products)) {
                    $products[] = $linkedProduct;
                }
            }
        }

        if ($products !== null) {
            return response()->json(
                [
                    'status' => 201,
                    'message' => 'Voici les formations similaires',
                    'content' => new SimilarProductCollection($products, true),
                ]
            );
        } else {
            return response()->json(
                [
                    'error' => 'Aucun produits similaires trouvés',
                    'content' => null,
                ],
                404
            );
        }
    }

    public function getWithoutSimilar(int $id, string $domain, int $qualificationLevel, int $page)
    {
        $domainId = Domain::where('name', ucfirst($domain))->first()->id;
        if ($domainId == null) {
            return response()->json(
                [
                    'error' => 'Une erreur lié au domaine est survenue',
                    'content' => null,
                ],
                404
            );
        }
        $product = Product::find($id);

        $query = Product::leftJoin("formations", "products.formation_id", "=", "formations.id")
            ->leftJoin("formation_elements", "formations.id", "=", "formation_elements.formation_id")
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

        if ($product !== null) {
            $query->where(function ($subQuery) use ($product) {
                $subQuery->where('similar_products_relation', '!=', $product->similar_products_relation)
                    ->orWhereNull('similar_products_relation'); // Keep this condition here
            })
                ->where("formations.id", "!=", $product->id); // Exclude the current product        
        }
        $query->where('formations.level', $qualificationLevel)
            ->where('formations.domain_id', $domainId);
        // ->orderByRaw("
        //     CASE 
        //         WHEN products.status = 'publie' THEN 1
        //         WHEN products.status = 'valide' THEN 2
        //     END
        // ");

        $products = QueryBuilder::for($query)
            ->defaultSort('products.status')
            ->allowedSorts('title', 'short_title', 'updated_at', 'type', 'status')
            ->allowedFilters(
                ["status", "public_type", AllowedFilter::custom('certification_type', new CertificationTypeFilter()), AllowedFilter::custom('type', new ProductFiltersType())],
            )
            ->whereIn('products.status', ["publie", "valide"])
            ->groupBy(['products.id', 'certification_types.name'])
            ->paginate(40, ['products.*', 'certification_types.name as certification_type', DB::raw("SUM(COALESCE(NULLIF(modules.quarter_day_duration, 0), modules.hours_duration, 0)::float) * 3.5 as hours_duration")], 'page', $page);

        if ($products !== null) {
            return response()->json(
                [
                    'status' => 201,
                    'message' => 'Voici les formations non similaires',
                    'max_pages' => $products->lastPage(),
                    'content' => new ProductCollection($products, false),
                ]
            );
        } else {
            return response()->json(
                [
                    'error' => 'Aucune formation trouvée',
                    'content' => null,
                ],
                404
            );
        }
    }

    public function getWithoutSimilarSearch(int $id, string $domain, int $qualificationLevel, string $searchable, int $page)
    {
        $domainId = Domain::where('name', ucfirst($domain))->first()->id;
        $product = Product::find($id);
        $columns = ['products.title',  'products.internal_code', 'products.short_title', 'products.level_description'];
        $searchTerm = trim($searchable);

        $query = Product::leftJoin("formation_elements", "products.id", "=", "formation_elements.product_id")
            ->leftJoin("certifications", "formation_elements.certification_id", "=", "certifications.id")
            ->leftJoin("certification_types", "certifications.certification_type_id", "=", "certification_types.id");
        if ($product !== null) {
            $query->where(function ($subQuery) use ($product) {
                $subQuery->where('similar_products_relation', '!=', $product->similar_products_relation)
                    ->orWhereNull('similar_products_relation'); // Keep this condition here
            })
                ->where("products.id", "!=", $product->id); // Exclude the current product        
        }
        $query->where('products.level', $qualificationLevel)
            ->where('products.domain_id', $domainId);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });
        $products = QueryBuilder::for($query)
            ->defaultSort('status')
            ->allowedSorts('title', 'short_title', 'updated_at', 'type', 'status')
            ->allowedFilters(
                "status",
                "public_type",
                AllowedFilter::custom('certification_type', new CertificationTypeFilter(),),
                AllowedFilter::custom('type', new ProductFiltersType())
            )

            ->whereIn('products.status', ["publie", "valide"])

            ->paginate(40, ['products.*', 'certification_types.name as certification_type', DB::raw("SUM(COALESCE(NULLIF(modules.quarter_day_duration, 0), modules.hours_duration, 0)::float) * 3.5 as hours_duration")], 'page', $page);

        if ($products !== null) {
            return response()->json(
                [
                    'status' => 201,
                    'message' => 'Voici les formations non similaires',
                    'max_pages' => $products->lastPage(),
                    'content' => new ProductCollection($products, false),
                ]
            );
        } else {
            return response()->json(
                [
                    'error' => 'Aucune formation trouvée',
                    'content' => null,
                ],
                404
            );
        }
    }
}
