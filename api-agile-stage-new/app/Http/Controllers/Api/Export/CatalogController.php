<?php

namespace App\Http\Controllers\Api\Export;

use App\Enums\ProductStatus;
use App\Http\Controllers\Controller;
use App\Models\Block;
use App\Models\Formation;
use App\Models\Module;
use App\Models\Skill;
use Illuminate\Support\Facades\DB;
use ZipArchive;

class CatalogController extends Controller
{
    protected const FILES = [
        'Blocs.csv' => 'getBlocs',
        'Competence.csv' => 'getSkills',
        'Matiere.csv' => 'getModules',
        'Formation.csv' => 'getProducts',
        'PlanDeFormation.csv' => 'getProductModules',
    ];

    /**
     * @OA\Get(
     *     path="/export/catalog/zip",
     *     tags={"Export"},
     *     summary="Download the catalog zip file",
     *     operationId="ExportCatalogZip",
     *     security={{"bearerAuth":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\MediaType(
     *             mediaType="application/zip",
     *             @OA\Schema(type="string", format="binary")
     *         )
     *     ),
     * )
     */
    public function zip()
    {
        try {
            // Générer le fichier ZIP
            $zipFilePath = $this->generateZip(storage_path('app/temp_zip'));
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Erreur lors de la génération du fichier ZIP: ' . $e->getMessage()
            ], 500);
        }

        // Retourner le ZIP comme réponse téléchargeable
        return response()->download($zipFilePath)
            ->deleteFileAfterSend(true);
    }


    protected static function getBlocs()
    {
        $data = [];

        $blockIds = self::getProductQuery()->WithLinkedData()
            ->distinct()
            ->pluck('block_skills.block_id');

        $blocs = Block::whereIn('id', $blockIds)
            ->get();

        foreach ($blocs as $bloc) {
            $data[] = [
                'Identifiant unique' => $bloc->id,
                'Identifiant externe' => $bloc->internal_code,
                'Nom' => $bloc->title,
                'Abrege' => $bloc->external_code,
            ];
        }

        return $data;
    }

    protected static function getSkills()
    {
        $data = [];

        $blockSkills = self::getProductQuery()->WithLinkedData()
            ->distinct()
            ->pluck('block_skills.skill_id', 'block_skills.block_id');

        $skills = Skill::whereIn('id', $blockSkills)->get();

        foreach ($blockSkills as $blockId => $skillId) {

            $skill = $skills->find($skillId);

            $data[] = [
                'Identifiant unique' => $skillId,
                'Identifiant externe' => $skill->internal_code ?? null,
                'Identifiant bloc' => $blockId,
                'Nom' => $skill->title ?? null,
                'Abrege' => $skill->external_code ?? null,
            ];
        }

        return $data;
    }

    protected static function getModules()
    {
        $data = [];

        $moduleIds = self::getProductQuery()->WithLinkedData()
            ->distinct()
            ->pluck('modules.id');

        $modules = \App\Models\Module::whereIn('id', $moduleIds)
            ->get();

        foreach ($modules as $module) {
            $data[] = [
                'Identifiant unique' => $module->id,
                'Identifiant externe' => $module->internal_code,
                'Identifiant type de matière' => 18,
                'Type d\'heure' => 1,
                'Nom' => $module->title,
                'Abrege' => $module->internal_code,
                'est action' => 0,
                'est aggrément' => 0,
                'est ccf' => 1,
                'est note' => 1,
                'est recrutement' => 0,
                'est planning' => 1,
                'compte général' => null,
                'compte service' => null,
                'compte analytique' => null,
            ];
        }

        return $data;
    }

    protected static function getProducts()
    {
        $data = [];

        $products = self::getProductQuery()->with([
            'formation',
            'price',
            'price_type',
            'formation.element.certification',
        ])->get();

        foreach ($products as $product) {
            $formation = $product->formation;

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

            $data[] = [
                'Identifiant unique' => $product->id,
                'Identifiant externe' => $product->internal_code,
                'Nom' => $product->short_title,
                'Abrege' => $product->internal_code,
                'Etendu' => $product->title,
                'Secteur d\'activité' => 6,
                'Diplome prépraré' => 19,
                'Durée heures' => $duration,
                'Prix de vente' => ($product->price?->amount/100) ?? null,
                'Unité de facturation' => $product->price_type?->is_for_group ? 'G' : 'A',
                'Ensemble financé' => call_user_func(function () use ($product) {
                    if ($product->price_type?->is_daily) {
                        return 'JC';
                    }
                    if ($product->price_type?->is_hourly) {
                        return 'HE';
                    }
                    if ($product->price_type?->is_fixed_price) {
                        return 'F';
                    }
                    return null;
                }),
                'Nomenclature RNCP' => $formation?->element?->certification?->external_code ?? null,
                'Formation longue' => $formation?->is_long_formation ? '1' : '0',
                'Formation continue' => ($formation?->publicTypes()->first()?->name == 'FC') ? '1' : '0',
            ];
        }

        return $data;
    }

    protected static function getProductModules()
    {
        $data = [];

        $productModules = self::getProductQuery()
            ->WithLinkedData()
            ->leftJoin('product_prices', 'product_prices.product_id', '=', 'products.id')
            ->select([
                'products.id as product_id',
                'modules.id as module_id',
                'modules.quarter_day_duration',
                'modules.hours_duration',
                'product_prices.amount as price_amount',
            ])
            ->distinct()
            ->whereNotNull('modules.id')
            ->get();

        foreach ($productModules as $item) {
            $duration = ($item->quarter_day_duration * 1.75) + $item->hours_duration;

            $data[] = [
                'Identifiant unique de la formation' => $item->product_id,
                'Identifiant unique de la matière' => $item->module_id,
                'Temps en minutes' => $duration * 60 ?? 0,
                'Prix de vente' => ($item->price_amount/100) ?? null,
            ];
        }

        return $data;
    }


    private static function getProductQuery()
    {
        return \App\Models\Product::where('products.status', ProductStatus::publie)
            ->whereHas('exports', function ($query) {
                $query->where('exports.name', 'YPareo');
            });
    }

    private function generateZip() : string
    {
        $zipFilePath = $this->getZipFilePath();

        $zip = new ZipArchive;
        if (!$zip->open($zipFilePath, ZipArchive::CREATE)) {
            throw new \Exception('opening zip file failed ' . $zipFilePath);
        }

        foreach (self::FILES as $filename => $dataProvider) {
            $data = self::$dataProvider();
            $zip->addFromString($filename, $this->makeCsv($data));
        }
        $zip->close();

        return $zipFilePath;
    }

    private function makeCsv($data=[]) : string
    {
        if (empty($data)) {
            return '';
        }
        $fp = fopen('php://temp', 'r+');
        fwrite($fp, "\xEF\xBB\xBF");
        fputcsv($fp, array_keys($data[0]), ';');
        foreach ($data as $row) {
            fputcsv($fp, $row, ';');
        }
        rewind($fp);
        $csv = stream_get_contents($fp);
        fclose($fp);

        return $csv;
    }

    private function getZipFilePath() : string
    {
        $tempPath = storage_path('app/temp_zip');
        if (!is_dir($tempPath)) {
            mkdir($tempPath, 0777, true);
        }
        return $tempPath . '/export_' . time() . '.zip';
    }

}
