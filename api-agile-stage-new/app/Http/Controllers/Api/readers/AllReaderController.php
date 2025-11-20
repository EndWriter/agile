<?php

namespace App\Http\Controllers\Api\readers;

use App\Enums\PublicType;
use App\Http\Controllers\Controller;
use App\Http\Resources\BlockCollection;
use App\Http\Resources\CertificationCollection;
use App\Http\Resources\ModuleCollection;
use App\Http\Resources\SkillCollection;
use App\Models\Block;
use App\Models\Certification;
use App\Models\Module;
use App\Models\Skill;
use DB;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\QueryBuilder;

class AllReaderController extends Controller
{
    public function getAll(Request $request, int $page)
    {
        // Handle filtering and sorting
        $sorting = $request->input('sort');
        $typeFilter = $request->input('filter')['type'] ?? "";
        $typeFilter = is_string($typeFilter) ? explode(',', $typeFilter) : [];
        $typeFilter = array_filter($typeFilter, function ($type) {
            return in_array($type, ['module', 'skill', 'block', 'certification']); // Only allow known types
        });

        // Validate 'public_type' filter
        $publicFilter = $request->input('filter')['public_type'] ?? "";
        $publicFilter = is_string($publicFilter) ? explode(',', $publicFilter) : [];
        $publicFilter = array_filter($publicFilter, function ($public) {
            $publicTypes = [];
            foreach (PublicType::map() as $type) {
                $publicTypes[] = $type;
            };
            return in_array($public, $publicTypes);
        });

        // Add duration filter
        $durationFilter = $request->input('filter')['duration'] ?? "";
        $durationFilter = is_string($durationFilter) ? explode(',', $durationFilter) : [];


        if ($sorting == "updated_at") {
            $sorting = "last_modif";
        } else if ($sorting == "-updated_at") {
            $sorting = "-last_modif";
        }
        // Define the reusable query setup
        $query = DB::table('modules')
            ->select('modules.id', 'modules.title', 'modules.updated_at as last_modif', 'modules.internal_code', DB::raw('NULL AS public_type'), DB::raw('NULL AS external_code'), DB::raw("'module' AS type"), DB::raw("COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration,  0)::float  as hours_duration"))
            ->where('modules.status', "=", 'valide')
            ->unionAll(
                DB::table('skills')
                    ->leftJoin("skill_modules", "skills.id", "=", "skill_modules.skill_id")
                    ->leftJoin("modules", "skill_modules.module_id", "=", "modules.id")
                    ->groupBy("skills.id")
                    ->select('skills.id', 'skills.title', 'skills.updated_at as last_modif', 'skills.internal_code', 'skills.external_code', DB::raw('NULL AS public_type'), DB::raw("'skill' AS type"), DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration,  0)::float)  as hours_duration"))
                    ->where('skills.status', "=", 'valide')
            )
            ->unionAll(
                DB::table('blocks')
                    ->leftJoin('block_skills as bs', 'bs.block_id', '=', 'blocks.id')
                    ->leftJoin('skill_modules as sm', 'sm.skill_id', '=', 'bs.skill_id')
                    ->leftJoin('modules as m', 'm.id', '=', 'sm.module_id')
                    ->groupBy("blocks.id")
                    ->select('blocks.id', 'blocks.title', 'blocks.updated_at as last_modif', 'blocks.internal_code', 'blocks.external_code', DB::raw('NULL AS public_type'), DB::raw("'block' AS type"), DB::raw("SUM( COALESCE(NULLIF(m.quarter_day_duration, 0) * 1.75, m.hours_duration,  0)::float)  as hours_duration"))
                    ->where('blocks.status', "=", 'valide')
            )
            ->unionAll(
                DB::table('certifications')
                    ->leftJoin('certification_public_types', 'certifications.id', '=', 'certification_public_types.certification_id')
                    ->leftJoin('public_types', 'certification_public_types.public_type_id', '=', 'public_types.id')
                    ->leftJoin('certification_blocks as cb', 'cb.certification_id', '=', 'certifications.id')
                    ->leftJoin('block_skills as bs', 'bs.block_id', '=', 'cb.block_id')
                    ->leftJoin('skill_modules as sm', 'sm.skill_id', '=', 'bs.skill_id')
                    ->leftJoin('modules as m', 'm.id', '=', 'sm.module_id')
                    ->groupBy("certifications.id", "public_type")
                    ->select(
                        'certifications.id',
                        'certifications.title',
                        'certifications.updated_at as last_modif',
                        'certifications.internal_code',
                        'public_types.name as public_type',
                        'certifications.external_code',
                        DB::raw("'certification' AS type"),
                        DB::raw("SUM( COALESCE(NULLIF(m.quarter_day_duration, 0) * 1.75, m.hours_duration,  0)::float)  as hours_duration")
                    )->where('certifications.status', "=", 'valide')
            );

