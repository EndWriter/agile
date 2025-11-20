<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Enums\ClientProgramStatus;
use App\Enums\ProgramChapterType;
use App\Enums\ProgramStatus;
use App\Enums\PublicType;
use App\Http\Controllers\HelperController;
use App\Http\Resources\ProductRessource;
use App\Http\Resources\ProgramCollection;
use App\Http\Resources\ProgramRessource;
use App\Models\CommercialOffer;
use App\Models\Domain;
use App\Models\Image;
use Intervention\Image\Laravel\Facades\Image as InterventionImage;


use App\Models\Product;
use App\Models\Program;
use App\Models\ProgramChapter;
use App\Models\ProgramSection;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

use Validator;

class ProgramController extends Controller
{

    /**
     * @OA\Get(
     *     path="/programs/commercial_status/{programs}/{type}",
     *     summary="Changer le status commercial d'un programme",
     *     tags={"Programmes"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Program")
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Status commercial modifié",
     *         @OA\JsonContent(ref="#/components/schemas/Program")
     *     )
     * )
     */
    public function changeCommercialStatus(int $id, string $type)
    {
        $program = Program::find($id);
        $program->clientwise_status = ClientProgramStatus::from(ucfirst($type));
        $program->save();
        return response()->json(
            [
                'status' => 200,
                'message' => 'commercial status updated successfully',
                'content' => new ProgramRessource($program, false),
            ]
        );
    }

    public function changeStatus(int $id, string $type)
    {
        $program = Program::find($id);
        $program->status = ProgramStatus::from($type);
        $program->save();
        return response()->json(
            [
                'status' => 200,
                'message' => 'commercial status updated successfully',
                'content' => new ProgramRessource($program, false),
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/programs/create",
     *     summary="Créer un programme",
     *     tags={"Programmes"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Program")
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Programme créé",
     *         @OA\JsonContent(ref="#/components/schemas/Program")
     *     )
     * )
     */
    public function create(Request $request)
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés, :attribute",
        ];
        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'client' => 'required|string',
            'public_type' => [Rule::enum(PublicType::class)],
            'domain' => 'required|string',
            'linked_products' => 'nullable|array',
            'idUser' => 'required|integer',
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

        $program = new Program();
        $program->title = $requestData['title'];
        $program->public = $requestData['public_type'];
        $program->domain_id = Domain::where('name', ucfirst($requestData['domain']))->first()->id;
        $program->owner_id = $user['id']; // to change when login ok
        $offer = CommercialOffer::where('client', $requestData['client'])->first();
        if ($offer !== null) {
            $program->offer_id = $offer->id;
        } else {
            $offer = new CommercialOffer();
            $offer->client = $requestData['client'];
            $offer->save();
            $program->offer_id = $offer->id;
        }
        $program->internal_code = $this->calculateProgramCode($requestData['domain'], $requestData['public_type']);
        $program->status = ProgramStatus::from("brouillon");
        $program->clientwise_status = ClientProgramStatus::from('Not sent');
        $program->is_accreditation = false;
        $program->is_custom = false;

        $program->created_by = $user['id'];
        $program->created_at = Carbon::now();
        $program->save();

        if (count($requestData['linked_products']) > 0) {
            $newIndex = 0;
            foreach ($requestData['linked_products'] as $index => $product) {
                $findProduct = Product::find($requestData['linked_products'][$index]['id']);
                foreach ($findProduct->commercial_chapters as $commercial_index => $commercialChapter) {
                    $newIndex++;
                    $pages = json_decode($commercialChapter->json)->pages;
                    $chapterToUpdate = new ProgramChapter();
                    $chapterToUpdate->program_id = $program->id;
                    $chapterToUpdate->section_id = 4;
                    $chapterToUpdate->title = $commercialChapter['title'];
                    $chapterToUpdate->section_order = $newIndex;
                    $chapterToUpdate->is_visible =  true;
                    $chapterToUpdate->hours_duration =  0;
                    $chapterToUpdate->type = ProgramChapterType::from("Commercial");
                    $chapterToUpdate->json = json_encode($pages, JSON_UNESCAPED_UNICODE);
                    $chapterToUpdate->save();
                    $this->linkImagesToProgramChapter($chapterToUpdate, $pages);
                }
                $programChapter = new ProgramChapter();
                $programChapter->program_id = $program->id;
                $programChapter->product_id = $requestData['linked_products'][$index]['id'];
                $programChapter->section_order = $newIndex;
                $programChapter->section_id = 4;
                $programChapter->title = $requestData['linked_products'][$index]['title'];
                $programChapter->type = ProgramChapterType::from('Product description');
                $programChapter->hours_duration = $product['hours_duration'];
                $programChapter->is_visible = true;
                $helperController = new HelperController();
                $product['page_counter'] = $helperController->estimatePageNumberForProduct($product['link_object']['link_object'], $product['link_object']['type']);
                $programChapter->json = json_encode($product, JSON_UNESCAPED_UNICODE); // maybe use populateFormData from a ProductRessource, a voir
                if ($findProduct->formation->is_custom) {
                    $program->is_custom = true;
                }
                if ($findProduct['accreditation_month_duration'] > 0) {
                    $program->is_accreditation = true;
                }
                $programChapter->save();
                $newIndex++;
            }
        }
        $this->createProgramSkeleton($program, $user);
        $program->save();

        $historyController = new HistorieController();
        $historyController->addEvent($program->id, "program", $user);

        // ajouter l'historique
        return response()->json(
            [
                'status' => 200,
                'message' => 'Votre programme a bien été crée',
                'content' => new ProgramRessource($program, true),
            ]
        );
    }

