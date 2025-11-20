<?php

namespace App\Http\Controllers\Api\readers;

use App\Filters\CertifierFilter;
use App\Http\Controllers\Controller;
use App\Http\Resources\BlockCollection;
use App\Http\Resources\BlockRessource;
use App\Models\Block;
use App\Sorts\BlockStatusSort;
use App\Sorts\CertifierSort;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\QueryBuilder;

class BlockReaderController extends Controller
{

    /**
     * @OA\Get(
     *     path="/blocks/view/{id}",
     *     summary="Voir un bloc",
     *     tags={"Blocks"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Le bloc spécifié",
     *         @OA\JsonContent(ref="#/components/schemas/Block")
     *     )
     * )
     */
    public function get(Block $block)
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new BlockRessource($block, true),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/blocks/view/all/{page}",
     *     summary="Voir tout les blocs",
     *     tags={"Blocks"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Tout les blocks",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Block")}))
     *     )
     * )
     */
    public function getAll(int $page)
    {

        $query = Block::withLinkedData();

        $blocks = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new BlockStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                AllowedSort::custom("certifier", new CertifierSort()),

                AllowedSort::custom("status", new BlockStatusSort()),
            )
            ->allowedFilters([
                'status',
                AllowedFilter::custom('certifiers', new CertifierFilter()),

            ])->groupBy('blocks.id')
            ->orderBy('blocks.updated_at', 'desc')
            ->paginate(40, ['blocks.*'], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $blocks->lastPage(),
                'total_elements' => $blocks->total(),

                'content' => new BlockCollection($blocks, false),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/blocks/view/all/search/{searchable}/{page}",
     *     summary="Recherche parmi les blocs",
     *     tags={"Blocks"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Résultat de la recherche",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Block")}))
     *     )
     * )
     */
    public function getAllSearch(string $searchable, int $page)
    {
        $columns = ['blocks.title',  'blocks.internal_code', 'blocks.external_code', 'blocks.origin', 'certifiers.name'];

        $query = Block::withLinkedData();
        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });
        $blocks = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new BlockStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                AllowedSort::custom("certifier", new CertifierSort()),

                AllowedSort::custom("status", new BlockStatusSort()),
            )
            ->allowedFilters([
                'status',
                AllowedFilter::custom('certifiers', new CertifierFilter()),

            ])->groupBy('blocks.id')
            ->orderBy('blocks.updated_at', 'desc')
            ->paginate(40, ['blocks.*'], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $blocks->lastPage(),
                'total_elements' => $blocks->total(),

                'content' => new BlockCollection($blocks, false),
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

        $blocks = Block::findMany($requestData['ids']);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new BlockCollection($blocks, true),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/blocks/view/valide/{page}",
     *     summary="Tout les blocs valide",
     *     tags={"Blocks"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Tout les blocs valides (exemple non représentatif, recherche possible sur les valides avec le même format '/search/{searchable}')",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Block")}))
     *     )
     * )
     */
    public function getValide(int $page)
    {
        $query = Block::withLinkedData();

        $blocks = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new BlockStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                AllowedSort::custom("certifier", new CertifierSort()),

                AllowedSort::custom("status", new BlockStatusSort()),
            )
            ->allowedFilters([
                'status',
                AllowedFilter::custom('certifiers', new CertifierFilter()),

            ])->groupBy('blocks.id')
            ->where('blocks.status', 'valide')
            ->orderBy('blocks.updated_at', 'desc')
            ->paginate(40, ['blocks.*'], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $blocks->lastPage(),
                'total_elements' => $blocks->total(),

                'content' => new BlockCollection($blocks, false),
            ]
        );
    }

    public function getValideSearch(string $searchable, int $page)
    {
        $columns = ['blocks.title',  'blocks.internal_code', 'blocks.external_code', 'blocks.origin', 'certifiers.name'];

        $query = Block::withLinkedData();
        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });
        $blocks = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new BlockStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                AllowedSort::custom("certifier", new CertifierSort()),

                AllowedSort::custom("status", new BlockStatusSort()),
            )
            ->allowedFilters([
                'status',
                AllowedFilter::custom('certifiers', new CertifierFilter()),
            ])->groupBy('blocks.id')
            ->where('blocks.status', 'valide')
            ->orderBy('blocks.updated_at', 'desc')
            ->paginate(40, ['blocks.*'], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $blocks->lastPage(),
                'total_elements' => $blocks->total(),

                'content' => new BlockCollection($blocks, false),
            ]
        );
    }
}
