<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Http\Controllers\ProductController;
use App\Models\Config;
use App\Models\Image;
use App\Models\Product;
use App\Models\Program;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Exception;
use Illuminate\Http\Request;
use Log;

/**
 * @OA\Post(
 *     path="/pdf/fiche-commerciale/{isFromProgram}",
 *     summary="Générer un pdf d'un programme",
 *     tags={"Pdf"},
 *    
 *     @OA\Response(
 *         response=201,
 *         description="Pdf généré",
 *     )
 * )
 */
class PdfFicheCommercialeController extends Controller
{
    protected $ficheCommerciale;
    protected $ficheCommercialeData;

    public function __construct(CommercialChapterController $ficheCommerciale)
    {
        $this->ficheCommerciale = $ficheCommerciale;
    }

    public function stream_pdf(Request $request)
    {

        try {
            $data = json_decode($request->getContent(), true);
            $pdf = Pdf::loadView('pdf', ['data' =>  $data]);
            $pdf->setOption(['isRemoteEnabled' => true]);

            return response()->streamDownload(function () use ($pdf) {
                echo $pdf->stream();
            }, 'name.pdf', ['Content-Type' => 'application/pdf']);
        } catch (Exception $e) {
            Log::error('PDF Generation Error: ' . $e->getMessage());
            return response()->json(['error' => $e->getMessage()], 500);
        };
    }

    public function fiche_commerciale_pdf(Request $request, bool $isFromProgram)
    {
        $datas = json_decode($request->getContent(), true);
        $this->ficheCommercialeData = $datas['fiche-commerciale'];

        $ficheContent = json_decode($this->ficheCommercialeData['json'], true);

        // Iterate through pages and replace image id by actual images
        foreach ($ficheContent['pages'] as $pageIndex => $page) {
            foreach ($page as $key => $item) {
                if (str_contains($key, 'image_source')) {
                    if (!is_int($item)) {
                        break;
                    }
                    $image = Image::find($item);
                    if ($image) {
                        // Convert image binary data to base64, ensure the data is a string first
                        $imageData = is_resource($image->image_data)
                            ? stream_get_contents($image->image_data)
                            : $image->image_data;
                        $html_data = htmlspecialchars($imageData);
                        // Convert to base64
                        $ficheContent[$pageIndex][$key] = $html_data;
                    }
                }
            }
        }


        // If the content is from program, apply transformation
        // We only get the pages and the program_id from the program
        // So we get the public and title from the program to match the program header 
        // And define a new array key as pages
        if ($isFromProgram) {
            $ficheContent['pages'] = $ficheContent;
            $program = Program::find($this->ficheCommercialeData['program_id']);
            $ficheContent['public_type'] = $program->public;
            $ficheContent['title'] = $program->title;
        }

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

        $pdf = Pdf::loadView('/pdf/pdf-fiche-commerciale/pdf_fiche_commerciale', [
            'data' => $ficheContent,
            'configData' => $configData
        ]);

        $pdf->setOption([
            'isRemoteEnabled' => true,
            'isHtml5ParserEnabled' => true,
        ]);
        $pdf->output();
        $dom_pdf = $pdf->getDomPDF();
        $canvas = $dom_pdf->get_canvas();

        $canvas->page_script('
            if ($PAGE_COUNT > 1) {
                $font = "Source Sans Pro, sans-serif, bold";
                $size = 8;
                $pageText = $PAGE_NUM . "/" . $PAGE_COUNT;
                $x = 550;
                $y = 815;
                $color = [.08, .36, .48];
                $pdf->text($x, $y, $pageText, $font, $size, $color);
            }
        ');
        return $pdf->stream();
    }
}
