<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Api\ProductController as ApiProductController;
use App\Http\Controllers\Controller;
use App\Http\Controllers\ProductController;
use App\Models\Config;
use App\Models\Domain;
use App\Models\Image;
use App\Models\Product;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Dompdf\Dompdf;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\View;
use setasign\Fpdi\Fpdi; // Utiliser cette version, pas la TCPDF
use setasign\Fpdi\PdfReader\PdfReaderException;

class PdfProgramController extends Controller
{
    protected $programController;
    protected $productController;
    protected $programData;
    protected $programDuration;

    public function __construct(ProgramController $programController, ApiProductController $productController)
    {
        $this->programController = $programController;
        $this->productController = $productController;
    }

    /**
     * @OA\Post(
     *     path="/pdf/program",
     *     summary="Générer un pdf d'un programme",
     *     tags={"Pdf"},
     *
     *     @OA\Response(
     *         response=201,
     *         description="Pdf généré",
     *     )
     * )
     */
    public function program_pdf(Request $request)
    {
        set_time_limit(300);
        $data = json_decode($request->getContent(), true);
        $this->programData = $data['program'];
        $this->programDuration = $data['duration_form'];

        // Initialisation de l'array des sections
        $sections = [];

        $config = Config::first();

        $topCoverImage = $config->top_cover_image !== null ?  stream_get_contents($config->top_cover_image) : null;
        $bottomCoverImage = $config->bottom_cover_image !== null ?  stream_get_contents($config->bottom_cover_image) : null;
        $structure_logo = $config->structure_logo !== null ?  stream_get_contents($config->structure_logo) : null;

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
        $configData = [
            "top_cover_image" =>  $topCoverImage,
            "bottom_cover_image" =>  $bottomCoverImage,
            "structure_logo" => $structure_logo,
            "footer_lines" => [
                $config->footer_line_1,
                $config->footer_line_2,
                $config->footer_line_3,
                $config->footer_line_4,
                $config->footer_line_5
            ]
        ];

        // Créer un premier rendu pour récupérer les pages de chaque section et produit
        $pdfRender = Pdf::loadView('/pdf/pdf-program/pdf_program_render', [
            'data' => $this->programData,
            'duration' => $this->programDuration,
            'configData' => $configData,
            'domainData' => $domainData
        ]);

        $domPdfRender = $pdfRender->getDomPDF();
        $currentSection = null;

        // Configurer les callbacks pour récupérer les sections et produits
        $domPdfRender->setCallbacks([
            [
                'event' => 'begin_frame',
                'f' => function ($frame, $canvas, $fontMetrics) use (&$sections, &$currentSection) {
                    $node = $frame->get_node();

                    // Si c'est un titre H1 (section principale)
                    if ($node->hasAttributes() && $node->nodeName === "h1") {
                        $id = $node->attributes->getNamedItem("id");
                        if ($id !== null) {
                            $currentSection = $id->nodeValue;
                            $sections[$currentSection] = [
                                'page' => $canvas->get_page_number(),
                                'produits' => []
                            ];
                        }
                    }
                    // Si c'est un titre H2 (produit), ajoutez-le sous la section correspondante
                    if ($node->hasAttributes() && $node->nodeName === "h2" && isset($currentSection)) {
                        $productTitle = trim($node->textContent);
                        $sections[$currentSection]['produits'][] = [
                            'title' => $productTitle,
                            'page' => $canvas->get_page_number()
                        ];
                    }
                }
            ]
        ]);

        // Effectuer le rendu du premier PDF pour capturer les pages
        $domPdfRender->render();

        // Création du PDF principal
        $pdfPrincipal = Pdf::loadView('/pdf/pdf-program/pdf_program', [
            'data' => $this->programData,
            'duration' => $this->programDuration,
            'tocArray' => $sections,
            'configData' => $configData,
            'domainData' => $domainData
        ]);
        $pdfPrincipal->setOption(['isRemoteEnabled' => true, 'isHtml5ParserEnabled' => true]);

        // Création de la page summary
        $pdfSummary = Pdf::loadView('/pdf/pdf-program/pages/summary', [
            'data' => $this->programData,
            'duration' => $this->programDuration,
            'tocArray' => $sections,
            'configData' => $configData,
            'domainData' => $domainData
        ]);
        $pdfSummary->setOption(['isRemoteEnabled' => true, 'isHtml5ParserEnabled' => true]);

        // Générer les PDFs temporaires
        $pdfPrincipalContent = $pdfPrincipal->output();
        $pdfSummaryContent = $pdfSummary->output();

        // Créer des fichiers temporaires
        $tempPrincipal = tempnam(sys_get_temp_dir(), 'pdf_principal_') . '.pdf';
        $tempSummary = tempnam(sys_get_temp_dir(), 'pdf_summary_') . '.pdf';
        $tempFinal = tempnam(sys_get_temp_dir(), 'pdf_final_') . '.pdf';

        file_put_contents($tempPrincipal, $pdfPrincipalContent);
        file_put_contents($tempSummary, $pdfSummaryContent);

        // Fusionner avec FPDI
        $this->mergePdfWithSummaryAtPosition2($tempPrincipal, $tempSummary, $tempFinal);

        // Lire le fichier final
        $finalPdfContent = file_get_contents($tempFinal);

        // Nettoyer les fichiers temporaires
        unlink($tempPrincipal);
        unlink($tempSummary);
        unlink($tempFinal);

        // Retourner le PDF fusionné
        return response($finalPdfContent)
            ->header('Content-Type', 'application/pdf')
            ->header('Content-Disposition', 'inline; filename="program.pdf"');
    }

