<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SearchController extends Controller
{
    public function fullTextSearch(string $tableToSearch, string $searchTerm, int $page)
    {
        $columns = [
            'products' => ['title', 'short_title', 'internal_code'],
        ];

        if (!isset($columns[$tableToSearch])) {
            dd('une erreur');
        }

        // Build dynamic column selection
        $selectedColumns = implode(', ', $columns[$tableToSearch]);
        $perPage = 40;

        // Build dynamic to_tsvector() content for full-text search
        $tsVectorColumns = array_map(fn($col) => "coalesce($col, '')", $columns[$tableToSearch]);
        $tsVectorString = "to_tsvector('french', " . implode(" || ' ' || ", $tsVectorColumns) . ")";

        // Full-text search term with prefix matching
        $tsQuerySearchTerm = $searchTerm . ':*'; // Prefix search for full-text

        // Dynamically build the pg_trgm conditions for fuzzy matching
        $pgTrgmConditions = array_map(fn($col) => "$col % ?", $columns[$tableToSearch]);
        $pgTrgmString = implode(' OR ', $pgTrgmConditions);

        // Build the search query
        $query = DB::table($tableToSearch)
            ->selectRaw("$selectedColumns, ts_rank($tsVectorString, to_tsquery('french', ?)) as rank", [$tsQuerySearchTerm])
            ->whereRaw(
                "($tsVectorString @@ to_tsquery('french', ?)) 
                OR ($pgTrgmString)",
                array_merge(
                    [$searchTerm],
                    array_fill(0, count($columns[$tableToSearch]), $searchTerm . ':*') // Prefix search for trigram as well
                )
            )
            ->orderBy('rank', 'desc');
        // ->paginate($perPage, page: $page);

        dd($query->toSql(), $query->getBindings(), $query->paginate(10, 1));
    }
}
