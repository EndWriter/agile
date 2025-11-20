<?php

namespace App\Http\Controllers\Api\ShowFather;

use App\Http\Controllers\Controller;
use App\Models\Certification;
use App\Models\Module;
use App\Models\Skill;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\Filters\Filter;
use Spatie\QueryBuilder\QueryBuilder;
use App\Filters\CertificationTypeFilter;
use App\Filters\CertifierFilter;
use App\Http\Resources\CertificationCollection;
use App\Http\Resources\CertificationRessource;
use App\Http\Resources\SkillCollection;
use App\Sorts\CertificationStatusSort;
use App\Sorts\CertifierSort;
use App\Sorts\SkillStatusSort;
use App\Sorts\SkillDurationSort;
use App\Sorts\BlockStatusSort;
use App\Filters\SkillFiltersDuration;
use App\Models\Block;
use App\Http\Resources\BlockCollection;

class ModuleFatherController extends Controller
{
    // SKILLS //
    
    /**
     * @OA\Get(
     *     path="/modules/father/skills/{id}/{page}",
     *     summary="Lister les compétences parentes d'un module",
     *     tags={"Fathers"},
     *     @OA\Parameter(
     *         name="id", in="path", description="ID du module", required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Parameter(
     *         name="page", in="path", description="Numéro de page", required=true,
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Liste des compétences",
     *         @OA\JsonContent(ref="#/components/schemas/Skill")
     *     )
     * )
     */
    // Parent skills of a module
    public function getModuleSkills(Request $request, int $id, int $page)
    {
        // Check if the module exists
        $moduleExists = DB::table('modules')->where('id', $id)->exists();
        if (!$moduleExists) {
            return response()->json([
                'status' => 404,
                'message' => 'Pas de module trouvé',
                'content' => []
            ], 404);
        }

        // Use the Skill model, filter by linked module
        $query = Skill::withLinkedData()
            ->whereHas('modules', function ($subquery) use ($id) {
                $subquery->where('modules.id', $id);
            })
            ->groupBy('skills.id');

        $skills = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new SkillStatusSort()))
            ->allowedSorts(
                'title',
                'origin',
                'updated_at',
                AllowedSort::custom("status", new SkillStatusSort()),
                AllowedSort::custom("duration", new SkillDurationSort())
            )
            ->allowedFilters([
                'status',
                'origin',
                AllowedFilter::custom('duration', new SkillFiltersDuration()),
            ])
            ->orderBy('skills.updated_at', 'desc')
            ->paginate(40, ["skills.*",  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration, 0)::float)  as hours_duration")], 'page', $page);

        return response()->json([
            'status' => 200,
            'message' => 'request validated',
            'max_pages' =>  $skills->lastPage(),
            'total_elements' => $skills->total(),
            'content' => new SkillCollection($skills, false),
        ]);
    }

    /**
     * @OA\Get(
     *     path="/modules/father/skills/search/{id}/{searchable}/{page}",
     *     summary="Rechercher les compétences parentes d'un module",
     *     tags={"Fathers"},
     *     @OA\Parameter(
     *         name="id", in="path", description="ID du module", required=true,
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
     *         @OA\JsonContent(ref="#/components/schemas/Skill")
     *     )
     * )
     */
    // Search for parent skills of a module
    public function searchModuleSkills(int $id, string $searchable, int $page)
    {
        // Check if the module exists
        $moduleExists = DB::table('modules')->where('id', $id)->exists();
        if (!$moduleExists) {
            return response()->json([
                'status' => 404,
                'message' => 'Pas de module trouvé',
                'content' => []
            ], 404);
        }
        $columns = ['skills.title', 'skills.origin'];
        $searchTerm = trim($searchable);
        $query = Skill::withLinkedData()
            ->whereHas('modules', function ($subquery) use ($id) {
                $subquery->where('modules.id', $id);
            })
            ->groupBy('skills.id')
            ->where(function ($subquery) use ($columns, $searchTerm) {
                foreach ($columns as $column) {
                    $subquery->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . strtolower($searchTerm) . '%']);
                }
            });
        $skills = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new SkillStatusSort()))
            ->allowedSorts(
                'title',
                'origin',
                'updated_at',
                AllowedSort::custom("status", new SkillStatusSort()),
                AllowedSort::custom("duration", new SkillDurationSort())
            )
            ->allowedFilters([
                'status',
                'origin',
                AllowedFilter::custom('duration', new SkillFiltersDuration()),
            ])
            ->orderBy('skills.updated_at', 'desc')
            ->paginate(40, ["skills.*",  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration, 0)::float)  as hours_duration")], 'page', $page);
        return response()->json([
            'status' => 200,
            'message' => 'request validated',
            'max_pages' =>  $skills->lastPage(),
            'total_elements' => $skills->total(),
            'content' => new SkillCollection($skills, false),
        ]);
    }

    // BLOCKS //

    /**
     * @OA\Get(
     *     path="/modules/father/blocks/{id}/{page}",
     *     summary="Lister les blocs parentes d'un module",
     *     tags={"Fathers"},
     *     @OA\Parameter(
     *         name="id", in="path", description="ID du module", required=true,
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
    // Parent blocks of a module
    public function getModuleBlocks(Request $request, int $id, int $page)
    {
        // Check if the module exists
        $moduleExists = DB::table('modules')->where('id', $id)->exists();
        if (!$moduleExists) {
            return response()->json([
                'status' => 404,
                'message' => 'Pas de module trouvé',
                'content' => []
            ], 404);
        }

        $query = Block::withLinkedData()
            ->whereHas('skills.modules', function ($subquery) use ($id) {
                $subquery->where('modules.id', $id);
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
     *     path="/modules/father/blocks/search/{id}/{searchable}/{page}",
     *     summary="Rechercher les blocs parentes d'un module",
     *     tags={"Fathers"},
     *     @OA\Parameter(
     *         name="id", in="path", description="ID du module", required=true,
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
    // Search for parent blocks of a module
    public function searchModuleBlocks($id, string $searchable, int $page)
    {
        // Check if the module exists
        $moduleExists = DB::table('modules')->where('id', $id)->exists();
        if (!$moduleExists) {
            return response()->json([
                'status' => 404,
                'message' => 'Pas de module trouvé',
                'content' => []
            ], 404);
        }
        $columns = ['blocks.title', 'blocks.internal_code', 'blocks.external_code', 'blocks.origin'];
        $searchTerm = trim($searchable);
        $query = Block::withLinkedData()
            ->whereHas('skills.modules', function ($subquery) use ($id) {
                $subquery->where('modules.id', $id);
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
     *     path="/modules/father/certifications/{id}/{page}",
     *     summary="Lister les certifications parentes d'un module",
     *     tags={"Fathers"},
     *     @OA\Parameter(
     *         name="id", in="path", description="ID du module", required=true,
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
    // Parent certifications of a module
    public function getModuleCertifications(Request $request, int $id, int $page)
    {
        // Check if the module exists
        $moduleExists = DB::table('modules')->where('id', $id)->exists();
        if (!$moduleExists) {
            return response()->json([
                'status' => 404,
                'message' => 'Pas de module trouvé',
                'content' => []
            ], 404);
        }

        $query = Certification::withLinkedData()
            ->whereHas('blocks.skills.modules', function ($subquery) use ($id) {
                $subquery->where('modules.id', $id);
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
     *     path="/modules/father/certifications/search/{id}/{searchable}/{page}",
     *     summary="Rechercher les certifications parentes d'un module",
     *     tags={"Fathers"},
     *     @OA\Parameter(
     *         name="id", in="path", description="ID du module", required=true,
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
    // Search for parent certifications of a module
    public function searchModuleCertifications($id, string $searchable, int $page)
    {
        // Check if the module exists
        $moduleExists = DB::table('modules')->where('id', $id)->exists();
        if (!$moduleExists) {
            return response()->json([
                'status' => 404,
                'message' => 'Pas de module trouvé',
                'content' => []
            ], 404);
        }
        $columns = ['certifications.title'];
        $searchTerm = trim($searchable);
        $query = Certification::withLinkedData()
            ->whereHas('blocks.skills.modules', function ($subquery) use ($id) {
                $subquery->where('modules.id', $id);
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