    /**
     * @OA\Put(
     *     path="/prgrams/update/{id}",
     *     summary="Modifier un programme",
     *     tags={"Programmes"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Program")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Programme modifié",
     *         @OA\JsonContent(ref="#/components/schemas/Program")
     *     )
     * )
     */
    public function update(Request $request, Program $program)
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés, :attribute",
        ];

        $validator = Validator::make($request->all(), [
            'clientwise_status' => 'required|string',
            'durationFormData' => 'required|json',
            'sections' => 'required|json',
        ],  $messages);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        }

        $requestData = $validator->validate();
        $user = request()->user();

        $program->clientwise_status = ClientProgramStatus::from($requestData['clientwise_status']);

        $durationFormData = json_decode($requestData['durationFormData'], true);
        $sections = json_decode($requestData['sections'], true);

        $commercialChapterController = new CommercialChapterController();

        $processedChapterIds = [];
        foreach ($request->file() as $index => $file) {
            $id = $this->storeImage($file); // Dedicated function to apply transform and store image in db
            $explodeString = explode('_', $index); // format : sections_(int)sectionIndex_chapters_(int)chaptersIndex_image_(int)imageIndex
            // Find the place in the json for the files and stock the path
            if ($sections[$explodeString[1]]['chapters'][$explodeString[3]] == "Free page 3") {
                $sections[$explodeString[1]]['chapters'][$explodeString[3]]['json']["image_source_" . ($explodeString[3] + 3)] =  $id;
            } else {
                $sections[$explodeString[1]]['chapters'][$explodeString[3]]['json']['image_source'] = $id;
            }
            $filesToAttach[] = $id; // Store id in the array to attach images to the chapter
        }

        // Active a transaction to rollback if an error occurs
        DB::beginTransaction();

        try {
            foreach ($sections as $sectionIndex => $section) {
                $customIndex = 0;
                foreach ($section['chapters'] as $index => $chapter) {
                    $isCommercial = $chapter['type'] == "Commercial";
                    $isPage = $chapter['type'] == "Free page 1" || $chapter['type'] == "Free page 2" || $chapter['type'] == "Free page 3";
                    $isHeaderChapter = $chapter['type'] == "Front cover" || $chapter['type'] == "Duration summary" || $chapter['type'] == "Summary";
                    $filesToAttach = []; // Store id in the array to attach images to the chapter

                    if ($isHeaderChapter) { // Specific handle for headers
                        $this->handleHeaderSectionUpdate($section, $program, $durationFormData);
                    } else {
                        if ($isPage || $isCommercial) {
                            $chapterToUpdate = false;
                        } else {
                            $chapterToUpdate = ProgramChapter::find($chapter['id']);
                        }

                        if ($isCommercial) {
                            // Iterate through pages and replace actual images by image id
                            foreach ($chapter['json'] as $pageIndex => $page) {
                                foreach ($page as $key => $item) {
                                    if (str_contains($key, 'image_source')) {
                                        if (isset($chapter['json'][$pageIndex][$key]) && !is_int($chapter['json'][$pageIndex][$key])) {
                                            // Find the id of the image based on the image_data
                                            $findImage = Image::where("image_data", "=", $item)->first();
                                            if ($findImage) {
                                                $chapter['json'][$pageIndex][$key] = $findImage->id;
                                                $filesToAttach[] = $findImage->id; // Store id in the array to attach images to the chapter
                                            } else {
                                                return response()->json(
                                                    [
                                                        'status' => 404,
                                                        'error' => "Une image est introuvable, merci de modifier cette fiche commerciale ou d'utiliser une page libre"
                                                    ]
                                                );
                                            }
                                        }
                                    }
                                }
                            }
                        }



                        if (isset($durationFormData['sections'][$sectionIndex - 1]['chapters'][$index]['hasChange']) && $durationFormData['sections'][$sectionIndex - 1]['chapters'][$index]['hasChange'] === true && $chapter['type'] == "Product description") {
                            // Modify chapter JSON accordingly
                            $chapter['json']['link_object'] = $this->modifyChapterJson($chapter, $durationFormData['sections'][$sectionIndex - 1]['chapters'][$index]);
                        }
                        if (!is_string($chapter['json'])) {
                            $chapter['json'] = json_encode($chapter['json'], JSON_UNESCAPED_UNICODE);
                        }

                        if ($chapterToUpdate) {
                            $chapterToUpdate->title = $isPage ? $chapter['page_title'] : $chapter['title'];
                            $chapterToUpdate->section_order = $chapter['section_order'];
                            $chapterToUpdate->is_visible = $chapter['is_visible'];
                            $chapterToUpdate->type = ProgramChapterType::from($chapter['type']);
                            $chapterToUpdate->hours_duration = $isPage || $isCommercial ? 0 : $durationFormData['sections'][$sectionIndex - 1]['chapters'][$customIndex]['value'];
                            $chapterToUpdate->json = $chapter['json'];
                            $chapterToUpdate->save();
                            $processedChapterIds[] = $chapterToUpdate->id;
                            // Attach new images to the relation
                            $chapterToUpdate->images()->syncWithoutDetaching(Image::findMany($filesToAttach));
                        } else {
                            // Add new program chapter
                            $chapterToUpdate = new ProgramChapter();
                            $chapterToUpdate->program_id = $program->id;
                            $chapterToUpdate->section_id = $section['section']['id'];
                            $chapterToUpdate->title =  $chapter['title'];
                            $chapterToUpdate->section_order = isset($chapter['section_order']) ? $chapter['section_order'] : $index;
                            $chapterToUpdate->is_visible = isset($chapter['is_visible']) ? $chapter['is_visible'] : true;
                            $chapterToUpdate->hours_duration = !$isPage && !$isCommercial ? $durationFormData['sections'][$sectionIndex - 1]['chapters'][$customIndex]['value'] : 0;
                            $chapterToUpdate->type = ProgramChapterType::from($chapter['type']);
                            $chapterToUpdate->json =  $chapter['json'];
                            $chapterToUpdate->save();
                            $processedChapterIds[] = $chapterToUpdate->id;
                            // Attach new images to the relation
                            $chapterToUpdate->images()->syncWithoutDetaching(Image::findMany($filesToAttach));
                        }
                        if (!$isPage && !$isCommercial) {
                            $customIndex++;
                        }
                        if ($isPage) {
                            $filesToAttach = [];

                            foreach ($request->file() as $fileIndex => $file) {
                                $explodeString = explode('_', $fileIndex); // format : section_(int)sectionIndex_chapter_(int)chapterIndex_image_(int)imageIndex
                                if ($sectionIndex == (int)$explodeString[1] && $index == (int)$explodeString[3]) {
                                    $id = $commercialChapterController->storeImage($file); // Dedicated function to apply transform and store image in db

                                    // Find the place in the json for the files and stock the path
                                    if ($sections[$explodeString[1]]['chapters'][$explodeString[3]]['type'] == "Free page 3") {
                                        $sections[$explodeString[1]]['chapters'][$explodeString[3]]['json']["image_source_" . ((int)$explodeString[5] + 3)] =  $id;
                                    } else {
                                        $sections[$explodeString[1]]['chapters'][$explodeString[3]]['json']['image_source'] = $id;
                                    }
                                    $filesToAttach[] = $id; // Store id in the array to attach images to the chapter
                                }
                            }
                            $chapterToUpdate->images()->attach(Image::findMany($filesToAttach));
                        }
                    }
                }
            }
            DB::commit();
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(
                [
                    'status' => 500,
                    'error' => 'Une erreur est survenue lors de la mise à jour'
                ],
                500
            );
        }
        $existingChapters = ProgramChapter::where('program_id', $program->id)->get();
        $existingChapterIds = $existingChapters
            ->reject(fn($chapter) => $chapter->type == "Duration summary" || $chapter->type == "Summary" || $chapter->type == "Front cover") // Exclude chapters with section_id = 1
            ->pluck('id')
            ->toArray();
        $chaptersToDelete = array_diff($existingChapterIds, $processedChapterIds);
        DB::table('program_chapter_images')->whereIn('program_chapter_id', $chaptersToDelete)->delete();
        ProgramChapter::whereIn('id', $chaptersToDelete)->delete();
        $program->save();

        $historyController = new HistorieController();
        $historyController->addEvent($program->id, "program", $user);

        return response()->json(
            [
                'status' => 200,
                'message' => 'Votre programme a bien été modifié',
                'content' => new ProgramRessource($program, true),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/programs/update/setting/{program}",
     *     summary="Changer les paramètres d'un programme",
     *     tags={"Programmes"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Program")
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Paramètres modifié",
     *         @OA\JsonContent(ref="#/components/schemas/Program")
     *     )
     * )
     */
    public function updateSetting(Request $request, Program $program)
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés, :attribute",
        ];

        $validator = Validator::make($request->all(), [
            'offer' => "required|string",
            'title' => "nullable|string",
            'public_type' => [Rule::enum(PublicType::class)],
            'domain' => "required|string",
        ],  $messages);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        }

        $requestData = $validator->validate();
        $program->title = $requestData['title'];
        $program->domain_id = Domain::where('name', ucfirst($requestData['domain']))->first()->id;
        $program->public = $requestData['public_type'];
        $offer = CommercialOffer::where('client', $requestData['offer'])->first();
        if ($offer !== null) {
            $program->offer_id = $offer->id;
        } else {
            $offer = new CommercialOffer();
            $offer->client = $requestData['offer'];
            $offer->save();
            $program->offer_id = $offer->id;
        }
        $program->save();
        return response()->json(
            [
                'status' => 200,
                'message' => 'Votre programme a bien été modifié',
                'content' => new ProgramRessource($program, true),
            ]
        );
    }

    public function modifyChapterJson(array $chapter, array $durationFormData)
    {
        $linkObject = $chapter['json']['link_object'];
        if ($durationFormData['is_visible'] == false) {
            return $linkObject;
        }
        if (strtoupper($chapter['json']['type']) == "CERTIFICATION" || isset($linkObject['blocs'])) {

            foreach ($linkObject['blocs'] as $blockIndex => $block) {
                foreach ($block['competences'] as $skillIndex => $skill) {
                    foreach ($skill['modules'] as $moduleIndex => $module) {
                        // Find which duration is active in modules
                        $activeDuration = $module['hours_duration'] !== null && $module['hours_duration'] > 0 ? 'hours_duration' : 'quarter_day_duration';
                        // Calculate accurate duration based on active duration 
                        $durationInFormData = $activeDuration == "quarter_day_duration" ?  $durationFormData['blocks'][$blockIndex]['skills'][$skillIndex]['modules'][$moduleIndex]['value'] * 1.75 : $durationFormData['blocks'][$blockIndex]['skills'][$skillIndex]['modules'][$moduleIndex]['value'];
                        // Assign new value in the json
                        $linkObject['blocs'][$blockIndex]['competences'][$skillIndex]['modules'][$moduleIndex][$activeDuration] = $durationInFormData;
                    }
                }
            }
        } else if (strtoupper($chapter['json']['type']) == 'BLOC' || isset($linkObject['competences'])) {
            foreach ($linkObject['competences'] as $competenceIndex => $competence) {
                foreach ($competence['modules'] as $moduleIndex => $module) {
                    // Find which duration is active in modules
                    $activeDuration = $module['hours_duration'] !== null && $module['hours_duration'] > 0 ? 'hours_duration' : 'quarter_day_duration';
                    // Calculate accurate duration based on active duration 
                    $durationInFormData = $activeDuration == "quarter_day_duration" ?   $durationFormData['competences'][$competenceIndex]['modules'][$moduleIndex]['value'] * 1.75 :  $durationFormData['competences'][$competenceIndex]['modules'][$moduleIndex]['value'];
                    // Assign new value in the json
                    $linkObject['competences'][$competenceIndex]['modules'][$moduleIndex][$activeDuration] = $durationInFormData;
                }
            }
        } else if (strtoupper($chapter['json']['type']) == "COMPETENCE" || isset($linkObject['modules']) && !isset($linkObject['fields'])) {
            foreach ($linkObject['modules'] as $moduleIndex => $module) {
                // Find which duration is active in modules
                $activeDuration = $module['hours_duration'] !== null && $module['hours_duration'] > 0 ? 'hours_duration' : 'quarter_day_duration';
                // Calculate accurate duration based on active duration 
                $durationInFormData = $activeDuration == "quarter_day_duration" ? $durationFormData['modules'][$moduleIndex]['value'] * 1.75 :  $durationFormData['modules'][$moduleIndex]['value'];
                // Assign new value in the json
                $linkObject['modules'][$moduleIndex][$activeDuration] = $durationInFormData;
            }
        } else if (strtoupper($chapter['json']['type']) == "MODULE" || isset($linkObject['quarter_day_duration']) || isset($linkObject['hours_duration'])) {
            $module = $linkObject['link_object'];
            // Find which duration is active in modules
            $activeDuration = $module['hours_duration'] !== null && $module['hours_duration'] > 0 ? 'hours_duration' : 'quarter_day_duration';
            // Calculate accurate duration based on active duration 
            $durationInFormData = $activeDuration == "quarter_day_duration" ? $durationFormData['value'] * 1.75 :  $durationFormData['value'];
            // Assign new value in the json
            $linkObject['link_object'][$activeDuration] = $durationInFormData;
        }
        return $linkObject;
    }

    public function handleHeaderSectionUpdate(array $section, Program $program, array $durationFormData)
    {
        foreach ($section['chapters'] as $chapter) {
            if ($chapter['type'] == "Front cover") {
                $chapterToUpdate = ProgramChapter::where('program_id', $program->id)->where('type', 'Front cover')->first();
                $program->title = $chapter['json']['program_name'];
                $program->pdf_title = $chapter['json']['program_name_pdf'];
                $chapterToUpdate->json = $chapter['json'];
                $chapterToUpdate->section_order = $chapter['section_order'];
                $chapterToUpdate->is_visible = $chapter['is_visible'];
                $chapterToUpdate->save();
            }
            if ($chapter['type'] == "Summary") {
                $chapterToUpdate = ProgramChapter::where('program_id', $program->id)->where('type', 'Summary')->first();
                $chapterToUpdate->json = $chapter['json'];
                $chapterToUpdate->section_order = $chapter['section_order'];
                $chapterToUpdate->is_visible = $chapter['is_visible'];
                $chapterToUpdate->save();
            }
            if ($chapter['type'] == "Duration summary") {
                $chapterToUpdate = ProgramChapter::where('program_id', $program->id)->where('type', 'Duration summary')->first();
                $chapterToUpdate->json = json_encode($durationFormData, JSON_UNESCAPED_UNICODE);
                $chapterToUpdate->section_order = $chapter['section_order'];
                $chapterToUpdate->is_visible = $chapter['is_visible'];
                $chapterToUpdate->save();
            }
        }
    }

    public function calculateProgramCode(string $domain, string $public)
    {
        $date = date('ymd');
        $programsCounter = count(Program::whereDate('created_at',  Carbon::today())->get());
        if ($programsCounter < 9) {
            $programsCounter = (string) "0" . ($programsCounter + 1);
        } else {
            $programsCounter = $programsCounter + 1;
        }
        $code = (string) strtoupper($public[0]) . (string) strtoupper(Domain::where("name", "=", ucfirst($domain))->first()->code) . $date . $programsCounter;
        return $code;
    }

    /**
     * @OA\Post(
     *     path="/programs/duplicate/{id}",
     *     summary="Dupliquer un programme",
     *     tags={"Programmes"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent( @OA\Property( property="title", type="string"))
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Programme dupliquée",
     *         @OA\JsonContent(ref="#/components/schemas/Program")
     *     )
     * )
     */
    public function duplicate(Request $request, Program $program): JsonResponse
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiquée',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];

        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'client' => 'required|string'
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
        $user = $request->user();
        $findProgram = Program::where('title', $requestData['title'])->first();
        if ($findProgram !== null) {
            return response()->json(
                [
                    'status' => 409,
                    'error' => 'Un programme avec le même titre existe déjà'
                ],
                409
            );
        }

        try {
            $actualDomain = Domain::find($program->domain_id);
            if ($actualDomain == null) {
                return response()->json(
                    [
                        'status' => 500,
                        'error' => 'Le domaine n\'existe pas'
                    ],
                    500
                );
            }
            $commercialOffer = new CommercialOffer();
            $commercialOffer->client = $requestData['client'];
            $commercialOffer->save();
            $newProgram = $program->replicate();
            $newProgram->title = $requestData['title'];
            $newProgram->internal_code = $this->calculateProgramCode($actualDomain->name, $program->public);
            $newProgram->domain_id = $program->domain_id;
            $newProgram->status = ProgramStatus::from("brouillon");
            $newProgram->clientwise_status = ClientProgramStatus::from("Not sent");
            $newProgram->offer_id = $commercialOffer->id;
            $newProgram->owner_id = $user->id;
            $newProgram->created_at = now();
            $newProgram->save();

            foreach ($program->chapters as $chapter) {
                $newChapter = $chapter->replicate();
                $newChapter->program_id = $newProgram->id;
                if ($chapter->type == "Front cover") {
                    $json = json_decode($newChapter->json, true);
                    $json['program_name'] = $requestData['title'];
                    $json['contact'] = strtoupper($user->last_name) . " " . $user->first_name;
                    $json['phone'] = $user->phone ?? "";
                    $json['mail'] = $user->email ?? "";
                    $newChapter->json = json_encode($json, JSON_UNESCAPED_UNICODE);
                }
                $newChapter->save();
            }
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(
                [
                    'status' => 500,
                    'error' => 'Une erreur est survenue lors de la duplication : ' . $e->getMessage()
                ],
                500
            );
        }

        $historyController = new HistorieController();
        $historyController->addEvent($newProgram->id, "program", $user);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre programme a bien été dupliqué',
                'content' => new ProgramRessource($newProgram, true),
            ],
            201
        );
    }


    public function createProgramSkeleton(Program $program, User $user)
    {
        for ($i = 0; $i < 3; $i++) {
            $programChapter = new ProgramChapter();
            $programChapter->program_id = $program->id;
            $programChapter->section_order = $i;
            $programChapter->section_id = 1;
            switch ($i) {
                case 0:
                    $programChapter->title = 'Couverture';
                    $programChapter->type = ProgramChapterType::from('Front cover');
                    $programChapter->json = json_encode([
                        "titled" => "",
                        "program_name" => $program->title,
                        "contact" => strtoupper($user->last_name) . " " . $user->first_name,
                        "phone" => $user->phone ?? "",
                        "mail" => $user->email ?? ""
                    ], JSON_UNESCAPED_UNICODE);
                    break;
                case 1:
                    $programChapter->title = 'Sommaire';
                    $programChapter->type = ProgramChapterType::from('Summary');
                    break;
                case 2:
                    $programChapter->title = 'Synthèse des durées';
                    $programChapter->type = ProgramChapterType::from('Duration summary');
                    break;
            }
            $programChapter->is_visible = true;
            $programChapter->save();
        }
    }

    public function getProgramChapter(ProgramChapter $programChapter)
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => $programChapter,
            ]
        );
    }

    public function linkImagesToProgramChapter(ProgramChapter $programChapter, array $pages)
    {
        $filesToAttach = []; // Store id in the array to attach images to the chapter

        // Iterate on each page to add the used images
        foreach ($pages as $key => $item) {
            if (str_contains($key, 'image_source')) {
                if (isset($item) && is_int($item)) {
                    $filesToAttach[] = $item;
                }
            }
        }

        // Link the new images to the commercial_chapters
        $programChapter->images()->attach(Image::findMany($filesToAttach));
    }

    public function storeImage($file): int
    {

        // Debug if file is valid
        if (!$file->isValid()) {
            throw new \Exception("Invalid file upload.");
        }

        // Extract MIME type (e.g., image/png, image/jpeg)
        $mimeType = $file->getClientMimeType();
        if (!$mimeType) {
            throw new \Exception("Failed to determine MIME type.");
        }

        // Get size of the image
        [$imageWidth, $imageHeight] = getimagesize($file);
        // Calculate optimal size for the pdf and optimize stockage
        [$newHeight, $newWidth] = $this->calculateOptimalSize($imageHeight, $imageWidth);

        // Resize the image before store it and convert it to binary
        $resizedImage = InterventionImage::read($file)
            ->resize($newWidth, $newHeight)
            ->encode()->toDataUri();

        // Try to find the same image
        $findIfAlreadyExist = Image::where("image_data", "=", $resizedImage)->first();

        // If image exist doesnt upload a new one and assign its id
        if ($findIfAlreadyExist) {
            return $findIfAlreadyExist->id;
        }

        // Save image to database
        $image = Image::create([
            'image_data' => $resizedImage,
            'mime_type' => $mimeType,
        ]);

        return $image->id;
    }

    public function calculateOptimalSize(int $imgHeight, int $imgWidth): array
    {
        // Calculate optimal percentage based of the actual pdf size, 1400px = 100% width
        $optimalPercentage = 1400 * 100 / $imgWidth;

        // Divide imgHeight by optimalHeight to get the divider
        $optimalHeight = $imgHeight *  $optimalPercentage / 100;

        // Apply the divider on the width and find if it match the max width possible
        $optimalWidth = $imgWidth * $optimalPercentage / 100;

        // If it s true find the new divider based on the width
        return [$optimalHeight, $optimalWidth];
    }


    // public function populateProduitFormData(array $product): array {
    //     $fields = [];
    //     if (isset($product['fields']) && is_array($product['fields']) && !empty($product['fields'])) {
    //         foreach ($product['fields'] as $field) {
    //             $fields[] = [
    //                 'id' => $field['id'],
    //                 'title' => $field['title'],
    //                 'content' => $field['content'],
    //                 'field_type' => $field['field_type'],
    //                 'constraints' => isset($field['constraints']) ? $field['constraints'] : []
    //             ];
    //         }
    //     }

    //     return [
    //         'id' => $product['id'],
    //         'title' => $product['title'],
    //         'status' => $product['status'],
    //         'last_modif' => $product['last_modif'],
    //         'is_custom' => $product['is_custom'],
    //         'internal_code' => $product['internal_code'],
    //         'public_type' => $product['public_type'],
    //         'accreditation_month_duration' => $product['accreditation_month_duration'],
    //         'short_title' => $product['short_title'],
    //         'domain' => $product['domain'],
    //         'sub_domain_id' => $product['sub_domain_id'],
    //         'type' => $product['type'],
    //         'funders' => $product['funders'],
    //         'funders_list' => $product['funders_list'],
    //         'link_object' => $product['link_object'], 
    //         'similar_products_relation' => [$product['similar_products_relation']],
    //         'fields' => $fields,
    //     ];
    // }

}
