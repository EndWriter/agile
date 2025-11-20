<?php

namespace App\Http\Controllers\Api\ShowFather;

use App\Http\Controllers\Controller;
use App\Models\Certification;
use App\Models\Block;
use App\Models\Skill;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\QueryBuilder;
use App\Filters\CertificationTypeFilter;
use App\Filters\CertifierFilter;
use App\Http\Resources\CertificationCollection;
use App\Http\Resources\BlockCollection;
use App\Sorts\CertificationStatusSort;
use App\Sorts\CertifierSort;
use App\Sorts\BlockStatusSort;

class SkillFatherController extends Controller
{
    // BLOCKS //
    
    /**
     * @OA\Get(
     *     path="/skills/father/blocks/{id}/{page}",
     *     summary="Lister les blocs parents d'une compétence",
     *     tags={"Fathers"},
     *     @OA\Parameter(
     *         name="id", in="path", description="ID de la compétence", required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Parameter(
     *         name="page", in="path", description="Numéro de page", required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Liste des blocs",
     *         @OA\JsonContent(ref="#/components/schemas/Block")
     *     )
     * )
     */
    // Parent blocks of a skill
    public function getSkillBlocks(Request $request, int $id, int $page)
    {
        // Check if the skill exists
        $skillExists = DB::table('skills')->where('id', $id)->exists();
        if (!$skillExists) {
            return response()->json([
                'status' => 404,
                'message' => 'Pas de compétence trouvée',
                'content' => []
            ], 404);
        }

        $query = Block::withLinkedData()
            ->whereHas('skills', function ($subquery) use ($id) {
                $subquery->where('skills.id', $id);
            })
            ->groupBy('blocks.id');

        $blocks = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new BlockStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                AllowedSort::custom("certifier", new CertifierSort()),
                AllowedSort::custom("status", new BlockStatusSort())
            )
            ->allowedFilters([
                'title',
                'status',
                AllowedFilter::custom('certifiers', new CertifierFilter()),
            ])
            ->orderBy('blocks.updated_at', 'desc')
            ->paginate(40, ['blocks.*'], 'page', $page);

        return response()->json([
            'status' => 200,
            'message' => 'request validated',
            'max_pages' =>  $blocks->lastPage(),
            'total_elements' => $blocks->total(),
            'content' => new BlockCollection($blocks, false),
        ]);
    }

    /**
     * @OA\Get(
     *     path="/skills/father/blocks/search/{id}/{searchable}/{page}",
     *     summary="Rechercher les blocs parents d'une compétence",
     *     tags={"Fathers"},
     *     @OA\Parameter(
     *         name="id", in="path", description="ID de la compétence", required=true,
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
     *         @OA\JsonContent(ref="#/components/schemas/Block")
     *     )
     * )
     */
    // Search for parent blocks of a skill
    public function searchSkillBlocks(int $id, string $searchable, int $page)
    {
        // Check if the skill exists
        $skillExists = DB::table('skills')->where('id', $id)->exists();
        if (!$skillExists) {
            return response()->json([
                'status' => 404,
                'message' => 'Pas de compétence trouvée',
                'content' => []
            ], 404);
        }
        $columns = ['blocks.title', 'blocks.internal_code', 'blocks.external_code', 'blocks.origin'];
        $searchTerm = trim($searchable);
        $query = Block::withLinkedData()
            ->whereHas('skills', function ($subquery) use ($id) {
                $subquery->where('skills.id', $id);
            })
            ->groupBy('blocks.id')
            ->where(function ($subquery) use ($columns, $searchTerm) {
                foreach ($columns as $column) {
                    $subquery->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . strtolower($searchTerm) . '%']);
                }
            });
        $blocks = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new BlockStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                AllowedSort::custom("certifier", new CertifierSort()),
                AllowedSort::custom("status", new BlockStatusSort())
            )
            ->allowedFilters([
                'title',
                'status',
                AllowedFilter::custom('certifiers', new CertifierFilter()),
            ])
            ->orderBy('blocks.updated_at', 'desc')
            ->paginate(40, ['blocks.*'], 'page', $page);
        return response()->json([
            'status' => 200,
            'message' => 'request validated',
            'max_pages' =>  $blocks->lastPage(),
            'total_elements' => $blocks->total(),
            'content' => new BlockCollection($blocks, false),
        ]);
    }

    // CERTIFICATIONS //
    
    /**
     * @OA\Get(
     *     path="/skills/father/certifications/{id}/{page}",
     *     summary="Lister les certifications parentes d'une compétence",
     *     tags={"Fathers"},
     *     @OA\Parameter(
     *         name="id", in="path", description="ID de la compétence", required=true,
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
    // Parent certifications of a skill
    public function getSkillCertifications(Request $request, int $id, int $page)
    {
        // Check if the skill exists
        $skillExists = DB::table('skills')->where('id', $id)->exists();
        if (!$skillExists) {
            return response()->json([
                'status' => 404,
                'message' => 'Pas de compétence trouvée',
                'content' => []
            ], 404);
        }

        $query = Certification::withLinkedData()
            ->whereHas('blocks.skills', function ($subquery) use ($id) {
                $subquery->where('skills.id', $id);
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
     *     path="/skills/father/certifications/search/{id}/{searchable}/{page}",
     *     summary="Rechercher les certifications parentes d'une compétence",
     *     tags={"Fathers"},
     *     @OA\Parameter(
     *         name="id", in="path", description="ID de la compétence", required=true,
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
    // Search for parent certifications of a skill
    public function searchSkillCertifications(int $id, string $searchable, int $page)
    {
        // Check if the skill exists
        $skillExists = DB::table('skills')->where('id', $id)->exists();
        if (!$skillExists) {
            return response()->json([
                'status' => 404,
                'message' => 'Pas de compétence trouvée',
                'content' => []
            ], 404);
        }
        $columns = ['certifications.title'];
        $searchTerm = trim($searchable);
        $query = Certification::withLinkedData()
            ->whereHas('blocks.skills', function ($subquery) use ($id) {
                $subquery->where('skills.id', $id);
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
