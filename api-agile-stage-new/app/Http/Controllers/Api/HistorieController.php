<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Enums\HistoryTrackedObjectType;
use App\Http\Resources\HistoryCollection;
use App\Http\Resources\HistoryRessource;
use App\Models\Historie;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;

class HistorieController extends Controller
{
    public function addEvent(int $id, string $type, User $user)
    {

        $history = new Historie();
        $history->object_id = $id;
        $history->object_type = HistoryTrackedObjectType::from($type);
        $history->user_id = $user !== null ? $user->id : 1; // to change by user which make the request
        $history->date = Carbon::now("Europe/Paris");
        $history->save();
    }

    /**
     * @OA\Get(
     *     path="/history/{type}/{id}",
     *     summary="Obtenir l'historique d'un élément à l'aide de son id et de son type",
     *     description="Type autorisé : 
     *      - module,
     *      - skill,
     *      - block,
     *      - certification,
     *      - formation,
     *      - product,
     *      - fiche-commerciale,
     *      - program
     * ",
     * 
     *     tags={"History"},
     *    
     *     @OA\Response(
     *         response=200,
     *         description="Historique de l'élément",
     *         @OA\JsonContent(type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/History")}))
     *     )
     * )
     */
    public function get(string $type, int $id)
    {
        if ($type == "fiche-commerciale") {
            $type = "commercial chapter";
        }
        if ($type == "fiche-contractuelle") {
            $type = "contractual chapter";
        }
        $historie = Historie::where('object_id', $id)
            ->where('object_type', HistoryTrackedObjectType::from($type))
            ->get();

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new HistoryCollection($historie),
            ]
        );
    }
}
