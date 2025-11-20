<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Enums\ContentStatus;
use App\Enums\ProductStatus;
use App\Http\Resources\ModuleCollection;
use App\Http\Resources\ModuleRessource;
use App\Models\Domain;
use App\Models\Module;
use App\Models\ModuleField;
use App\Models\FieldType;
use App\Models\HourType;
use App\Models\ModuleType;
use App\Models\TeachingModalityType;
use Carbon\Carbon;
use DB;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Response;
use Symfony\Component\HttpFoundation\JsonResponse;
use Validator;

class ModuleController extends Controller
{

    /**
     * @OA\Post(
     *     path="/modules/create",
     *     summary="Créer un module",
     *     tags={"Modules"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Module")
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Compétence créé",
     *         @OA\JsonContent(ref="#/components/schemas/Module")
     *     )
     * )
     */
    public function create(Request $request): JsonResponse
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés :attribute",
        ];
        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'short_title' => 'nullable|string',
            'is_custom' => 'required|boolean',
            'internal_code' => 'nullable|string',
            'teaching_modality_type' => 'nullable|string',
            'quarter_day_duration' => 'nullable|integer',
            'hours_duration' => 'nullable|numeric',
            'domain' => 'required|string',
            'fields' => 'required|array',
            'hour_types' => 'required|string',
            'module_types' => 'required|string',
        ],  $messages);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        }
        $user = request()->user();

        $requestData = $validator->validate();
        // Create a new module instance
        $module = new Module();

        // Assign properties to the enw Module
        $module->title = $requestData['title'];
        $module->short_title = $requestData['short_title'] ?? null;
        $module->is_custom = $requestData['is_custom'];
        $module->quarter_day_duration = $requestData['quarter_day_duration'] ?? null;
        $module->hours_duration = $requestData['hours_duration'] ?? null;
        $module->domain_id = Domain::where("name", "=", ucfirst($requestData['domain']))->first()->id;
        $module->hour_type_id = HourType::where("name", "=", $requestData['hour_types'])->first()->id ?? null;
        $module->module_type_id = ModuleType::where("name", "=", $requestData['module_types'])->first()->id ?? null;
        // Check if internal code is provided and unique
        if ($requestData['internal_code'] !== null && $requestData['internal_code'] !== "") {
            if (count(Module::where("internal_code", $requestData['internal_code'])->get()) > 0) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Cette valeur de code interne existe déjà'
                    ]
                );
            }
            $module->internal_code = $requestData['internal_code'];
        }

        // Handle teaching modality type
        if (isset($requestData['teaching_modality_type'])) {
            $teachingModalityType = $requestData['teaching_modality_type'];
            $module->teaching_modality_type_id = TeachingModalityType::where('name', $teachingModalityType)->first()->id;
        } else {
            $module->teaching_modality_type_id = null;
        }

        // Assign default status and creator
        $module->status = ContentStatus::from("brouillon");
        $module->created_at = Carbon::now('Europe/Paris');
        $module->created_by = $user->id;

        // Save the module
        $module->save();

        // Assign new fields to the module
        foreach ($requestData['fields'] as $field) {
            $moduleField = new ModuleField();
            $fieldType = FieldType::where('name', $field['name'])->first();

            $moduleField->module_id = $module->id;
            if ($fieldType == null) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Ce type de champ n\'existe pas' . $field['name']
                    ]
                );
            }
            $moduleField->field_type_id = $fieldType->id;
            $moduleField->content = null;

            if ($field['content'] !== null && $field['content'] !== "") {
                if (isset($field['content']) && !empty($field['content'])) {
                    $moduleField->content = $field['content'];
                }
            }

            $module->fields()->save($moduleField);
        }

        $user = request()->user();

        // Add an history event for the module
        $historyController = new HistorieController();
        $historyController->addEvent($module->id, "module", $user);



        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre module a bien été ajouté',
                'content' => new ModuleRessource($module, false),
            ]
        );
    }

    /**
     * @OA\Put(
     *     path="/modules/update/{id}",
     *     summary="Modifier un module",
     *     tags={"Modules"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Module")
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Module modifié",
     *         @OA\JsonContent(ref="#/components/schemas/Module")
     *     )
     * )
     */
    public function update(Request $request, Module $module): JsonResponse
    {
        $user = request()->user();

        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];
        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'short_title' => 'nullable|string',
            'is_custom' => 'required|boolean',
            'teaching_modality_type' => 'nullable|string',
            'internal_code' => 'nullable|string',
            'quarter_day_duration' => 'nullable|integer',
            'hours_duration' => 'nullable|numeric',
            'domain' => 'required|string',
            'status' => [Rule::enum(ContentStatus::class)],
            'fields' => 'required|array',
            'hour_types' => 'required|string',
            'module_types' => 'required|string',
        ],  $messages);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        };
        $requestData = $validator->validate();

        $module->title = $requestData['title'];
        $module->short_title = $requestData['short_title'];
        $module->domain_id = Domain::where("name", "=", ucfirst($requestData['domain']))->first()->id;
        $module->hour_type_id = HourType::where("name", "=", $requestData['hour_types'])->first()->id ?? null;
        $module->module_type_id = ModuleType::where("name", "=", $requestData['module_types'])->first()->id ?? null;
        if (isset($requestData['internal_code'])) {
            // if (count(Module::where("internal_code", $requestData['internal_code'])->get()) > 0) {
            //     return response()->json(
            //         [
            //            'status' => 422, 
            //             'error' => 'Cette valeur de code interne existe déjà'
            //             ]
            //         );
            // }
            $module->internal_code = $requestData['internal_code'];
        } else {
            $module->internal_code = null;
        }

        $module->is_custom = $requestData['is_custom'];
        // The module cannot have two same attributes for duration
        if ($requestData['quarter_day_duration'] !== null && $requestData['quarter_day_duration'] !== "0") {
            $module->quarter_day_duration = (int) $requestData['quarter_day_duration'] ?? null;
            $module->hours_duration =  null;
        } else {

            $module->hours_duration = (int)$requestData['hours_duration'] ?? null;
            $module->quarter_day_duration = null;
        }

        if (isset($requestData['status'])) {
            $module->status = ContentStatus::from($requestData['status']);
        }
        $module->updated_at = Carbon::now('Europe/Paris');
        $module->updated_by = $user->id;
        if ($requestData['status'] == "archive") {
            $module->archived_at = Carbon::now('Europe/Paris');
            $module->archived_by = $user->id;
        }


        // Handle teaching modality type
        if (isset($requestData['teaching_modality_type'])) {
            $teachingModalityType = $requestData['teaching_modality_type'];
            $module->teaching_modality_type_id = TeachingModalityType::where('name', $teachingModalityType)->first()->id;
        } else {
            $module->teaching_modality_type_id = null;
        }

        $module->save();
        // Update fields
        if (isset($requestData['fields']) && count($requestData['fields']) > 0) {
            // Get existing field IDs
            $existingFieldIds = $module->fields()->pluck('id', 'field_type_id')->toArray();
            $updatedFieldTypeIds = [];
            foreach ($requestData['fields'] as $field) {
                $fieldType = null;

                // Find by id in request
                if (isset($field['field_type_id'])) {
                    $fieldTypeId = $field['field_type_id'];
                    $fieldType = FieldType::find($fieldTypeId);
                } else {
                    // Find by name if no id
                    $fieldType = FieldType::where('name', $field['name'])->first();
                }

                if ($fieldType == null) {
                    return response()->json(
                        [
                            'status' => 422,
                            'error' => 'Ce type de champ n\'existe pas'
                        ]
                    );
                }

                // If the formation field exists, update its content else insert it
                DB::table("module_fields")->updateOrInsert(
                    [
                        'module_id' => $module->id,
                        'field_type_id' => $fieldType->id,
                    ],
                    [
                        'content' => $field['content'] ?? null,
                    ]
                );
            }
        }
        $user = request()->user();

        $historyController = new HistorieController();
        $historyController->addEvent($module->id, "module", $user);

        return response()->json(
            [
                'status' => 200,
                'message' => 'Votre module a bien été modifié',
                'content' => new ModuleRessource($module, true),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/modules/status/{type}",
     *     summary="Modifier le statut d'un module",
     *     tags={"Modules"},
     *     @OA\Parameter(
     *         name="type", in="query", description="Nouveau status", required=true,
     *          @OA\Schema(
     *             type="string"
     *         )
     *      ),
     *     
     *     @OA\Response(
     *         response=200,
     *         description="Status modifié",
     *         @OA\JsonContent(ref="#/components/schemas/Module")
     *     )
     * )
     */
    public function changeStatus(Module $module, $type): JsonResponse
    {
        $user = request()->user();
        $module->status = ContentStatus::from($type);
        $module->updated_at = Carbon::now('Europe/Paris');

        $module->updated_by = $user->id;
        if ($type == "archive") {
            $module->archived_at = Carbon::now('Europe/Paris');
            $module->archived_by = $user->id;
        }
        $module->save();

        $historyController = new HistorieController();
        $historyController->addEvent($module->id, "module", $user);

        return response()->json(
            [
                'status' => 200,
                'message' => 'Votre module a bien été mis à jour',
                'content' => new ModuleRessource($module),
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/modules/duplicate/{id}",
     *     summary="Dupliquer un module",
     *     tags={"Modules"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent( @OA\Property( property="title", type="string"))
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Module dupliqué",
     *         @OA\JsonContent(ref="#/components/schemas/Module")
     *     )
     * )
     */
    public function duplicate(Request $request, Module $module): JsonResponse
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];
        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
        ], $messages);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        }

        $requestData = $validator->validated();

        $findModule = Module::where('title', $requestData['title']);

        if ($findModule->exists()) {
            return response()->json(
                [
                    'status' => 409,
                    'error' => 'Un module avec le même titre existe déjà'
                ]
            );
        }

        DB::beginTransaction();

        try {
            // Duplication du module et des champs
            $newModule = $module->replicate();
            $newModule->title = $requestData['title'];
            $newModule->internal_code = substr(str_shuffle('ABCDEFGHJKMNPQRTUVWXYZ2346789'), 0, 5);
            $newModule->status = ContentStatus::from("en_cours");
            $newModule->save();

            foreach ($module->fields as $field) {

                $existingField = ModuleField::where('module_id', $newModule->id)
                    ->where('field_type_id', $field['field_type_id'])
                    ->first();

                if ($existingField) {
                    continue;
                }
                $moduleField = new ModuleField();
                $moduleField->module_id = $newModule->id;
                $moduleField->content = $field['content'];
                $moduleField->field_type_id = $field['field_type_id'];
                $moduleField->save();
            }

            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['status' => 500, 'error' => 'Une erreur est survenue lors de la duplication.']);
        }
        $user = request()->user();

        $historyController = new HistorieController();
        $historyController->addEvent($newModule->id, "module", $user);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre module a bien été dupliqué',
                'content' => new ModuleRessource($newModule, true),
            ]
        );
    }


    // public function delete(Module $module) {
    //     $module->delete();

    //     return response()->json(
    //   [ 
    //             'status' => 204, 
    //             'message' => 'Module deleted successfully',
    //         ]
    //     );
    // }
}
