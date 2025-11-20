<?php

namespace App\Http\Controllers\Api\Config;

use App\Http\Controllers\Controller;
use App\Models\SubDomain;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SubDomainController extends Controller
{

    /**
     * @OA\Get(
     *     path="/config/sub_domains",
     *     summary="Liste des sous domaines",
     *     tags={"Config"},
     *      @OA\Response(
     *         response=200,
     *         description="Liste des sous domaines",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=3),
     *                     @OA\Property(property="name", type="string", example="Langues"),
     *                     @OA\Property(property="code", type="string", example="C")
     *                 )
     *             )
     *         )
     *     )
     * )
     */

    public function getSubDomains()
    {
        $subDomains = SubDomain::all();
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => $subDomains
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/config/sub_domains/create",
     *     summary="Création d'un sous-domaine",
     *     tags={"Config"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="Intelligence Artificielle"),
     *             @OA\Property(property="code", type="string", example="IA")
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Sous-domaine créé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=201),
     *             @OA\Property(property="message", type="string", example="SubDomain created successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=7),
     *                 @OA\Property(property="name", type="string", example="Intelligence Artificielle"),
     *                 @OA\Property(property="code", type="string", example="IA")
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
    public function createSubDomain(Request $request)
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

        $subDomain = new SubDomain();
        $subDomain->name = $request->input('name');
        $subDomain->code = $request->input('code');
        $subDomain->save();

        return response()->json([
            'status' => 201,
            'message' => 'SubDomain created successfully',
            'content' => $subDomain,
        ]);
    }


    /**
     * @OA\POST(
     *     path="/config/sub_domains/update/{id}",
     *     summary="Mise à jour d'un sous-domaine",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du sous-domaine",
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
     *         description="Sous-domaine mis à jour",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="SubDomain updated successfully"),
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
     *         description="Sous-domaine non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="SubDomain not found")
     *         )
     *     )
     * )
     */
    // Update a subdomain
    public function updateSubDomain(Request $request, $id)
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
        $requestData = $validator->validate();

        $subDomain = SubDomain::find($id);
        if (!$subDomain) {
            return response()->json([
                'status' => 404,
                'message' => 'SubDomain not found',
            ]);
        }

        $subDomain->name = $requestData['name'];
        $subDomain->code = $requestData['code'];

        $subDomain->save();

        return response()->json([
            'status' => 200,
            'message' => 'SubDomain updated successfully',
            'content' => $subDomain,
        ]);
    }


    /**
     * @OA\Delete(
     *     path="/config/sub_domains/delete/{id}",
     *     summary="Suppression d'un subdomain",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du subdomain",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Subdomain supprimé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Subdomain deleted successfully")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Subdomain non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Subdomain not found")
     *         )
     *     ),
     *     @OA\Response(
     *         response=409,
     *         description="Conflit - Subdomain utilisé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=409),
     *             @OA\Property(property="message", type="string", example="Cannot delete subdomain: it is being used")
     *         )
     *     )
     * )
     */
    public function deleteSubdomain($id)
    {
        $subdomain = Subdomain::find($id);

        if (!$subdomain) {
            return response()->json([
                'status' => 404,
                'message' => 'Subdomain not found',
            ]);
        }

        try {
            $subdomain->delete();

            return response()->json([
                'status' => 200,
                'message' => 'Subdomain deleted successfully',
            ]);
        } catch (\Exception $e) {
            // Gestion des erreurs de contrainte de clé étrangère
            if (str_contains($e->getMessage(), 'foreign key constraint')) {
                return response()->json([
                    'status' => 409,
                    'message' => 'Cannot delete subdomain: it is being used',
                ]);
            }

            return response()->json([
                'status' => 500,
                'message' => 'An error occurred while deleting the subdomain',
            ]);
        }
    }
}
