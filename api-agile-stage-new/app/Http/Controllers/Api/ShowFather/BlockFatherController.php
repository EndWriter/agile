<?php

namespace App\Http\Controllers\Api\ShowFather;

use App\Http\Controllers\Controller;
use App\Models\Certification;
use App\Models\Block;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\QueryBuilder;
use App\Filters\CertificationTypeFilter;
use App\Filters\CertifierFilter;
use App\Http\Resources\CertificationCollection;
use App\Sorts\CertificationStatusSort;
use App\Sorts\CertifierSort;

class BlockFatherController extends Controller
{
    // CERTIFICATIONS //
    
    /**
     * @OA\Get(
     *     path="/blocks/father/certifications/{id}/{page}",
     *     summary="Lister les certifications parentes d'un bloc",
     *     tags={"Fathers"},
     *     @OA\Parameter(
     *         name="id", in="path", description="ID du bloc", required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Parameter(
     *         name="page", in="path", description="Numéro de page", required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Liste des certifications",
     *         @OA\JsonContent(ref="#/components/schemas/Certification")
     *     )
     * )
     */
    // Parent certifications of a block
    public function getBlockCertifications(Request $request, int $id, int $page)
    {
        // Check if the block exists
        $blockExists = DB::table('blocks')->where('id', $id)->exists();
        if (!$blockExists) {
            return response()->json([
                'status' => 404,
                'message' => 'Pas de bloc trouvé',
                'content' => []
            ], 404);
        }

        $query = Certification::withLinkedData()
            ->whereHas('blocks', function ($subquery) use ($id) {
                $subquery->where('blocks.id', $id);
            })
            ->groupBy('certifications.id');

        $certifications = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new CertificationStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                AllowedSort::custom("certifier", new CertifierSort()),
                AllowedSort::custom("status", new CertificationStatusSort())
            )
            ->allowedFilters([
                'status',
                'public_type',
                AllowedFilter::custom('certif_type', new CertificationTypeFilter()),
                AllowedFilter::custom('certifiers', new CertifierFilter()),
            ])
            ->orderBy('certifications.updated_at', 'desc')
            ->paginate(40, ['certifications.*'], 'page', $page);

        return response()->json([
            'status' => 200,
            'message' => 'request validated',
            'max_pages' =>  $certifications->lastPage(),
            'total_elements' => $certifications->total(),
            'content' => new CertificationCollection($certifications, false),
        ]);
    }
    
    /**
     * @OA\Get(
     *     path="/blocks/father/certifications/search/{id}/{searchable}/{page}",
     *     summary="Rechercher les certifications parentes d'un bloc",
     *     tags={"Fathers"},
     *     @OA\Parameter(
     *         name="id", in="path", description="ID du bloc", required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Parameter(
     *         name="searchable", in="path", description="Terme de recherche", required=true,
     *         @OA\Schema(type="string")
     *     ),
     *     @OA\Parameter(
     *         name="page", in="path", description="Numéro de page", required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Résultats de recherche",
     *         @OA\JsonContent(ref="#/components/schemas/Certification")
     *     )
     * )
     */
    // Search for parent certifications of a block
    public function searchBlockCertifications(int $id, string $searchable, int $page)
    {
        // Check if the block exists
        $blockExists = DB::table('blocks')->where('id', $id)->exists();
        if (!$blockExists) {
            return response()->json([
                'status' => 404,
                'message' => 'Pas de bloc trouvé',
                'content' => []
            ], 404);
        }
        $columns = ['certifications.title'];
        $searchTerm = trim($searchable);
        $query = Certification::withLinkedData()
            ->whereHas('blocks', function ($subquery) use ($id) {
                $subquery->where('blocks.id', $id);
            })
            ->groupBy('certifications.id')
            ->where(function ($subquery) use ($columns, $searchTerm) {
                foreach ($columns as $column) {
                    $subquery->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . strtolower($searchTerm) . '%']);
                }
            });
        $certifications = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new CertificationStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                AllowedSort::custom("certifier", new CertifierSort()),
                AllowedSort::custom("status", new CertificationStatusSort())
            )
            ->allowedFilters([
                'status',
                'public_type',
                AllowedFilter::custom('certif_type', new CertificationTypeFilter()),
                AllowedFilter::custom('certifiers', new CertifierFilter()),
            ])
            ->orderBy('certifications.updated_at', 'desc')
            ->paginate(40, ['certifications.*'], 'page', $page);
        return response()->json([
            'status' => 200,
            'message' => 'request validated',
            'max_pages' =>  $certifications->lastPage(),
            'total_elements' => $certifications->total(),
            'content' => new CertificationCollection($certifications, false),
        ]);
    }
}
