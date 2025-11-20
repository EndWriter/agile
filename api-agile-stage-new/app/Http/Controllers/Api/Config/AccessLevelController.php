<?php

namespace App\Http\Controllers\Api\Config;

use App\Http\Controllers\Controller;
use App\Http\Resources\AccessLevelCollection;
use App\Http\Resources\AccessLevelRessource;
use App\Models\AccessLevel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Intervention\Image\Laravel\Facades\Image;

class AccessLevelController extends Controller
{
    /**
     * @OA\Get(
     *     path="/config/accessLevels",
     *     summary="Liste des accessLeveles de formation",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des accessLeveles",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="Technologie"),
     *                     @OA\Property(property="code", type="string", example="T")
     *                 )
     *             )
     *         )
     *     )
     * )
     */

    public function getAccessLevels()
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new AccessLevelCollection(AccessLevel::all()),
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/config/accessLevels",
     *     summary="Création d'un accessLevele",
     *     tags={"Config"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="Numérique"),
     *             @OA\Property(property="code", type="string", example="NUM")
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="AccessLevele créé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=201),
     *             @OA\Property(property="message", type="string", example="AccessLevel created successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=3),
     *                 @OA\Property(property="name", type="string", example="Numérique"),
     *                 @OA\Property(property="code", type="string", example="NUM")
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
     *     )
     * )
     */
    public function createAccessLevel(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ]);
        }

        $accessLevel = new AccessLevel();
        $accessLevel->name = $request->input('name');
        $accessLevel->code = $request->input('code');
        $accessLevel->save();

        return response()->json([
            'status' => 201,
            'message' => 'AccessLevel created successfully',
            'content' => new AccessLevelRessource($accessLevel),
        ]);
    }

    /**
     * @OA\POST(
     *     path="/config/accessLevels/{id}",
     *     summary="Mise à jour d'un accessLevele",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du accessLevele",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="Bureautique"),
     *             @OA\Property(property="code", type="string", example="BUR")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="AccessLevele mis à jour",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="AccessLevel updated successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=5),
     *                 @OA\Property(property="name", type="string", example="Bureautique"),
     *                 @OA\Property(property="code", type="string", example="BUR")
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
     *         description="AccessLevele non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="AccessLevel not found")
     *         )
     *     )
     * )
     */
    // Update a accessLevel
    public function updateAccessLevel(Request $request, AccessLevel $accessLevel)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'nullable|string|max:255',
            'formData' => 'nullable|array'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ]);
        }

        $requestData = $validator->validate();

        if (!$accessLevel) {
            return response()->json([
                'status' => 404,
                'message' => 'AccessLevel not found',
            ]);
        }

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

            $accessLevel->logo = $image;
        }

        $accessLevel->name = $requestData['name'] ?? $accessLevel->name;
        $accessLevel->code = $requestData['code'] ?? $accessLevel->code;

        $accessLevel->save();

        return response()->json([
            'status' => 200,
            'message' => 'AccessLevel updated successfully',
            'content' => new AccessLevelRessource(AccessLevel::get()->where('id', '=', $accessLevel->id)->first()),
        ]);
    }

    /**
     * @OA\Delete(
     *     path="/config/accessLevels/delete/{id}",
     *     summary="Suppression d'un accessLevel",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du accessLevel",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="AccessLevel supprimé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="AccessLevel deleted successfully")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="AccessLevel non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="AccessLevel not found")
     *         )
     *     ),
     *     @OA\Response(
     *         response=409,
     *         description="Conflit - AccessLevel utilisé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=409),
     *             @OA\Property(property="message", type="string", example="Cannot delete accessLevel: it is being used")
     *         )
     *     )
     * )
     */
    public function deleteAccessLevel($id)
    {
        $accessLevel = AccessLevel::find($id);

        if (!$accessLevel) {
            return response()->json([
                'status' => 404,
                'message' => 'AccessLevel not found',
            ]);
        }

        try {
            $accessLevel->delete();

            return response()->json([
                'status' => 200,
                'message' => 'AccessLevel deleted successfully',
            ]);
        } catch (\Exception $e) {
            // Gestion des erreurs de contrainte de clé étrangère
            if (str_contains($e->getMessage(), 'foreign key constraint')) {
                return response()->json([
                    'status' => 409,
                    'message' => 'Cannot delete accessLevel: it is being used',
                ]);
            }

            return response()->json([
                'status' => 500,
                'message' => 'An error occurred while deleting the accessLevel',
            ]);
        }
    }
}
