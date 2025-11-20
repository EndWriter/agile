<?php

namespace App\Http\Controllers\Api\readers;

use App\Filters\SkillFiltersDuration;
use App\Http\Controllers\Controller;
use App\Http\Resources\SkillCollection;
use App\Http\Resources\SkillRessource;
use App\Models\Skill;
use App\Sorts\SkillDurationSort;
use App\Sorts\SkillStatusSort;
use DB;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\Filters\Filter;
use Spatie\QueryBuilder\QueryBuilder;
use Symfony\Component\HttpFoundation\JsonResponse;





class SkillReaderController extends Controller
{

    public function get(int $id)
    {
        $skill = Skill::withLinkedData()->groupBy(['skills.id'])->find($id, ["skills.*",  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration,  0)::float)  as hours_duration")]);

        if (!$skill) {
            return response()->json(
                [
                    'status' => 404,
                    'message' => 'Skill not found',
                ],
                404
            );
        }
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new SkillRessource($skill, true),
            ]
        );
    }
    /**
     * Display a listing of the resource.
     */
    public function getAll(int $page)
    {

        $query = Skill::withLinkedData()->groupBy('skills.id');

        $skills = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new SkillStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                'origin',
                AllowedSort::custom("status", new SkillStatusSort()),
                AllowedSort::custom("duration", new SkillDurationSort()),
            )
            ->allowedFilters([
                'status',
                'origin',
                AllowedFilter::custom('duration', new SkillFiltersDuration()),
            ])
            ->orderBy('skills.updated_at', 'desc')

            ->paginate(40, ["skills.*",  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration,  0)::float)  as hours_duration")], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $skills->lastPage(),
                'total_elements' => $skills->total(),

                'content' => new SkillCollection($skills, false),
            ]
        );
    }

    public function getAllSearch(string $searchable, int $page)
    {
        $columns = ['skills.title',  'skills.internal_code'];

        $query = Skill::withLinkedData()->groupBy('skills.id');

        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });
        $skills = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new SkillStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                'origin',
                AllowedSort::custom("status", new SkillStatusSort()),
                AllowedSort::custom("duration", new SkillDurationSort()),
            )
            ->allowedFilters([
                'status',
                'origin',
                AllowedFilter::custom('duration', new SkillFiltersDuration()),
            ])
            ->orderBy('skills.updated_at', 'desc')

            ->paginate(40, ["skills.*",  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration, 0)::float)  as hours_duration")], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $skills->lastPage(),
                'total_elements' => $skills->total(),

                'content' => new SkillCollection($skills, false),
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

        $skills = Skill::withLinkedData()->whereIn('skills.id', $requestData['ids'])->groupBy('skills.id')->get(["skills.*",  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration, 0)::float)  as hours_duration")]);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new SkillCollection($skills, true),
            ]
        );
    }

    public function getValideSearch(string $searchable, int $page)
    {
        $columns = ['skills.title',  'skills.internal_code'];

        $query = Skill::withLinkedData()->groupBy('skills.id');
        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });
        $skills = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new SkillStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                'origin',
                AllowedSort::custom("status", new SkillStatusSort()),
                AllowedSort::custom("duration", new SkillDurationSort()),
            )
            ->allowedFilters([
                'status',
                'origin',
                AllowedFilter::custom('duration', new SkillFiltersDuration()),
            ])
            ->where('skills.status', 'valide')
            ->orderBy('skills.updated_at', 'desc')

            ->paginate(40, ["skills.*",  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration, 0)::float)  as hours_duration")], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $skills->lastPage(),
                'total_elements' => $skills->total(),

                'content' => new SkillCollection($skills, false),
            ]
        );
    }



    public function getValide(int $page)
    {
        $query = Skill::withLinkedData()->groupBy('skills.id');

        $skills = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new SkillStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                'origin',
                AllowedSort::custom("status", new SkillStatusSort()),
                AllowedSort::custom("duration", new SkillDurationSort()),
            )
            ->allowedFilters([
                'status',
                'origin',
                AllowedFilter::custom('duration', new SkillFiltersDuration()),
            ])
            ->where('skills.status', 'valide')
            ->orderBy('skills.updated_at', 'desc')

            ->paginate(40, ["skills.*",  DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0)* 1.75, modules.hours_duration, 0)::float)  as hours_duration")], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $skills->lastPage(),
                'total_elements' => $skills->total(),

                'content' => new SkillCollection($skills, false),
            ]
        );
    }
}
