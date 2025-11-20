<?php

namespace App\Http\Controllers\Api\Config;

use App\Http\Controllers\Controller;
use App\Models\Site;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SiteController extends Controller
{
    /**
     * @OA\Get(
     *     path="/config/sites",
     *     summary="Liste des sites non administrateurs",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des sites",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                 @OA\Items(ref="#/components/schemas/Site")
     *             )
     *         )
     *     )
     * )
     */


    public function getSites()
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => Site::where("is_admin", false)->orderBy('id')->get(),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/config/admin_sites",
     *     summary="Liste des sites administrateurs",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des sites",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=2),
     *                     @OA\Property(property="name", type="string", example="Site Paris"),
     *                     @OA\Property(property="adress", type="string", example="123 rue de Rivoli"),
     *                     @OA\Property(property="is_admin", type="boolean", example=true)
     *                 )
     *             )
     *         )
     *     )
     * )
     */

    public function getAdminSites()
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => Site::where("is_admin", true)->get(),
            ]
        );
    }


    /**
     * @OA\Post(
     *     path="/config/sites/create",
     *     summary="Création d'un site non administrateur",
     *     tags={"Config"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="Site Lyon"),
     *             @OA\Property(property="adress", type="string", example="10 place Bellecour")
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Site créé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=201),
     *             @OA\Property(property="message", type="string", example="Site created successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=4),
     *                 @OA\Property(property="name", type="string", example="Site Lyon"),
     *                 @OA\Property(property="adress", type="string", example="10 place Bellecour"),
     *                 @OA\Property(property="is_admin", type="boolean", example=false)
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
    public function createSite(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'adress' => 'required|string|max:800',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ]);
        }

        $site = new Site();
        $site->name = $request->input('name');
        $site->adress = $request->input('adress');
        $site->is_admin = false;
        $site->save();

        return response()->json([
            'status' => 201,
            'message' => 'Site created successfully',
            'content' => $site,
        ]);
    }


    /**
     * @OA\Post(
     *     path="/config/admin_sites/create",
     *     summary="Création d'un site administrateur",
     *     tags={"Config"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="Site Administratif Marseille"),
     *             @OA\Property(property="adress", type="string", example="5 rue de la Canebière")
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Site administrateur créé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=201),
     *             @OA\Property(property="message", type="string", example="Site created successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=6),
     *                 @OA\Property(property="name", type="string", example="Site Administratif Marseille"),
     *                 @OA\Property(property="adress", type="string", example="5 rue de la Canebière"),
     *                 @OA\Property(property="is_admin", type="boolean", example=true)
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
    public function createAdminSite(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'adress' => 'required|string|max:800',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ]);
        }

        $site = new Site();
        $site->name = $request->input('name');
        $site->adress = $request->input('adress');
        $site->is_admin = true;

        $site->save();

        return response()->json([
            'status' => 201,
            'message' => 'Site created successfully',
            'content' => $site,
        ]);
    }


    /**
     * @OA\Post(
     *     path="/config/sites/update/{site}",
     *     summary="Mise à jour d'un site",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="site",
     *         in="path",
     *         required=true,
     *         description="ID du site",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="Site Bordeaux"),
     *             @OA\Property(property="adress", type="string", example="45 cours de l'Intendance")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Site mis à jour",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Site updated successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=3),
     *                 @OA\Property(property="name", type="string", example="Site Bordeaux"),
     *                 @OA\Property(property="adress", type="string", example="45 cours de l'Intendance"),
     *                 @OA\Property(property="is_admin", type="boolean", example=false)
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Validation échouée",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=400),
     *             @OA\Property(property="message", type="string", example="Validation failed"),
     *             @OA\Property(property="error", type="string")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Site non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Site not found")
     *         )
     *     )
     * )
     */
    // Update a site
    public function updateSite(Request $request, Site $site)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'adress' => 'required|string|max:800',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'error' => $validator->errors()->first(),
            ]);
        }
        $requestData = $validator->validate();

        if (!$site) {
            return response()->json([
                'status' => 404,
                'message' => 'Site not found',
            ]);
        }

        $site->name = $requestData['name'];
        $site->adress = $requestData['adress'];
        $site->save();
        return response()->json([
            'status' => 200,
            'message' => 'Site updated successfully',
            'content' => $site,
        ]);
    }

    /**
     * @OA\POST(
     *     path="/config/admin_sites/update/{site}",
     *     summary="Mise à jour d'un site administrateur",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="site",
     *         in="path",
     *         required=true,
     *         description="ID du site",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="Site Bordeaux"),
     *             @OA\Property(property="adress", type="string", example="45 cours de l'Intendance")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Site administrateur mis à jour",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Admin site updated successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=3),
     *                 @OA\Property(property="name", type="string", example="Site Bordeaux"),
     *                 @OA\Property(property="adress", type="string", example="45 cours de l'Intendance"),
     *                 @OA\Property(property="is_admin", type="boolean", example=false)
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Validation échouée",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=400),
     *             @OA\Property(property="message", type="string", example="Validation failed"),
     *             @OA\Property(property="error", type="string")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Site administrateur non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Admin site not found")
     *         )
     *     )
     * )
     */
    // Update an admin site
    public function updateAdminSite(Request $request, Site $adminSite)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'adress' => 'required|string|max:800',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'error' => $validator->errors()->first(),
            ]);
        }
        $requestData = $validator->validate();

        if (!$adminSite) {
            return response()->json([
                'status' => 404,
                'message' => 'Site not found',
            ]);
        }

        $adminSite->name = $requestData['name'];
        $adminSite->adress = $requestData['adress'];
        $adminSite->save();
        return response()->json([
            'status' => 200,
            'message' => 'Site updated successfully',
            'content' => $adminSite,
        ]);
    }

    /**
     * @OA\Delete(
     *     path="/config/sites/delete/{id}",
     *     summary="Suppression d'un site",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du site",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Site supprimé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Site deleted successfully")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Site non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Site not found")
     *         )
     *     ),
     *     @OA\Response(
     *         response=409,
     *         description="Conflit - Site utilisé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=409),
     *             @OA\Property(property="message", type="string", example="Site delete funder: it is being used")
     *         )
     *     )
     * )
     */
    public function deleteSite($id)
    {
        $site = Site::find($id);

        if (!$site) {
            return response()->json([
                'status' => 404,
                'message' => 'Site not found',
            ]);
        }

        try {
            $site->delete();

            return response()->json([
                'status' => 200,
                'message' => 'Site deleted successfully',
            ]);
        } catch (\Exception $e) {
            // Gestion des erreurs de contrainte de clé étrangère
            if (str_contains($e->getMessage(), 'foreign key constraint')) {
                return response()->json([
                    'status' => 409,
                    'message' => 'Cannot site funder: it is being used',
                ]);
            }

            return response()->json([
                'status' => 500,
                'message' => 'An error occurred while deleting the site',
            ]);
        }
    }


    /**
     * @OA\Delete(
     *     path="/config/admin_sites/delete/{id}",
     *     summary="Suppression d'un site administrateur",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du site administrateur",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Site supprimé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Site deleted successfully")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Site non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Site not found")
     *         )
     *     ),
     *     @OA\Response(
     *         response=409,
     *         description="Conflit - Site utilisé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=409),
     *             @OA\Property(property="message", type="string", example="Cannot delete site: it is being used")
     *         )
     *     )
     * )
     */
    public function deleteAdminSite($id)
    {
        $site = Site::find($id);

        if (!$site) {
            return response()->json([
                'status' => 404,
                'message' => 'Admin Site not found',
            ]);
        }

        try {
            $site->delete();

            return response()->json([
                'status' => 200,
                'message' => 'Admin Site deleted successfully',
            ]);
        } catch (\Exception $e) {
            // Gestion des erreurs de contrainte de clé étrangère
            if (str_contains($e->getMessage(), 'foreign key constraint')) {
                return response()->json([
                    'status' => 409,
                    'message' => 'Cannot delete admin site: it is being used',
                ]);
            }

            return response()->json([
                'status' => 500,
                'message' => 'An error occurred while deleting the admin site',
            ]);
        }
    }
}
