<?php

namespace App\Http\Controllers\Api\Config;

use App\Http\Controllers\Controller;
use App\Http\Resources\GlobalConfigRessource;
use App\Models\Config;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Intervention\Image\Laravel\Facades\Image;

class ConfigController extends Controller
{


    /**
     * @OA\Get(
     *     path="/config/global",
     *     summary="Liste de la config",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des domaines",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="Formation")

     *                 )
     *             )
     *         )
     *     )
     * )
     */

    public function getConfig()
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' =>  new GlobalConfigRessource(Config::first()),
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/config/global/update",
     *     summary="Mise à jour de la configuration globale",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du financeur",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="CPF")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Financeur mis à jour",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Funder updated successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=1),
     *                 @OA\Property(property="name", type="string", example="CPF")
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Validation échouée",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=400),
     *             @OA\Property(property="message", type="string", example="Validation failed"),
     *             @OA\Property(property="errors", type="object")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Financeur non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Funder not found")
     *         )
     *     )
     * )
     */

    public function updateConfig(Request $request)
    {


        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];


        $validator = Validator::make($request->all(), [
            'formData' => 'nullable|json',
        ],  $messages);

        $config = Config::first();

        if ($validator->fails() || $config == null) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        };
        $requestData = $validator->validate();

        // Add the image to the database
        foreach ($request->file() as $index => $file) {
            if (!$file->isValid() || $file->isExecutable() || !in_array($file->getMimeType(), ['image/png', 'image/jpeg', 'image/jpg', 'image/svg+xml', 'image/webp'])) {
                return response()->json([
                    'status' => 400,
                    'message' => "Invalid file upload."
                ], 400);
            }
            $image = Image::read($file)
                ->encode()->toDataUri(); // Dedicated function to apply transform and store image in db

            $config->$index = $image;
        }


        // Add the string element if exist
        if (isset($requestData['formData']) && !empty($requestData['formData'])) {
            $formData = $requestData['formData'];
            $parsedElement = json_decode($formData, associative: true);
            foreach ($parsedElement as $key => $element) {
                $config->$key = $element;
            }
        }

        $config->save();


        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' =>  new GlobalConfigRessource(Config::first()),
            ]
        );
    }
}
