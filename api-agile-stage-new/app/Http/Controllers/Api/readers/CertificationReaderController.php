<?php

namespace App\Http\Controllers\Api\readers;

use App\Filters\CertificationTypeFilter;
use App\Filters\CertifierFilter;
use App\Http\Controllers\Controller;
use App\Http\Resources\BlockCollection;
use App\Http\Resources\BlockRessource;
use App\Http\Resources\CertificationCollection;
use App\Http\Resources\CertificationRessource;
use App\Models\Block;
use App\Models\Certification;
use App\Sorts\CertificationStatusSort;
use App\Sorts\CertifierSort;
use DB;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\QueryBuilder;



class CertificationReaderController extends Controller
{
    public function get(Certification $certification)
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new CertificationRessource($certification, true),
            ]
        );
    }

    public function getAll(int $page)
    {
        $query = Certification::withLinkedData();

        $certifications = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new CertificationStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                AllowedSort::custom("certifier", new CertifierSort()),
                AllowedSort::custom("status", new CertificationStatusSort()),
            )
            ->allowedFilters([
                'status',
                'public_type',
                AllowedFilter::custom('certif_type', new CertificationTypeFilter()),
                AllowedFilter::custom('certifiers', new CertifierFilter()),

                ])->groupBy('certifications.id')
            ->orderBy('certifications.updated_at', 'desc')
            ->paginate(40, ['certifications.*'], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $certifications->lastPage(),
                'total_elements' => $certifications->total(),

                'content' => new CertificationCollection($certifications, false),
            ]
        );
    }

    public function getAllSearch(string $searchable, int $page)
    {
        $columns = ['certifications.title',  'certifications.internal_code', 'certifications.external_code', 'certifications.origin', 'certifiers.name', 'certification_types.name'];

        $query = Certification::withLinkedData();

        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });
        $certifications = QueryBuilder::for($query)
            ->defaultSort(AllowedSort::custom("status", new CertificationStatusSort()))
            ->allowedSorts(
                'title',
                'updated_at',
                AllowedSort::custom("certifier", new CertifierSort()),
                AllowedSort::custom("status", new CertificationStatusSort()),
            )
            ->allowedFilters([
                'status',
                'public_type',
                AllowedFilter::custom('certif_type', new CertificationTypeFilter()),
                AllowedFilter::custom('certifiers', new CertifierFilter()),

            ])->groupBy('certifications.id')
            ->orderBy('certifications.updated_at', 'desc')

            ->paginate(40, ['certifications.*'], 'page', $page);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' =>  $certifications->lastPage(),
                'total_elements' => $certifications->total(),

                'content' => new CertificationCollection($certifications, false),
            ]
        );
    }
}
