<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Http\Controllers\HelperController;
use App\Http\Resources\BlockRessource;
use App\Http\Resources\CertificationRessource;
use App\Http\Resources\ModuleCollection;
use App\Http\Resources\ModuleRessource;
use App\Http\Resources\ProductRessource;
use App\Http\Resources\SkillRessource;
use App\Models\Block;
use App\Models\Certification;
use App\Models\Domain;
use App\Models\Module;
use App\Models\Product;
use App\Models\Skill;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Response;

class CsvController extends Controller
{
    public function download(string $type)
    {
        $data = [];
        switch ($type) {
            case 'modules':
                $query = Module::query();
                $modules = $query->leftJoin("domains", "modules.domain_id", "=", "domains.id")
                    ->leftJoin("sub_domains", "modules.sub_domain_id", "=", "sub_domains.id")
                    ->get(['title', 'internal_code', 'half_day_duration', 'status', 'created_at', 'updated_at', 'domains.name as domain', 'sub_domains.name as subdomain']);
                $data = $modules->toArray();
                break;
            case 'skills':
                $skills = Skill::query()
                    ->leftJoin("skill_modules", "skills.id", "=", "skill_modules.skill_id")
                    ->leftJoin("modules", "skill_modules.module_id", "=", "modules.id")
                    ->leftJoin("certifiers", "skills.certifier_id", "=", "certifiers.id")
                    ->groupBy(["skills.id", "certifiers.id"])->get([
                        "skills.title",
                        "skills.origin",
                        "skills.internal_code",
                        "skills.status",
                        "skills.external_url",
                        "certifiers.name as certifier",
                        "skills.external_end_date",
                        "skills.external_creation_date",
                        "skills.external_code",
                        "skills.created_at",
                        "skills.updated_at",
                        DB::raw("COALESCE(array_agg(DISTINCT modules.title), '{}') as modules"),
                        DB::raw("SUM(DISTINCT COALESCE(modules.half_day_duration, 0)::float)  as half_day_duration")
                    ]);
                $data = $skills->toArray();
                break;
            case "blocks":
                $blocks = Block::all();
                foreach ($blocks as $block) {
                    $blockResource = BlockRessource::make($block, false)->toArray(request());
                    unset($blockResource["order"]);
                    $data[] = $blockResource;
                }
                break;
            case 'certifications':
                $certifications = Certification::all();
                foreach ($certifications as $certification) {
                    $certificationResource = CertificationRessource::make($certification, false)->toArray(request());
                    unset($certificationResource['order']);
                    $data[] = $certificationResource;
                }
                break;
            case 'products':
                $products = Product::all();
                foreach ($products as $product) {
                    $productResource =  ProductRessource::make($product, true)->toArray(request());
                    foreach ($productResource['fields'] as $field) {
                        $productResource[$field->title] = $field->content;
                    }
                    if (is_array($productResource['funders'])) {
                        $productResource['funders'] = implode(', ', $productResource['funders']);
                    }

                    if (is_array($productResource['domain'])) {
                        $productResource['domain'] = implode(', ', $productResource['domain']);
                    }
                    $productResource['is_custom'] = $productResource['is_custom'] ? 'Vrai' : 'Faux';
                    unset($productResource['fields']);
                    unset($productResource['link_object']);
                    unset($productResource['similar_products_relation']);
                    $data[] = $productResource;
                }
                break;
        }

        // if ($data->isEmpty()) {
        //     return response()->json(['message' => 'No data found'], 404);
        // }
        $helperController = new HelperController();
        $csvFileName = $type . '_agile.csv';
        $csvFile = fopen($csvFileName, 'w');
        fwrite($csvFile, "\xEF\xBB\xBF");
        $headers = array_keys($data[0]); // Get the column headers from the first row
        foreach ($headers as $key => $value) {
            $headers[$key] = $helperController->transformTypeIntoLabel($value) ?? '';
        }
        fputcsv($csvFile, $headers, ';');
        foreach ($data as $row) {
            fputcsv($csvFile, $row, ';');
        }

        fclose($csvFile);

        // Download the CSV file
        return response()->download($csvFileName, $csvFileName, [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="' . $csvFileName . '"',
        ])->deleteFileAfterSend(true);
    }
}
