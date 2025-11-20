<?php

namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;


use App\Http\Resources\ProductRessource;
use App\Models\Certification;
use App\Models\Product;
use Barryvdh\DomPDF\Facade\Pdf;
use Symfony\Component\HttpFoundation\JsonResponse;
// use Spatie\Browsershot\Browsershot;
// use Spatie\LaravelPdf\Facades\Pdf;

use Illuminate\Http\Request;
use Log;

class PdfController extends Controller
{
  protected $productController;

  public function __construct(ProductController $productController)
  {
      $this->productController = $productController;
  }

  public function stream_pdf (Request $request) {
      
    try{
          $data = json_decode($request->getContent(), true); 
          $pdf = Pdf::loadView('pdf', ['data' =>  $data]);
          $pdf->setOption(['isRemoteEnabled' => true]);
      // Browsershot::url("../../resources/views/pdf.blade.php")
      // ->timeout(60) // Augmentez le délai à 60 secondes
      // ->save("../../resources/views/pdf.blade.php");
      // return Pdf::view('pdf', ['data' => $data]);

      return response()->streamDownload(function () use ($pdf) {
        echo $pdf->stream();
        }, 'name.pdf', ['Content-Type' => 'application/pdf']);
        
      } catch (\Exception $e) {
          Log::error('PDF Generation Error: ' . $e->getMessage());
          return response()->json(['error' => $e->getMessage()], 500);
      };
  }

  protected $productData;
  protected $certificationData;

  public function get_product_by_id($productId)
  {
    $product = Product::find($productId);
    $productData = $this->productController->get($product);
    return $productData;
  }

  public function get_certification_by_id($certificationId) {
    $certification = Certification::find($certificationId);
    $certificationData = $this->productController->get($certification);
    return $certificationData;
  }
  
  public function loadProductData() {
    if (!$this->productData) {
        $response = $this->get_product_by_id(6);
        $jsonContent = $response->getContent();
        $this->productData = json_decode($jsonContent, true)['content']['data'] ?? [];
    }
  }

  public function getDataByKey($key)
  {
    $this->loadProductData();
    return $this->productData[$key] ?? null;
  }

  public function getFieldContent($fieldType)
  {
    $this->loadProductData();
    foreach ($this->productData['fields'] ?? [] as $field) {
        if ($field['field_type'] === $fieldType) {
            return $field['content'];
        }
    }
    return null;
  }

  public function product_view_pdf()
  {
    $types = [
        'long_objectives' => "Objectifs",
        'long_program' => "Programme",
        'long_method' => "Méthode mobilisée",
        'access' => "Modalité d'accès",
        'public' => "Public",
        'long_prerequisites' => "Prérequis",
        'handicap' => "Handicap",
        'price' => "Coût de la formation",
        'long_evaluation' => "Modalités d'évaluation",
        'duration' => "Durée",
        'validation' => "Validation"
    ];

    $main_title = $this->getDataByKey('title');
    $last_modif = $this->getDataByKey('last_modif');
    $internal_code = $this->getDataByKey('internal_code');

    $cadres = [
        "main_title" => $main_title,
        "last_modif" => $last_modif,
        "internal_code" => $internal_code,
        "field" => []
    ];

    foreach ($types as $type => $title) {
        $content = $this->getFieldContent($type);
        $cadreContent = is_array($content) ? ["content" => $content] : ["content" => $content ?? null];
        $cadres["field"][] = [
            "cadre_title" => $title,
            "cadre_texte" => $cadreContent,
            "field_type" => $type,
        ];
    }

    $linkObject = $this->getDataByKey('link_object');
    if ($linkObject && isset($linkObject['data'])) {
        $cadres['link_object'] = [
            'title' => $linkObject['data']['title'],
            'certifier' => $linkObject['data']['certifier'],
            'external_url' => $linkObject['data']['external_url'],
            'blocks' => []
        ];

        foreach ($linkObject['data']['blocks'] as $block) {
            $blockData = $block['data'];
            $blockEntry = [
                'title' => $blockData['title'],
                'certifier' => $blockData['certifier'],
                'skills' => []
            ];

            foreach ($blockData['skills'] as $skill) {
                $skillData = $skill['data'];
                $skillEntry = [
                    'title' => $skillData['title'],
                    'modules' => []
                ];
                foreach ($skillData['modules'] as $module) {
                    $moduleData = $module['data'];
                    $skillEntry['modules'][] = [
                        'title' => $moduleData['title'],
                        'duration' => $moduleData['half_day_duration'],
                        'status' => $moduleData['status']
                    ];
                }

                $blockEntry['skills'][] = $skillEntry;
            }

            $cadres['link_object']['blocks'][] = $blockEntry;
        }
    }
    // Préparation des données pour la vue PDF
    $data = ['cadres' => $cadres];

    // Chargement de la vue PDF et génération
    $pdf = Pdf::loadView('pdf_product_view', $data);
    $pdf->setOption(['isRemoteEnabled' => true, 'isHtml5ParserEnabled' => true]);

    // Retour du flux PDF
    return $pdf->stream();    
}

}