<?php

namespace App\Http\Controllers\Api\readers;

use App\Filters\ModuleFiltersDuration;
use App\Http\Controllers\Controller;
use App\Http\Controllers\HelperController;
use App\Http\Resources\ModuleCollection;
use App\Http\Resources\ModuleRessource;
use App\Models\FieldType;
use App\Models\Module;
use App\Sorts\ModuleDurationSort;
use App\Sorts\ModuleStatusSort;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\Filters\Filter;
use Spatie\QueryBuilder\QueryBuilder;
use Symfony\Component\HttpFoundation\JsonResponse;




class ModuleReaderController extends Controller
{

    public function getModuleForm()
    {
        $fields = FieldType::whereIn("id", [DB::raw("SELECT field_type_id FROM module_fields")])->orderByRaw("
        CASE field_types.name
            WHEN 'module_goals' THEN 2
            WHEN 'module_method' THEN 3
            WHEN 'module_program' THEN 4
            ELSE 22
        END
        ")
            ->get();

        $helperController = new HelperController();
        foreach ($fields as $field) {
            $field->setAttribute('title', $helperController->transformTypeIntoLabel($field->name));
            $field->setAttribute('content', $field->type !== "number" ? "" : 0);
        }
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => $fields,
            ]
        );
    }

    public function getAll(int $page): JsonResponse
    {
        $query = Module::query();

        $modules = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new ModuleStatusSort()))
            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                'domain_id',
                AllowedSort::custom("status", new ModuleStatusSort()),
                AllowedSort::custom("duration", new ModuleDurationSort()),
            )
            ->allowedFilters([
                'status',
                AllowedFilter::exact('domain_id'),
                AllowedFilter::custom('duration', new ModuleFiltersDuration()),
            ])
            ->orderBy('modules.updated_at', 'desc')

            ->paginate(40, ['*'], 'page', $page);


        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $modules->lastPage(),
                'total_elements' => $modules->total(),

                'content' => new ModuleCollection($modules, false),
            ]
        );
    }

    public function getAllSearch(string $searchable, int $page): JsonResponse
    {
        $columns = ['modules.title',  'modules.internal_code'];

        $query = Module::query();
        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });
        $modules = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new ModuleStatusSort()))
            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                'domain_id',
                AllowedSort::custom("status", new ModuleStatusSort()),
                AllowedSort::custom("duration", new ModuleDurationSort()),
            )
            ->allowedFilters([
                'status',
                AllowedFilter::exact('domain_id'),
                AllowedFilter::custom('duration', new ModuleFiltersDuration()),
            ])
            ->orderBy('modules.updated_at', 'desc')

            ->paginate(40, ['*'], 'page', $page);


        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $modules->lastPage(),
                'total_elements' => $modules->total(),

                'content' => new ModuleCollection($modules, false),
            ]
        );
    }

    public function get(Module $module): JsonResponse
    {
        $moduleWithFields = $module->load(['fields.fieldType']);
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new ModuleRessource($moduleWithFields, true),
            ]
        );
    }

    public function getValide(int $page)
    {

        $query = Module::query();

        $modules = QueryBuilder::for($query)
            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                'domain_id',
                AllowedSort::custom("duration", new ModuleDurationSort()),
            )
            ->defaultSort(AllowedSort::callback("status", fn(Builder $query) => $query->where("modules.status", "valide")))
            ->allowedFilters([
                'status',
                AllowedFilter::exact('domain_id'),
                AllowedFilter::custom('duration', new ModuleFiltersDuration()),
            ])
            ->where('status', 'valide')
            ->orderBy('modules.updated_at', 'desc')

            ->paginate(40, ['*'], 'page', $page);


        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $modules->lastPage(),
                'total_elements' => $modules->total(),

                'content' => new ModuleCollection($modules, false),
            ]
        );
    }

    public function getValideSearch(string $searchable, int $page)
    {
        $columns = ['modules.title',  'modules.internal_code'];

        $query = Module::query();
        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });
        $modules = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::callback("status", fn(Builder $query) => $query->where("modules.status", "valide")))

            ->allowedSorts(
                'title',
                'short_title',
                'updated_at',
                'domain_id',
                AllowedSort::custom("duration", new ModuleDurationSort()),
            )
            ->allowedFilters([
                'status',
                AllowedFilter::exact('domain_id'),
                AllowedFilter::custom('duration', new ModuleFiltersDuration()),
            ])
            ->where('status', 'valide')
            ->orderBy('modules.updated_at', 'desc')

            ->paginate(40, ['*'], 'page', $page);


        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $modules->lastPage(),
                'total_elements' => $modules->total(),

                'content' => new ModuleCollection($modules, false),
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

        $modules = Module::findMany($requestData['ids']);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new ModuleCollection($modules, true),
            ]
        );
    }
}
