<?php

namespace App\Http\Controllers\Api\readers;

use App\Enums\ProgramStatus;
use App\Filters\CommercialFilter;
use App\Filters\ProgramFiltersDuration;
use App\Filters\PublicFilter;
use App\Http\Controllers\Controller;
use App\Http\Resources\ProgramCollection;
use App\Http\Resources\ProgramRessource;
use App\Models\Program;
use App\Sorts\ProgramDurationSort;
use DB;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\Filters\Filter;
use Spatie\QueryBuilder\QueryBuilder;

class ProgramReaderController extends Controller
{
    /**
     * @OA\Get(
     *     path="/programs/view/{page}",
     *     summary="Voir un programme",
     *     tags={"Programmes"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Voir un programme",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Program")}))
     *     )
     * )
     */
    public function get(int $id)
    {
        $program = Program::find($id);
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new ProgramRessource($program, true),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/programs/view/all/{page}",
     *     summary="Voir toutes les programmes",
     *     tags={"Programmes"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Tous les programmes",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Program")}))
     *     )
     * )
     */
    public function getAll(Request $request, int $page)
    {
        $user = $request->user();
        $query = Program::query()
            ->leftJoin('program_chapters as pm', 'pm.program_id', '=',  'programs.id')
            ->select('programs.*', DB::raw('SUM(pm.hours_duration::float) as hours_duration'))
            ->groupBy('programs.id',   'programs.created_at', 'programs.updated_at')
            ->where(function ($query) use ($user) {
                $query->where('status', ProgramStatus::from('valide'))
                    ->orWhere('owner_id', $user['id']);
            });
        $programs = QueryBuilder::for($query)
            ->defaultSort('-status')
            ->allowedSorts('title', 'updated_at', 'domain_id', AllowedSort::custom('duration', new ProgramDurationSort()), 'offer_id', 'is_custom', 'clientwise_status', 'status')
            ->allowedFilters(
                [
                    AllowedFilter::exact('domain_id'),
                    AllowedFilter::custom('public_type', new PublicFilter()),
                    AllowedFilter::exact('is_custom'),
                    AllowedFilter::exact('is_accreditation'),
                    AllowedFilter::custom('duration', new ProgramFiltersDuration()),
                    AllowedFilter::exact('owner_id'),
                    AllowedFilter::exact('offer_id'),
                    AllowedFilter::custom('clientwise_status', new CommercialFilter()),
                    AllowedFilter::exact('status'),
                ]
            )
            ->orderBy('programs.updated_at', 'desc')
            ->paginate(40, ['*'], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $programs->lastPage(),
                'total_elements' => $programs->total(),

                'content' => new ProgramCollection($programs, false),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/programs/view/all/search/{searchable}/{page}",
     *     summary="Recherche parmi les programmes",
     *     tags={"Programmes"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Résultat de la recherche",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Program")}))
     *     )
     * )
     */
    public function getAllSearch(Request $request, string $searchable, int $page)
    {
        $columns = ['programs.title', 'programs.internal_code', 'commercial_offers.client'];

        $user = $request->user();
        $query = Program::query()
            ->leftJoin('program_chapters as pm', 'pm.program_id', '=', 'programs.id')
            ->leftJoin('commercial_offers', 'commercial_offers.id', '=', 'programs.offer_id')
            ->select('programs.*', 'commercial_offers.client', DB::raw('SUM(pm.hours_duration) as hours_duration'))
            ->groupBy('programs.id', 'programs.created_at', 'programs.updated_at', 'commercial_offers.client')
            ->where(function ($query) use ($user) {
                $query->where('status', ProgramStatus::from('valide'))
                    ->orWhere('owner_id', $user['id']);
            });

        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });

        $programs = QueryBuilder::for($query)
            ->defaultSort('-status')
            ->allowedSorts('title', 'updated_at', 'domain_id', AllowedSort::custom('duration', new ProgramDurationSort()), 'offer_id', 'is_custom', 'clientwise_status', 'status')
            ->allowedFilters(
                [
                    AllowedFilter::exact('domain_id'),
                    AllowedFilter::custom('public_type', new PublicFilter()),
                    AllowedFilter::exact('is_custom'),
                    AllowedFilter::exact('is_accreditation'),
                    AllowedFilter::custom('duration', new ProgramFiltersDuration()),
                    AllowedFilter::exact('owner_id'),
                    AllowedFilter::exact('offer_id'),
                    AllowedFilter::custom('clientwise_status', new CommercialFilter()),
                    AllowedFilter::exact('status'),
                ]
            )
            ->orderBy('programs.updated_at', 'desc')
            ->paginate(40, ['*'], 'page', $page);
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $programs->lastPage(),
                'total_elements' => $programs->total(),

                'content' => new ProgramCollection($programs, false),
            ]
        );
    }
}
