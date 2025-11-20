<?php

namespace App\Http\Controllers\Api\Config;

use App\Http\Controllers\Controller;
use App\Http\Resources\DomainCollection;
use App\Http\Resources\DomainRessource;
use App\Models\Domain;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Intervention\Image\Laravel\Facades\Image;

class DomainController extends Controller
{
    /**
     * @OA\Get(
     *     path="/config/domains",
     *     summary="Liste des domaines de formation",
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
     *                     @OA\Property(property="name", type="string", example="Technologie"),
     *                     @OA\Property(property="code", type="string", example="T")
     *                 )
     *             )
     *         )
     *     )
     * )
     */

    public function getDomains()
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new DomainCollection(Domain::all()),
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/config/domains",
     *     summary="Création d'un domaine",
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
     *         description="Domaine créé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=201),
     *             @OA\Property(property="message", type="string", example="Domain created successfully"),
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
    public function createDomain(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'code' => 'required|string|max:50',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ]);
        }

        $domain = new Domain();
        $domain->name = $request->input('name');
        $domain->code = $request->input('code');
        $domain->save();

        return response()->json([
            'status' => 201,
            'message' => 'Domain created successfully',
            'content' => new DomainRessource($domain),
        ]);
    }

    /**
     * @OA\POST(
     *     path="/config/domains/{id}",
     *     summary="Mise à jour d'un domaine",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du domaine",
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
     *         description="Domaine mis à jour",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Domain updated successfully"),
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
     *         description="Domaine non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Domain not found")
     *         )
     *     )
     * )
     */
    // Update a domain
    public function updateDomain(Request $request, Domain $domain)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'nullable|string|max:255',
            'code' => 'nullable|string|max:50',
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

        if (!$domain) {
            return response()->json([
                'status' => 404,
                'message' => 'Domain not found',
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

            $domain->logo = $image;
        }

        $domain->name = $requestData['name'] ?? $domain->name;
        $domain->code = $requestData['code'] ?? $domain->code;

        $domain->save();

        return response()->json([
            'status' => 200,
            'message' => 'Domain updated successfully',
            'content' => new DomainRessource(Domain::get()->where('id', '=', $domain->id)->first()),
        ]);
    }

    /**
     * @OA\Delete(
     *     path="/config/domains/delete/{id}",
     *     summary="Suppression d'un domain",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du domain",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Domain supprimé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Domain deleted successfully")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Domain non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Domain not found")
     *         )
     *     ),
     *     @OA\Response(
     *         response=409,
     *         description="Conflit - Domain utilisé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=409),
     *             @OA\Property(property="message", type="string", example="Cannot delete domain: it is being used")
     *         )
     *     )
     * )
     */
    public function deleteDomain($id)
    {
        $domain = Domain::find($id);

        if (!$domain) {
            return response()->json([
                'status' => 404,
                'message' => 'Domain not found',
            ]);
        }

        try {
            $domain->delete();

            return response()->json([
                'status' => 200,
                'message' => 'Domain deleted successfully',
            ]);
        } catch (\Exception $e) {
            // Gestion des erreurs de contrainte de clé étrangère
            if (str_contains($e->getMessage(), 'foreign key constraint')) {
                return response()->json([
                    'status' => 409,
                    'message' => 'Cannot delete domain: it is being used',
                ]);
            }

            return response()->json([
                'status' => 500,
                'message' => 'An error occurred while deleting the domain',
            ]);
        }
    }
}
