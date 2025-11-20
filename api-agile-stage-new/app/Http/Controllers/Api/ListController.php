<?php

namespace App\Http\Controllers\Api;

use App\Enums\PublicType;
use App\Http\Controllers\Controller;


use App\Http\Resources\FunderCollection;
use App\Models\CertificationType;
use App\Models\Certifier;
use App\Models\CommercialOffer;
use App\Models\Config;
use App\Models\Domain;
use App\Models\Funder;
use App\Models\PriceType;
use App\Models\PublicType as ModelsPublicType;
use App\Models\Site;
use App\Models\SubDomain;
use App\Models\TeachingModalitie;
use App\Models\TeachingModalityType;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ListController extends Controller
{
    /**
     * @OA\Get(
     *     path="/config/teaching_modality",
     *     summary="Liste des modalités d'enseignement",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des modalités d'enseignement",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="Présentiel")
     *                 )
     *             )
     *         )
     *     )
     * )
     */

    public function getTeachingModalities()
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => TeachingModalitie::all(),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/config/teaching_modality_type",
     *     summary="Liste des modalités d'enseignement pour les modules",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des modalités d'enseignement  pour les modules",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="Présentiel transmissif")
     *                 )
     *             )
     *         )
     *     )
     * )
     */

    public function getTeachingModalitieTypes()
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => TeachingModalityType::all(),
            ]
        );
    }
    /**
     * @OA\Get(
     *     path="/config/price_type",
     *     summary="Liste des types de tarification",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des types de tarification",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="Coût forfaitaire par personne"),
     *                     @OA\Property(property="description", type="string", example="Tarif fixe appliqué à une personne"),
     *                     @OA\Property(property="is_daily", type="boolean", example=false),
     *                     @OA\Property(property="is_hourly", type="boolean", example=false),
     *                     @OA\Property(property="is_for_group", type="boolean", example=false),
     *                     @OA\Property(property="is_fixed_price", type="boolean", example=true)
     *                 )
     *             )
     *         )
     *     )
     * )
     */

    public function getPriceTypes()
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => PriceType::all(),
            ]
        );
    }


    /**
     * @OA\Get(
     *     path="/config/public",
     *     summary="Liste des types d'offre",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des types d'offre",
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

    public function getPublic()
    {

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => ModelsPublicType::all(),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/config/clients",
     *     summary="Liste des clients",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste brute de noms de clients",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                  @OA\Property(property="id", type="integer", example=2),
     *                 @OA\Items(type="string", example="La Fonte Ardennaise")
     *             )
     *         )
     *     )
     * )
     */

    public function getClients(Request $request)
    {

        $clients = CommercialOffer::query()
            ->leftJoin("programs as p", "p.offer_id", "=", "commercial_offers.id")->distinct()->get(["commercial_offers.id", "commercial_offers.client"]);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => $clients
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/config/authors",
     *     summary="Liste des auteurs",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des auteurs avec au moins un programme publié",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                  @OA\Property(property="id", type="integer", example=2),
     * 
     *                 @OA\Items(type="string", example="Christian"),
     *                 @OA\Items(type="string", example="Clavier"),
     *             )
     *         )
     *     )
     * )
     */

    public function getAuthors(Request $request)
    {
        $user = $request->user();

        $authors = User::query()
            ->leftJoin("programs as p", "p.owner_id", "=", "users.id")
            ->where("p.owner_id", $user->id)
            ->orWhere("p.status", "valide")
            ->groupBy("users.id")
            ->get(["users.id", "users.first_name", "users.last_name"]);

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => $authors
            ]
        );
    }





}
