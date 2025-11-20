<?php

namespace App\Http\Controllers\Api\Config;

use App\Http\Controllers\Controller;
use App\Models\FieldType;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class FieldController extends Controller
{

    /**
     * @OA\Get(
     *     path="config/field_types/custom",
     *     description="Récupération des champs de la fiche produit customisable",
     *     summary="Récupération des champs de la fiche produit customisable",
     *     tags={"Products"},
     *    
     *     @OA\Response(
     *         response=201,
     *         description="Liste des champs de la fiche produit customisable",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/ProductField")}))
     *     )
     * )
     */
    // Function to get the configurable products fields
    // If you need to add a field, you can apply the order here
    // Be careful, in the frontend, elements are linked to other inputs hardcoded in front
    // So if you change the order, be careful to apply modification in the frontend
    public function getConfigurableFieldType()
    {
        $fields = FieldType::orderByRaw("
                CASE field_types.name
                WHEN 'product_custom_1' THEN 3
                WHEN 'product_custom_2' THEN 4
                WHEN 'product_custom_3' THEN 5
                WHEN 'product_custom_4' THEN 6
                WHEN 'product_custom_5' THEN 7
                WHEN 'product_custom_6' THEN 8
                WHEN 'product_custom_7' THEN 9
                WHEN 'product_custom_8' THEN 10
                WHEN 'product_custom_9' THEN 11
                WHEN 'product_custom_10' THEN 12
                END
            ")
            ->where('field_types.is_configurable', '=', true)
            ->get();


        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => $fields,
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/config/field_types/custom/update/{id}",
     *     summary="Mise à jour d'un type de champ'",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du type de champ",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="RNCP : Répertoire National des Certifications Professionnelles"),
     *             @OA\Property(property="code", type="string", example="RNCP")
     *         )
     *     ),
     *      @OA\Response(
     *         response=200,
     *         description="Champs de la fiche produit customisable",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/ProductField")}))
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
     *         description="Type de champ non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="FieldType not found")
     *         )
     *     )
     * )
     */
    // Update a custom field type
    public function updateConfigurableFieldType(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'default_content' => 'nullable|string',
            'displayed_title' => 'nullable|string',
            'max_length' => 'nullable|int',
            'is_active' => 'required | boolean'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ]);
        }

        $fieldType = FieldType::find($id);
        if (!$fieldType) {
            return response()->json([
                'status' => 404,
                'message' => 'FieldType not found',
            ]);
        }

        $requestData = $validator->validate();

        $fieldType->default_content = $requestData['default_content'];
        $fieldType->displayed_title = $requestData['displayed_title'];
        $fieldType->max_length = $requestData['max_length'];
        $fieldType->is_active = $requestData['is_active'];

        $fieldType->save();

        return response()->json([
            'status' => 200,
            'message' => 'FieldType updated successfully',
            'content' => $fieldType,
        ]);
    }


    /**
     * @OA\POST(
     *     path="/config/field_types/update/{id}",
     *     summary="Mise à jour d'un type de champ'",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du type de champ",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="RNCP : Répertoire National des Certifications Professionnelles"),
     *             @OA\Property(property="code", type="string", example="RNCP")
     *         )
     *     ),
     *      @OA\Response(
     *         response=200,
     *         description="Champs de la fiche produit customisable",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/ProductField")}))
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
     *         description="Type de champ non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="FieldType not found")
     *         )
     *     )
     * )
     */
    // Update a field type
    public function updateFieldType(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'default_content' => 'nullable|string',
            'displayed_title' => 'required|string',
            'max_length' => 'nullable|int',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ]);
        }

        $fieldType = FieldType::find($id);
        if (!$fieldType) {
            return response()->json([
                'status' => 404,
                'message' => 'FieldType not found',
            ]);
        }

        $requestData = $validator->validate();

        $fieldType->default_content = $requestData['default_content'];
        $fieldType->displayed_title = $requestData['displayed_title'];
        $fieldType->max_length = $requestData['max_length'];

        $fieldType->save();

        return response()->json([
            'status' => 200,
            'message' => 'FieldType updated successfully',
            'content' => $fieldType,
        ]);
    }
}
