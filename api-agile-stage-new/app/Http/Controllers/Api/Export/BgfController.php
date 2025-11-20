<?php

namespace App\Http\Controllers\Api\Export;

use App\Enums\ProductStatus;
use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Services\Export\BGF\ProductXlsGenerator;

class BgfController extends Controller
{
    private const FILE_NAME = 'fiches-diplomes.xlsx';

    /**
     * @OA\Get(
     *     path="/export/bgf/products",
     *     tags={"Export"},
     *     summary="Export BGF products",
     *     operationId="ExportBgfProducts",
     *     security={{"bearerAuth":{}}},
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\MediaType(
     *             mediaType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
     *             @OA\Schema(type="string", format="binary")
     *         )
     *     ),
     * )
     */
    public function products()
    {
        $query = Product::with([
            'public_type',
            'fields',
            'formation',
            'formation.domain',
            'formation.sites',
            'formation.element',
            'formation.element.certification',
            'formation.element.certification.blocks',
            'formation.element.certification.blocks.skills',
            'formation.element.block',
            'formation.element.block.skills',
            'formation.element.skill',
            'fields'
        ])->where('status', ProductStatus::publie)
            ->whereHas('exports', function ($query) {
                $query->where('exports.name', 'Site web');
            })
            ->orderBy('id');

        return response()->streamDownload(function () use ($query) {
            $generator = new ProductXlsGenerator($query);
            $generator->generate(self::FILE_NAME);
        }, self::FILE_NAME, [
            'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        ]);
    }

}
