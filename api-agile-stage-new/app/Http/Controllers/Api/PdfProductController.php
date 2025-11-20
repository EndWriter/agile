<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Controllers\HelperController;
use App\Models\Config;
use App\Models\Domain;
use App\Models\Image;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Illuminate\Http\Request;

/**
 * @OA\Post(
 *     path="/pdf/product",
 *     summary="Générer un pdf d'un produit",
 *     tags={"Pdf"},
 *    
 *     @OA\Response(
 *         response=201,
 *         description="Pdf généré",
 *     )
 * )
 */
class PdfProductController extends Controller
{
    protected $productController;

    public function __construct(ProductController $productController)
    {
        $this->productController = $productController;
    }

    protected $productData;
    protected $productDuration;

    public function product_pdf(Request $request)
    {
        $data = json_decode($request->getContent(), true);
        $this->productData = $data['product'];
        $this->productDuration = $data['duration_form'];

        $config = Config::first();

        $configData = [
            "footer_lines" => [
                $config->footer_line_1,
                $config->footer_line_2,
                $config->footer_line_3,
                $config->footer_line_4,
                $config->footer_line_5
            ]
        ];
        
        $domains = Domain::all();

        $domainData = [];

        foreach($domains as $domain) {
            $domainData[$domain->name] = [
                'name' => $domain->name,
                'code' => $domain->code,
                'logo' => null
            ];
            
            if ($domain->logo !== null) {
                if ($domain->logo) {
                    $domainData[$domain->name]['logo'] = stream_get_contents($domain->logo);
                }
            }
        }

        $pdf = Pdf::loadView('/pdf/pdf-product/pdf_product', [
            'data' => $this->productData,
            'duration' => $this->productDuration,
            'configData' => $configData,
            'domainData' => $domainData
        ]);

        $pdf->setOption(['isRemoteEnabled' => true, 'isHtml5ParserEnabled' => true]);

        // Générer le PDF final
        $domPdf = $pdf->getDomPDF();
        $domPdf->render();

        // Ajout du script de page en bas pour la pagination
        $canvas = $domPdf->get_canvas();
        $canvas->page_script('
            if ($PAGE_COUNT > 1) {
                if ($PAGE_NUM > 1) {
                    $font = "Source Sans Pro, sans-serif, bold";
                    $size = 8;
                    $pageText = $PAGE_NUM . "/" . $PAGE_COUNT;
                    $x = 550;
                    $y = 815;
                    $color = [.08, .36, .48];
                    $pdf->text($x, $y, $pageText, $font, $size, $color);
                }
            }
        ');

        // Retourner le PDF pour affichage
        return $pdf->stream();
    }
}