        $combinedQuery = DB::query()->fromSub($query, 'combined');
        // Apply filters dynamically
        if (!empty($typeFilter) && $typeFilter[0] !== '') {
            $combinedQuery->whereIn('type', $typeFilter);
        }
        if (!empty($publicFilter && $publicFilter[0] !== '')) {
            $combinedQuery->whereIn('public_type',  $publicFilter);
        }

        if (!empty($durationFilter && $durationFilter[0] !== '')) {
            $combinedQuery->whereRaw('hours_duration  BETWEEN ? AND ?',  $durationFilter);
        }
        if ($sorting !== null) {
            $direction = str_contains($sorting, '-') ? "desc" : "asc";
            $sortingColumn = ltrim($sorting, '-'); // Remove '-' for sorting
            if ($sortingColumn = "duration") {
                $sortingColumn = "hours_duration";
            }
            $combinedQuery->orderBy($sortingColumn, $direction);
        }
        // Fetch the results
        $results = $combinedQuery->paginate(40, ['*'], 'page', $page);

        // Cast hours_duratin to float for all
        $results->getCollection()->transform(function ($item) {
            $item->hours_duration = (float) $item->hours_duration;
            return $item;
        });
        // dd($combinedQuery->toRawSql());
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $results->lastPage(),
                'total_elements' => $results->total(),

