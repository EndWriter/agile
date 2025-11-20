<?php

namespace App\Http\Controllers\Api\Export;

use App\Enums\ProductStatus;
use App\Http\Controllers\Controller;
use App\Models\Formation;
use App\Models\Module;
use Illuminate\Support\Facades\DB;

class InterController extends Controller
{
    /**
     * @OA\Get(
     *     path="/export/inter/csv",
     *     tags={"Export"},
     *     summary="Export Inter products as CSV file",
     *     operationId="ExportInterProducts",
     *     security={{"bearerAuth":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\MediaType(
     *          mediaType="text/csv",
     *          @OA\Schema(type="string", format="binary")
     *         )
     *     ),
     * )
     */
    public function csv()
    {
        return response()->streamDownload(function (){

            $query = self::getProductQuery()
                ->with([
                    'formation',
                    'fields'
                ])
                ->orderBy('id');

            $data = self::makeData($query->get());
            $this->generate($data);

        }, 'export-inter.csv');

    }

    protected static function getProductQuery()
    {
        return \App\Models\Product::where('products.status', ProductStatus::publie)
            ->whereHas('exports', function ($query) {
                $query->where('exports.name', 'Inter');
            });
    }

    protected static function makeData($products)
    {
        $data = [];
        foreach ($products as $product) {
            $formation = $product->formation;

            $fields = array_merge(
                $formation->fields->pluck('content', 'name')->toArray(),
                $product->fields->pluck('content', 'name')->toArray()
            );

            $getField = function ($name) use ($fields) {
                return strip_tags($fields[$name] ?? null);
            };

            $subQuery = Formation::withLinkedData()
                ->where('formations.id', $formation?->id)
                ->distinct()
                ->select('modules.id');

            $sums = Module::select(DB::raw("sum(quarter_day_duration) as total_quarter, sum(hours_duration) as total_hours"))
                ->joinSub($subQuery, 'formation_modules', function ($join) {
                    $join->on('modules.id', '=', 'formation_modules.id');
                })
                ->first();

            $duration = ($sums->total_quarter * 1.75) + $sums->total_hours;

            $sites = $formation->sites
                ->where('is_administrating_site', false)
                ->pluck('name')->toArray();

            $line = [
                'Nom de la formation' => $product->title,
                'Public concerné' => $product->public_type?->name ?? null,
                'Code produit' => $product->internal_code,
                'Objectifs de la formation' => $getField('formation_long_objectives'),
                'Programme de la formation' => $getField('formation_long_program'),
                'Méthodes mobilisées' => $getField('formation_long_method'),
                'Durée de la formation (en heures)' => $duration,
                'Durée de la formation (en texte)' => $getField('formation_duration'),
                'Rythme de la formation (texte)' => $getField('formation_training_pace'),
                'Handicap' => $getField('formation_handicap'),
                'Modalités d’évaluation' => $getField('formation_long_evaluation'),
                'Validation' => $getField('formation_validation'),
                'Prix de vente HT' => $product->price?->amount / 100 ?? null,
                'Domaine' => $formation->domain?->name ?? null,
                'Email de contact' => $getField('product_contacts'),
                'Lieu(x) de formation' => implode(' / ', $sites),
                'Prérequis' => $getField('product_prerequisites'),
            ];

            for($date = 1; $date <= 20; $date++) {
                $line['Date ' . $date] = null;
            }

            $data[] = $line;
        }

        return $data;
    }

    protected function generate($data=[])
    {
        $fp = fopen('php://output', 'w');
        // Write UTF-8 BOM
        fwrite($fp, "\xEF\xBB\xBF" . chr(0xEF) . chr(0xBB) . chr(0xBF));
        fputcsv($fp, array_keys($data[0]), ';');
        foreach ($data as $row) {
            fputcsv($fp, $row, ';');
        }
        fclose($fp);
    }
}
