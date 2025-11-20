<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Enums\ProgramChapterType;
use App\Enums\ProgramStatus;
use App\Enums\PublicType;
use App\Filters\CertificationTypeFilter;
use App\Models\CertificationType;
use App\Models\ContractualChapter;
use App\Models\Image as ModelsImage;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File as FacadesFile;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\File;
use Intervention\Image\Laravel\Facades\Image;

use Sentry\Util\JSON;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\QueryBuilder;
use Symfony\Component\HttpFoundation\JsonResponse;
use Spatie\QueryBuilder\Filters\Filter;
use Validator;



class ContractualChapterController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function getAll(Request $request, int $page)
    {
        $user = $request->user();

        $query = ContractualChapter::query()->select('contractual_chapters.id', 'contractual_chapters.title', 'contractual_chapters.updated_at as last_modif', 'contractual_chapters.status', 'contractual_chapters.public_type', 'certification_types.name as certif_type')->leftJoin(
            "certification_types",
            "contractual_chapters.certification_type_id",
            "=",
            "certification_types.id"
        )->where(function ($query) use ($user) {
            $query->where('status', ProgramStatus::from('valide'))
                ->orWhere('created_by', $user['id']);
        });

        $contractualChapters = QueryBuilder::for($query)
            ->defaultSort('-status')
            ->allowedSorts('title', 'updated_at', 'status')
            ->allowedFilters(["status", "public_type", AllowedFilter::custom('certif_type', new CertificationTypeFilter())])
            ->paginate(20, ['*'], 'page', $page);
        return response()->json(
            [
                'status' => 201,
                'message' => 'Voici la liste des fiches-contractuales',
                'max_pages' => $contractualChapters->lastPage(),
                'total_elements' => $contractualChapters->total(),

                'content' => $contractualChapters->items(),
            ]
        );
    }

    /**
     * Display a listing of the resource.
     */
    public function getValide(int $page)
    {
        $query = ContractualChapter::query()->select('contractual_chapters.id', 'contractual_chapters.title', 'contractual_chapters.updated_at as last_modif', 'contractual_chapters.status', 'contractual_chapters.public_type', 'certification_types.name as certif_type')->leftJoin(
            "certification_types",
            "contractual_chapters.certification_type_id",
            "=",
            "certification_types.id"
        )
            ->where("status", "valide");

        $contractualChapters = QueryBuilder::for($query)
            ->defaultSort('-status')
            ->allowedSorts('title', 'updated_at', 'status')
            ->allowedFilters(["status", "public_type", AllowedFilter::custom('certif_type', new CertificationTypeFilter())])
            ->paginate(20, ['*'], 'page', $page);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Voici la liste des fiches-contractuales valides',
                'max_pages' => $contractualChapters->lastPage(),
                'total_elements' => $contractualChapters->total(),

                'content' => $contractualChapters->items(),
            ]
        );
    }

    public function getValideSearch(string $searchable, int $page)
    {
        $columns = ['contractual_chapters.title'];

        $query = ContractualChapter::query()->select('contractual_chapters.id', 'contractual_chapters.title', 'contractual_chapters.updated_at as last_modif', 'contractual_chapters.status', 'contractual_chapters.public_type', 'certification_types.name as certif_type')->leftJoin(
            "certification_types",
            "contractual_chapters.certification_type_id",
            "=",
            "certification_types.id"
        )
            ->where("status", "valide");
        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });

        $contractualChapters = QueryBuilder::for($query)
            ->defaultSort('-status')
            ->allowedSorts('title', 'updated_at', 'status')
            ->allowedFilters(["status", "public_type", AllowedFilter::custom('certif_type', new CertificationTypeFilter())])
            ->paginate(20, ['*'], 'page', $page);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Voici la liste des fiches-contractuales valides',
                'max_pages' => $contractualChapters->lastPage(),
                'total_elements' => $contractualChapters->total(),

                'content' => $contractualChapters->items(),
            ]
        );
    }

    public function getAllSearch(Request $request, string $searchable, int $page)
    {
        $user = $request->user();
        $columns = ['contractual_chapters.title'];

        $query = ContractualChapter::query()->select('id', 'title', 'updated_at as last_modif', 'status', 'public_type', 'type');
        $searchTerm = trim($searchable);
        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        })->where(function ($query) use ($user) {
            $query->where('status', ProgramStatus::from('valide'))
                ->orWhere('created_by', $user['id']);
        });
        $contractualChapters = QueryBuilder::for($query)
            ->defaultSort('-status')
            ->allowedSorts('title', 'updated_at', 'status')
            ->allowedFilters(["status", "public_type", AllowedFilter::custom('certif_type', new CertificationTypeFilter())])
            ->paginate(20, ['*'], 'page', $page);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Voici la liste des fiches-contractuales triés par une recherche',
                'max_pages' => $contractualChapters->lastPage(),
                'total_elements' => $contractualChapters->total(),

                'content' => $contractualChapters->items(),
            ]
        );
    }


    public function get(ContractualChapter $contractualChapter)
    {
        // Fetch the contractual chapter
        $chapter = ContractualChapter::query()
            ->select('id', 'title', 'json', 'updated_at as last_modif', 'status', 'public_type', 'type')
            ->where("id", $contractualChapter->id)
            ->first();

        // Decode the JSON of pages
        $json = json_decode($chapter->json, true);

        // Iterate through pages and replace image id by actual images
        foreach ($json['pages'] as $pageIndex => $page) {
            foreach ($page as $key => $item) {
                if (str_contains($key, 'image_source')) {
                    if (!is_int($item)) {
                        continue;
                    }
                    $image = ModelsImage::find(is_numeric((int) $item) ? $item : null);
                    if ($image) {
                        // Convert image binary data to base64, ensure the data is a string first
                        $imageData = is_resource($image->image_data)
                            ? stream_get_contents($image->image_data)
                            : $image->image_data;
                        $html_data = htmlspecialchars($imageData);
                        // Convert to base64
                        $json['pages'][$pageIndex][$key] = $html_data;
                    }
                }
            }
        }

        // Assign the modified pages back to the contractual chapter
        $chapter->json = json_encode($json, JSON_UNESCAPED_UNICODE);

        // Return response as JSON
        return response()->json([
            'status' => 201,
            'message' => 'Voici votre fiche-contractuale',
            'content' => $chapter,
        ]);
    }


    public function getMultiple(Request $request): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'ids' => 'required|array',
        ]);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        }
        $requestData = $validator->validate();

        $contractualChapters = ContractualChapter::findMany($requestData['ids']);

        foreach ($contractualChapters as $contractualChapter) {


            // Decode the JSON of pages
            $json = json_decode($contractualChapter->json, true);

            // Iterate through pages and replace image id by actual images
            foreach ($json['pages'] as $pageIndex => $page) {
                foreach ($page as $key => $item) {
                    if (str_contains($key, 'image_source')) {
                        if (!is_int($item)) {
                            continue;
                        }
                        $image = ModelsImage::find($item);
                        if ($image) {
                            // Convert image binary data to base64, ensure the data is a string first
                            $imageData = is_resource($image->image_data)
                                ? stream_get_contents($image->image_data)
                                : $image->image_data;
                            $html_data = htmlspecialchars($imageData);
                            // Convert to base64
                            $json['pages'][$pageIndex][$key] = $html_data;
                        }
                    }
                }
            }
            // Assign the modified pages back to the contractual chapter
            $contractualChapter->json = json_encode($json, JSON_UNESCAPED_UNICODE);
        }


        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => $contractualChapters,
            ]
        );
    }


    public function create(Request $request)
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];


        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'public_type' => 'nullable|string',
            'certif_type' => 'nullable|string',
            'formData' => 'required|json',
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
        $actualJson = json_decode($requestData['formData'], true);
        $filesToAttach = [];

        foreach ($request->file() as $index => $file) {
            $id = $this->storeImage($file); // Dedicated function to apply transform and store image in db
            $explodeString = explode('_', $index); // format : page_(int)pageIndex_image_(int)imageIndex

            // Find the place in the json for the files and stock the path
            if ($actualJson["pages"][$explodeString[1]]['type'] == "Free page 3") {
                $actualJson["pages"][$explodeString[1]]["image_source_" . ($explodeString[3] + 3)] =  $id;
            } else {
                $actualJson["pages"][$explodeString[1]]['image_source'] = $id;
            }
            $filesToAttach[] = $id; // Store id in the array to attach images to the chapter
        }

        $user = request()->user();

        // Add attributes to the new contractualChapter
        $contractualChapter = new ContractualChapter();
        $contractualChapter->title = $requestData['title'];
        $contractualChapter->json = json_encode($actualJson, JSON_UNESCAPED_UNICODE);
        $contractualChapter->type = ProgramChapterType::from('Contractual');
        if (isset($requestData['public_type']) && $requestData['public_type'] !== null && $requestData['public_type'] !== "null") {
            $contractualChapter->public_type = PublicType::from(value: $requestData['public_type']);
        }
        $certificationType = CertificationType::where('name', $requestData['certif_type'])->first();
        if ($certificationType !== null) {
            $contractualChapter->certification_type_id = $certificationType->id;
        }
        $contractualChapter->status = ProgramStatus::from('brouillon');
        $contractualChapter->created_by = $user->id;
        $contractualChapter->save();

        // Link the new images to the contractual_chapters
        $contractualChapter->images()->attach(ModelsImage::findMany($filesToAttach));

        $historyController = new HistorieController();
        $historyController->addEvent($contractualChapter->id, "contractual chapter", $user);
        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre fiche contractuale a bien été ajouté',
                'content' => $contractualChapter,
            ]
        );
    }

    public function update(Request $request, ContractualChapter $contractualChapter)
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés :attribute",
        ];

        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'public_type' => 'nullable|string',
            'certif_type' => 'nullable|string',
            'status' => [Rule::enum(ProgramStatus::class)],
            'formData' => 'required|json',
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
        $actualJson = json_decode($requestData['formData'], true);
        // Get the previous json to remove link with the images that are deleted
        $previousJson = json_decode($contractualChapter->json, true);
        $filesToAttach = [];
        $filesToDetach = [];

        // Get the pages from contractualChapter
        $pages = json_decode($contractualChapter->json);
        $pages = $pages->pages;


        // Iterate through pages and replace image id by actual images
        foreach ($actualJson['pages'] as $pageIndex => $page) {
            foreach ($page as $key => $item) {
                if (str_contains($key, 'image_source')) {
                    if (isset($previousJson['pages'][$pageIndex][$key]) && is_int($previousJson['pages'][$pageIndex][$key])) {
                        $actualJson['pages'][$pageIndex][$key] = $previousJson['pages'][$pageIndex][$key];
                    }
                }
            }
        }


        foreach ($request->file() as $index => $file) {
            $id = $this->storeImage($file); // Dedicated function to apply transform and store image in db
            $explodeString = explode('_', $index); // format : page_(int)pageIndex_image_(int)imageIndex

            // Find the place in the json for the files and stock the path
            if ($actualJson["pages"][$explodeString[1]]['type'] == "Free page 3") {
                // Assign the new id in the json
                $actualJson["pages"][$explodeString[1]]["image_source_" . ($explodeString[3] + 3)] =  $id;
                if (isset($previousJson["pages"][$explodeString[1]]["image_source_" . ($explodeString[3] + 3)])) {
                    // Add the files to detach in the array
                    $filesToDetach[] = $previousJson["pages"][$explodeString[1]]["image_source_" . ($explodeString[3] + 3)];
                }
            } else {
                // Assign the new id in the json
                $actualJson["pages"][$explodeString[1]]['image_source'] = $id;

                if (isset($previousJson["pages"][$explodeString[1]]['image_source'])) {
                    // Add the files to detach in the array
                    $filesToDetach[] = $previousJson["pages"][$explodeString[1]]['image_source'];
                }
            }
            $filesToAttach[] = $id; // Store id in the array to attach images to the chapter
        }

        $user = request()->user();

        // Add attributes to the new contractualChapter
        $contractualChapter->title = $requestData['title'];
        $contractualChapter->json = json_encode($actualJson, JSON_UNESCAPED_UNICODE);
        $contractualChapter->type = ProgramChapterType::from('Contractual');
        if (isset($requestData['public_type']) &&  $requestData['public_type'] !== null && $requestData['public_type'] !== "null") {
            $contractualChapter->public_type = PublicType::from(value: $requestData['public_type']);
        }
        $certificationType = CertificationType::where('name', $requestData['certif_type'])->first();
        if ($certificationType !== null) {
            $contractualChapter->certification_type_id = $certificationType->id;
        }
        $contractualChapter->status = ProgramStatus::from($requestData['status']);
        $contractualChapter->created_by = $user->id;
        $contractualChapter->save();

        // Link the new images to the contractual_chapter
        $contractualChapter->images()->syncWithoutDetaching(ModelsImage::findMany($filesToAttach));

        $historyController = new HistorieController();
        $historyController->addEvent($contractualChapter->id, "contractual chapter", $user);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre fiche contractuale a bien été modifié',
                'content' => $contractualChapter,
            ]
        );
    }

    public function duplicate(Request $request, ContractualChapter $contractualChapter): JsonResponse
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
        $findChapter = ContractualChapter::where('title', $requestData['title'])->first();

        if ($findChapter !== null) {
            return response()->json(
                [
                    'status' => 409,
                    'error' => 'Une fiche contractuale avec le même titre existe déjà'
                ]
            );
        }

        // Copy the contractual chapter and assign it all his new values
        $newContractualChapter = $contractualChapter->replicate();
        $newContractualChapter->title = $requestData['title'];
        // Add default status at brouillon
        $newContractualChapter->status = ProgramStatus::from('brouillon');
        $newContractualChapter->save();

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre fiche contractuale a bien été dupliqué',
                'content' => $newContractualChapter,
            ]
        );
    }

    public function changeStatus(ContractualChapter $contractualChapter, $type): JsonResponse
    {
        $user = request()->user();
        $contractualChapter->status = ProgramStatus::from($type);
        $contractualChapter->updated_at = Carbon::now('Europe/Paris');

        $contractualChapter->updated_by = $user->id;
        if ($type == "archive") {
            $contractualChapter->archived_at = Carbon::now('Europe/Paris');
            $contractualChapter->archived_by = $user->id;
        }
        $contractualChapter->save();

        $historyController = new HistorieController();
        $historyController->addEvent($contractualChapter->id, "contractual chapter", $user);

        return response()->json(
            [
                'status' => 200,
                'message' => 'Votre module a bien été mis à jour',
                'content' => $contractualChapter,
            ]
        );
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
        $resizedImage = Image::read($file)
            ->resize($newWidth, $newHeight)
            ->encode()->toDataUri();

        // Try to find the same image
        $findIfAlreadyExist = ModelsImage::where("image_data", "=", $resizedImage)->first();

        // If image exist doesnt upload a new one and assign its id
        if ($findIfAlreadyExist) {
            return $findIfAlreadyExist->id;
        }

        // Save image to database
        $image = ModelsImage::create([
            'image_data' => $resizedImage,
            'mime_type' => $mimeType,
        ]);

        return $image->id;
    }

    public function updateSetting(Request $request, ContractualChapter $contractualChapter)
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés, :attribute",
        ];

        $validator = Validator::make($request->all(), [
            'title' => "required|string",
            'type' => "nullable|string",
            'public_type' => "nullable|string",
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

        $contractualChapter->title = $requestData['title'];

        if (isset($requestData['type']) && !empty($requestData['type'])) {
            $certificationType = CertificationType::where('name', $requestData['type'])->first();
            if ($certificationType !== null) {
                $contractualChapter->certification_type_id = $certificationType->id;
            }
        }
        if (isset($requestData['public_type']) && !empty($requestData['public_type'])) {
            $contractualChapter->public_type = PublicType::from(value: $requestData['public_type']);
        }

        $contractualChapter->save();

        return response()->json(
            [
                'status' => 200,
                'message' => 'Votre programme a bien été modifié',
                'content' => $contractualChapter,
            ]
        );
    }
}
