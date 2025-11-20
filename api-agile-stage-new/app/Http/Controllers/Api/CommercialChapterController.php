<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Enums\ProgramChapterType;
use App\Enums\ProgramStatus;
use App\Enums\PublicType;
use App\Filters\CertificationTypeFilter;
use App\Models\CertificationType;
use App\Models\CommercialChapter;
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



class CommercialChapterController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function getAll(Request $request, int $page)
    {
        $user = $request->user();

        $query = CommercialChapter::query()->select('commercial_chapters.id', 'commercial_chapters.title', 'commercial_chapters.updated_at as last_modif', 'commercial_chapters.status', 'commercial_chapters.public_type', 'certification_types.name as certif_type')->leftJoin(
            "certification_types",
            "commercial_chapters.certification_type_id",
            "=",
            "certification_types.id"
        )->where(function ($query) use ($user) {
            $query->where('status', ProgramStatus::from('valide'))
                ->orWhere('created_by', $user['id']);
        });

        $commercialChapters = QueryBuilder::for($query)
            ->defaultSort('-status')
            ->allowedSorts('title', 'updated_at', 'status')
            ->allowedFilters(["status", "public_type", AllowedFilter::custom('certif_type', new CertificationTypeFilter())])
            ->paginate(20, ['*'], 'page', $page);
        return response()->json(
            [
                'status' => 201,
                'message' => 'Voici la liste des fiches-commerciales',
                'max_pages' => $commercialChapters->lastPage(),
                'total_elements' => $commercialChapters->total(),

                'content' => $commercialChapters->items(),
            ]
        );
    }

    /**
     * Display a listing of the resource.
     */
    public function getValide(int $page)
    {
        $query = CommercialChapter::query()->select('commercial_chapters.id', 'commercial_chapters.title', 'commercial_chapters.updated_at as last_modif', 'commercial_chapters.status', 'commercial_chapters.public_type', 'certification_types.name as certif_type')->leftJoin(
            "certification_types",
            "commercial_chapters.certification_type_id",
            "=",
            "certification_types.id"
        )
            ->where("status", "valide");

        $commercialChapters = QueryBuilder::for($query)
            ->defaultSort('-status')
            ->allowedSorts('title', 'updated_at', 'status')
            ->allowedFilters(["status", "public_type", AllowedFilter::custom('certif_type', new CertificationTypeFilter())])
            ->paginate(20, ['*'], 'page', $page);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Voici la liste des fiches-commerciales valides',
                'max_pages' => $commercialChapters->lastPage(),
                'total_elements' => $commercialChapters->total(),

                'content' => $commercialChapters->items(),
            ]
        );
    }

    public function getValideSearch(string $searchable, int $page)
    {
        $columns = ['commercial_chapters.title'];

        $query = CommercialChapter::query()->select('commercial_chapters.id', 'commercial_chapters.title', 'commercial_chapters.updated_at as last_modif', 'commercial_chapters.status', 'commercial_chapters.public_type', 'certification_types.name as certif_type')->leftJoin(
            "certification_types",
            "commercial_chapters.certification_type_id",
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

        $commercialChapters = QueryBuilder::for($query)
            ->defaultSort('-status')
            ->allowedSorts('title', 'updated_at', 'status')
            ->allowedFilters(["status", "public_type", AllowedFilter::custom('certif_type', new CertificationTypeFilter())])
            ->paginate(20, ['*'], 'page', $page);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Voici la liste des fiches-commerciales valides',
                'max_pages' => $commercialChapters->lastPage(),
                'total_elements' => $commercialChapters->total(),

                'content' => $commercialChapters->items(),
            ]
        );
    }

    public function getAllSearch(Request $request, string $searchable, int $page)
    {
        $user = $request->user();
        $columns = ['commercial_chapters.title'];

        $query = CommercialChapter::query()->select('id', 'title', 'updated_at as last_modif', 'status', 'public_type', 'type');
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
        $commercialChapters = QueryBuilder::for($query)
            ->defaultSort('-status')
            ->allowedSorts('title', 'updated_at', 'status')
            ->allowedFilters(["status", "public_type", AllowedFilter::custom('certif_type', new CertificationTypeFilter())])
            ->paginate(20, ['*'], 'page', $page);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Voici la liste des fiches-commerciales triés par une recherche',
                'max_pages' => $commercialChapters->lastPage(),
                'total_elements' => $commercialChapters->total(),

                'content' => $commercialChapters->items(),
            ]
        );
    }


    public function get(CommercialChapter $commercialChapter)
    {
        // Fetch the commercial chapter
        $chapter = CommercialChapter::query()
            ->select('id', 'title', 'json', 'updated_at as last_modif', 'status', 'public_type', 'type')
            ->where("id", $commercialChapter->id)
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

        // Assign the modified pages back to the commercial chapter
        $chapter->json = json_encode($json, JSON_UNESCAPED_UNICODE);

        // Return response as JSON
        return response()->json([
            'status' => 201,
            'message' => 'Voici votre fiche-commerciale',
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

        $commercialChapters = CommercialChapter::findMany($requestData['ids']);

        foreach ($commercialChapters as $commercialChapter) {


            // Decode the JSON of pages
            $json = json_decode($commercialChapter->json, true);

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
            // Assign the modified pages back to the commercial chapter
            $commercialChapter->json = json_encode($json, JSON_UNESCAPED_UNICODE);
        }


        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => $commercialChapters,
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
            $explodeString = explode('_', $index); // format : page_(int)pageIndex_image_(int)imageIndex
            $id = $this->storeImage($file, $actualJson["pages"][$explodeString[1]]["resize"]); // Dedicated function to apply transform and store image in db

            // Find the place in the json for the files and stock the path
            if ($actualJson["pages"][$explodeString[1]]['type'] == "Free page 3") {
                $actualJson["pages"][$explodeString[1]]["image_source_" . ($explodeString[3] + 3)] =  $id;
            } else {
                $actualJson["pages"][$explodeString[1]]['image_source'] = $id;
            }
            $filesToAttach[] = $id; // Store id in the array to attach images to the chapter
        }

        $user = request()->user();

        // Add attributes to the new commercialChapter
        $commercialChapter = new CommercialChapter();
        $commercialChapter->title = $requestData['title'];
        $commercialChapter->json = json_encode($actualJson, JSON_UNESCAPED_UNICODE);
        $commercialChapter->type = ProgramChapterType::from('Commercial');
        if (isset($requestData['public_type']) && $requestData['public_type'] !== null && $requestData['public_type'] !== "null") {
            $commercialChapter->public_type = PublicType::from(value: $requestData['public_type']);
        }
        $certificationType = CertificationType::where('name', $requestData['certif_type'])->first();
        if ($certificationType !== null) {
            $commercialChapter->certification_type_id = $certificationType->id;
        }
        $commercialChapter->status = ProgramStatus::from('brouillon');
        $commercialChapter->created_by = $user->id;
        $commercialChapter->save();

        // Link the new images to the commercial_chapters
        $commercialChapter->images()->attach(ModelsImage::findMany($filesToAttach));

        $historyController = new HistorieController();
        $historyController->addEvent($commercialChapter->id, "commercial chapter", $user);
        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre fiche commerciale a bien été ajouté',
                'content' => $commercialChapter,
            ]
        );
    }

    public function update(Request $request, CommercialChapter $commercialChapter)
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
        $previousJson = json_decode($commercialChapter->json, true);
        $filesToAttach = [];
        $filesToDetach = [];

        // Get the pages from commercialChapter
        $pages = json_decode($commercialChapter->json);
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
            $explodeString = explode('_', $index); // format : page_(int)pageIndex_image_(int)imageIndex
            $id = $this->storeImage($file, $actualJson["pages"][$explodeString[1]]['resize']); // Dedicated function to apply transform and store image in db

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

        // Add attributes to the new commercialChapter
        $commercialChapter->title = $requestData['title'];
        $commercialChapter->json = json_encode($actualJson, JSON_UNESCAPED_UNICODE);
        $commercialChapter->type = ProgramChapterType::from('Commercial');
        if (isset($requestData['public_type']) &&  $requestData['public_type'] !== null && $requestData['public_type'] !== "null") {
            $commercialChapter->public_type = PublicType::from(value: $requestData['public_type']);
        }
        $certificationType = CertificationType::where('name', $requestData['certif_type'])->first();
        if ($certificationType !== null) {
            $commercialChapter->certification_type_id = $certificationType->id;
        }
        $commercialChapter->status = ProgramStatus::from($requestData['status']);
        $commercialChapter->created_by = $user->id;
        $commercialChapter->save();

        // Link the new images to the commercial_chapter
        $commercialChapter->images()->syncWithoutDetaching(ModelsImage::findMany($filesToAttach));

        $historyController = new HistorieController();
        $historyController->addEvent($commercialChapter->id, "commercial chapter", $user);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre fiche commerciale a bien été modifié',
                'content' => $commercialChapter,
            ]
        );
    }

    public function duplicate(Request $request, CommercialChapter $commercialChapter): JsonResponse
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
        $findChapter = CommercialChapter::where('title', $requestData['title'])->first();

        if ($findChapter !== null) {
            return response()->json(
                [
                    'status' => 409,
                    'error' => 'Une fiche commerciale avec le même titre existe déjà'
                ]
            );
        }

        // Copy the commercial chapter and assign it all his new values
        $newCommercialChapter = $commercialChapter->replicate();
        $newCommercialChapter->title = $requestData['title'];
        // Add default status at brouillon
        $newCommercialChapter->status = ProgramStatus::from('brouillon');
        $newCommercialChapter->save();

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre fiche commerciale a bien été dupliqué',
                'content' => $newCommercialChapter,
            ]
        );
    }

    public function changeStatus(CommercialChapter $commercialChapter, $type): JsonResponse
    {
        $user = request()->user();
        $commercialChapter->status = ProgramStatus::from($type);
        $commercialChapter->updated_at = Carbon::now('Europe/Paris');

        $commercialChapter->updated_by = $user->id;
        if ($type == "archive") {
            $commercialChapter->archived_at = Carbon::now('Europe/Paris');
            $commercialChapter->archived_by = $user->id;
        }
        $commercialChapter->save();

        $historyController = new HistorieController();
        $historyController->addEvent($commercialChapter->id, "commercial chapter", $user);

        return response()->json(
            [
                'status' => 200,
                'message' => 'Votre module a bien été mis à jour',
                'content' => $commercialChapter,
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


    public function storeImage($file, $resize): int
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

        // Resize image or not
        if($resize === true) {
            // Calculate optimal size for the pdf and optimize stockage
            [$newHeight, $newWidth] = $this->calculateOptimalSize($imageHeight, $imageWidth);
    
            // Resize the image before store it and convert it to binary
            $resizedImage = Image::read($file)
                ->resize($newWidth, $newHeight)
                ->encode()->toDataUri();
        } else {
            $resizedImage = Image::read($file)
                ->encode()->toDataUri();
        }
            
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

    public function updateSetting(Request $request, CommercialChapter $commercialChapter)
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

        $commercialChapter->title = $requestData['title'];

        if (isset($requestData['type']) && !empty($requestData['type'])) {
            $certificationType = CertificationType::where('name', $requestData['type'])->first();
            if ($certificationType !== null) {
                $commercialChapter->certification_type_id = $certificationType->id;
            }
        }
        if (isset($requestData['public_type']) && !empty($requestData['public_type'])) {
            $commercialChapter->public_type = PublicType::from(value: $requestData['public_type']);
        }

        $commercialChapter->save();

        return response()->json(
            [
                'status' => 200,
                'message' => 'Votre programme a bien été modifié',
                'content' => $commercialChapter,
            ]
        );
    }
}