    private function mergePdfWithSummaryAtPosition2($pdfPrincipal, $pdfSummary, $outputPath)
    {
        $pdf = new \setasign\Fpdi\Fpdi('P', 'mm', 'A4');
        $pdf->SetMargins(10, 10, 10);
        $pdf->SetAutoPageBreak(false);

        $pageCount = $pdf->setSourceFile($pdfPrincipal);

        // Calculer le nombre total de pages qui seront dans le PDF final
        $summaryPageCount = $pdf->setSourceFile($pdfSummary);
        $totalPages = $pageCount + $summaryPageCount; // Pages principales + page summary

        $currentPageNum = 1;

        // Ajouter la première page du PDF principal
        $pdf->setSourceFile($pdfPrincipal);
        if ($pageCount >= 1) {
            $pdf->AddPage();
            $tplId = $pdf->importPage(1);
            $pdf->useTemplate($tplId);
            // Pas de numérotation sur la première page
            $currentPageNum++;
        }

        // Ajouter la page summary en position 2
        $pdf->setSourceFile($pdfSummary);
        $pdf->AddPage();
        $tplId = $pdf->importPage(1);
        $pdf->useTemplate($tplId);

        // Ajouter la pagination sur la page summary
        $this->addPaginationFooter($pdf, $currentPageNum, $totalPages);

        $currentPageNum++;
        // Ajouter le reste des pages du PDF principal (à partir de la page 2)
        $pdf->setSourceFile($pdfPrincipal);
        for ($i = 2; $i <= $pageCount; $i++) {
            $pdf->AddPage();
            $tplId = $pdf->importPage($i);
            $pdf->useTemplate($tplId);

            // Ajouter la pagination
            $this->addPaginationFooter($pdf, $currentPageNum, $totalPages);

            $currentPageNum++;
        }

        $pdf->Output('F', $outputPath);
    }

    /* Handle pagination position and style*/
    private function addPaginationFooter($pdf, $currentPageNum, $totalPages)
    {
        // Solution 3: Multiple positioning attempts
        $pdf->SetFont('Arial', '', 8);
        $pdf->SetTextColor(20, 92, 122);

        // Try different Y positions to find the maximum allowable
        $y_position = 289; // From most extreme to conservative
        $pdf->SetXY(190, $y_position);
        $pdf->Cell(0, 0, $currentPageNum . '/' . $totalPages, 0, 0, 'R');
    }

    /**
     * @OA\Post(
     *     path="/pdf/cover",
     *     summary="Générer un pdf d'une couverture",
     *     tags={"Pdf Programme"},
     *
     *     @OA\Response(
     *         response=201,
     *         description="Pdf généré",
     *     )
     * )
     */
    public function cover_pdf(Request $request)
    {
        $data = json_decode($request->getContent(), true);

        $this->programData = $data['cover'];

        $pdf = Pdf::loadView('/pdf/pdf-front-cover/pdf-front-cover', ['data' => $this->programData]);

        $pdf->setOption([
            'isRemoteEnabled' => true,
            'isHtml5ParserEnabled' => true,
        ]);

        $pdf->output();

        return $pdf->stream();
    }

    /**
     * @OA\Post(
     *     path="/pdf/duration",
     *     summary="Générer un pdf d'un sommaire des durées",
     *     tags={"Pdf Programme"},
     *
     *     @OA\Response(
     *         response=201,
     *         description="Pdf généré",
     *     )
     * )
     */
    public function duration_pdf(Request $request)
    {
        $data = json_decode($request->getContent(), true);
        $this->programData = $data['duration'];

        $pdf = Pdf::loadView('/pdf/pdf-duration-summary/pdf-duration-summary', ['data' => $this->programData]);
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