                'content' => $results
            ]
        );
    }
    public function getAllSearch(Request $request, string $searchable, int $page)
    {
        $columns = ['title',  'internal_code'];
        $searchTerm = trim($searchable);


        $sorting = $request->input('sort');
        $typeFilter = $request->input('filter')['type'] ?? "";
        $typeFilter = is_string($typeFilter) ? explode(',', $typeFilter) : [];
        $typeFilter = array_filter($typeFilter, function ($type) {
            return in_array($type, ['module', 'skill', 'block', 'certification']); // Only allow known types
        });

        // Validate 'public_type' filter
        $publicFilter = $request->input('filter')['public_type'] ?? "";
        $publicFilter = is_string($publicFilter) ? explode(',', $publicFilter) : [];
        $publicFilter = array_filter($publicFilter, function ($public) {
            $publicTypes = [];
            foreach (PublicType::map() as $type) {
                $publicTypes[] = $type;
            };
            return in_array($public, $publicTypes);
        });

        $durationFilter = $request->input('filter')['duration'] ?? "";
        $durationFilter = is_string($durationFilter) ? explode(',', $durationFilter) : [];

        if ($sorting == "updated_at") {
            $sorting = "last_modif";
        } else if ($sorting == "-updated_at") {
            $sorting = "-last_modif";
        }
        // Define the reusable query setup
        $query = DB::table('modules')
            ->select('modules.id', 'modules.title', 'modules.updated_at as last_modif', 'modules.internal_code', DB::raw('NULL AS public_type'), DB::raw('NULL AS external_code'), DB::raw("'module' AS type"), DB::raw("COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration,  0)::float  as hours_duration"))
            ->where('modules.status', "=", 'valide')
            ->where(function ($query) use ($searchTerm, $columns) {
                foreach ($columns as $column) {
                    // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                    $query->orWhereRaw('LOWER(modules.' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
                }
            })
            ->unionAll(
                DB::table('skills')
                    ->leftJoin("skill_modules", "skills.id", "=", "skill_modules.skill_id")
                    ->leftJoin("modules", "skill_modules.module_id", "=", "modules.id")
                    ->groupBy("skills.id")
                    ->select('skills.id', 'skills.title', 'skills.updated_at as last_modif', 'skills.internal_code', 'skills.external_code', DB::raw('NULL AS public_type'), DB::raw("'skill' AS type"), DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration,  0)::float)  as hours_duration"))
                    ->where('skills.status', "=", 'valide')
                    ->where(function ($query) use ($searchTerm, $columns) {
                        foreach ($columns as $column) {
                            // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                            $query->orWhereRaw('LOWER(skills.' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
                        }
                    })
            )
            ->unionAll(
                DB::table('blocks')
                    ->leftJoin('block_skills as bs', 'bs.block_id', '=', 'blocks.id')
                    ->leftJoin('skill_modules as sm', 'sm.skill_id', '=', 'bs.skill_id')
                    ->leftJoin('modules as m', 'm.id', '=', 'sm.module_id')
                    ->groupBy("blocks.id")
                    ->select('blocks.id', 'blocks.title', 'blocks.updated_at as last_modif', 'blocks.internal_code', 'blocks.external_code', DB::raw('NULL AS public_type'), DB::raw("'block' AS type"), DB::raw("SUM( COALESCE(NULLIF(m.quarter_day_duration, 0) * 1.75, m.hours_duration,  0)::float)  as hours_duration"))
                    ->where('blocks.status', "=", 'valide')
                    ->where(function ($query) use ($searchTerm, $columns) {
                        foreach ($columns as $column) {
                            // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                            $query->orWhereRaw('LOWER(blocks.' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
                        }
                    })
            )
            ->unionAll(
                DB::table('certifications')
                    ->leftJoin('certification_public_types', 'certifications.id', '=', 'certification_public_types.certification_id')
                    ->leftJoin('public_types', 'certification_public_types.public_type_id', '=', 'public_types.id')
                    ->leftJoin('certification_blocks as cb', 'cb.certification_id', '=', 'certifications.id')
                    ->leftJoin('block_skills as bs', 'bs.block_id', '=', 'cb.block_id')
                    ->leftJoin('skill_modules as sm', 'sm.skill_id', '=', 'bs.skill_id')
                    ->leftJoin('modules as m', 'm.id', '=', 'sm.module_id')
                    ->groupBy("certifications.id", "public_type")
                    ->select(
                        'certifications.id',
                        'certifications.title',
                        'certifications.updated_at as last_modif',
                        'certifications.internal_code',
                        'public_types.name as public_type',
                        'certifications.external_code',
                        DB::raw("'certification' AS type"),
                        DB::raw("SUM( COALESCE(NULLIF(m.quarter_day_duration, 0) * 1.75, m.hours_duration,  0)::float)  as hours_duration")
                    )->where('certifications.status', "=", 'valide')
                    ->where(function ($query) use ($searchTerm, $columns) {
                        foreach ($columns as $column) {
                            // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                            $query->orWhereRaw('LOWER(certifications.' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
                        }
                    })
            );

        // Combine the query as a subquery to get all tables
        $combinedQuery = DB::query()->fromSub($query, 'combined');

        // Apply filters dynamically
        if (!empty($typeFilter) && $typeFilter[0] !== '') {
            $combinedQuery->whereIn('type', $typeFilter);
        }
        if (!empty($publicFilter)) {
            $combinedQuery->whereIn('public_type',  $publicFilter);
        }
        if (!empty($durationFilter && $durationFilter[0] !== '')) {
            $combinedQuery->whereRaw('hours_duration  BETWEEN ? AND ?',  $durationFilter);
        }
        if ($sorting !== null) {
            $direction = str_contains($sorting, '-') ? "desc" : "asc";
            $sortingColumn = ltrim($sorting, '-'); // Remove '-' for sorting
            if ($sortingColumn = "duration") {
                $sortingColumn = "hours_duration";
            }
            $combinedQuery->orderBy($sortingColumn, $direction);
        }
        // Fetch the results
        $results = $combinedQuery->paginate(40, ['*'], 'page', $page);

        // Cast hours_duratin to float for all
        $results->getCollection()->transform(function ($item) {
            $item->hours_duration = (float) $item->hours_duration;
            return $item;
        });

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $results->lastPage(),
                'total_elements' => $results->total(),

                'content' => $results
            ]
        );
    }
}
