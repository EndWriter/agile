<?php

namespace App\Http\Controllers\Api;


use App\Http\Controllers\Controller;
use App\Http\Requests\AuthenticatedRequest;
use App\Http\Resources\UserCollection;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Models\UserRight;
use App\Sorts\EmailSort;
use App\Sorts\NameSort;
use App\Sorts\SurnameSort;
use App\Sorts\UserStatusSort;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\QueryBuilder;
use Validator;






class UserController extends Controller
{
    /**
     * @OA\Get(
     *      path="/users",
     *      operationId="index",
     *      tags={"Users"},
     *      summary="Liste les utilisateurs",
     *      description="Listing paginé",
     *      security={{"bearerAuth":{}}},
     *      @OA\Parameter(
     *         name="page", in="query", description="Numéro de la page", required=false,
     *          @OA\Schema(
     *             type="integer"
     *         )
     *      ),
     *      @OA\Parameter(
     *         name="limit", in="query", description="Nom d'élements par page", required=false, @OA\Schema(
     *             type="integer"
     *         )
     *      ),
     *      @OA\Parameter(
     *         name="search", in="query", description="Recherche globale", required=false, @OA\Schema(
     *             type="string"
     *         )
     *      ),
     *      @OA\Response(
     *          response=200,
     *          description="Ok",
     *          @OA\JsonContent(
     *              @OA\Property( property="current_page", type="integer"),
     *              @OA\Property( property="data", type="array", @OA\Items(ref="#/components/schemas/User")),
     *              @OA\Property( property="first_page_url", type="string"),
     *              @OA\Property( property="from", type="integer"),
     *              @OA\Property( property="last_page", type="integer"),
     *              @OA\Property( property="last_page_url", type="string"),
     *              @OA\Property( property="next_page_url", type="string"),
     *          ),
     *      ),
     *      @OA\Response(
     *          response=401,
     *          description="Unauthenticated",
     *          @OA\JsonContent()
     *      ),
     *      @OA\Response(
     *          response=422,
     *          description="Unprocessable Content",
     *          @OA\JsonContent()
     *      ),
     * )
     */

    // public function index(IndexUserRequest $request): JsonResponse
    // {
    //     $limit = $request->get('limit') ? $request->get('limit') : 10;
    //     $clientsPaginated = User::search($request->get('search'))
    //         ->paginate($limit);

    //     return $this->success($clientsPaginated);
    // }

    public function getAll(Request $request, int $page): JsonResponse
    {
        $user = $request->user();
        if (!$user->hasRights("READ", "ADMIN")) {
            return response()->json([
                'status' => 422,
                'error' => "Vous n'avez pas les droits pour effectuez cette action",
            ]);
        }
        $query = User::query()->withTrashed()->with(['rights' => function ($query) {
            $query->orderByRaw("
                CASE
                    WHEN \"right\" = 'CONTENT' THEN 1
                    WHEN \"right\" = 'PRODUCT' THEN 2
                    WHEN \"right\" = 'OFFER' THEN 3
                    WHEN \"right\" = 'COMMERCIAL' THEN 3
                    ELSE 4
                END
            ");
        }]);

        $user = QueryBuilder::for($query)
            ->allowedSorts(
                AllowedSort::custom('last_name', new NameSort()),
                AllowedSort::custom('first_name', new SurnameSort()),
                AllowedSort::custom('email', new EmailSort()),
                AllowedSort::custom('status', new UserStatusSort())
            )
            ->orderBy("users.deleted_at", "DESC")
            ->paginate(40, ['*'], 'page', $page);

        return response()->json([
            'status' => 200,
            'message' => 'request validated',
            'max_pages' => $user->lastPage(),
            'total_elements' => $user->total(),
            'content' => new UserCollection($user, true)
        ]);
    }

    public function getAllSearch(Request $request, string $searchable, int $page): JsonResponse
    {
        $user = $request->user();
        if (!$user->hasRights("READ", "ADMIN")) {
            return response()->json([
                'status' => 422,
                'error' => "Vous n'avez pas les droits pour effectuez cette action",
            ]);
        }
        $columns = ['users.first_name', 'users.last_name', 'users.email'];

        $query = User::query()->withTrashed()->with(['rights' => function ($query) {
            $query->orderByRaw("
                CASE
                    WHEN \"right\" = 'CONTENT' THEN 1
                    WHEN \"right\" = 'PRODUCT' THEN 2
                    WHEN \"right\" = 'OFFER' THEN 3
                    ELSE 4
                END
            ");
        }]);
        $searchTerm = trim($searchable);

        $query->where(function ($query) use ($searchTerm, $columns) {
            foreach ($columns as $column) {
                // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) ILIKE unaccent(?)', ['%' . $searchTerm . '%']);
                $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
            }
        });
        $user = QueryBuilder::for($query)
            ->allowedSorts(AllowedSort::custom('last_name', new NameSort()),  AllowedSort::custom('first_name', new SurnameSort()), AllowedSort::custom('email', new EmailSort()))
            ->paginate(40, ['*'], 'page', $page);

        return response()->json([
            'status' => 200,
            'message' => 'request validated',
            'max_pages' => $user->lastPage(),
            'total_elements' => $user->total(),
            'content' => new UserCollection($user, true)
        ]);
    }

    /**
     * @OA\Post(
     *      path="/users",
     *      operationId="store",
     *      tags={"Users"},
     *      summary="Ajout d'un nouvel utilisateur",
     *      description="Add user",
     *      security={{"bearerAuth":{}}},
     *      @OA\RequestBody(
     *          required=true,
     *          @OA\JsonContent(
     *              required={"first_name", "last_name", "email"},
     *              @OA\Property(property="first_name", type="string", example="User"),
     *              @OA\Property(property="last_name", type="string", example="Name"),
     *              @OA\Property(property="email", type="string", format="email", example="user@email.com"),
     *          ),
     *      ),
     *      @OA\Response(
     *          response=201,
     *          description="Created",
     *          @OA\JsonContent(
     *              @OA\Property( property="user", type="object", ref="#/components/schemas/User"),
     *          )
     *      ),
     *      @OA\Response(
     *          response=401,
     *          description="Unauthenticated",
     *          @OA\JsonContent()
     *      ),
     *      @OA\Response(
     *          response=422,
     *          description="Unprocessable Content",
     *          @OA\JsonContent()
     *      ),
     *      @OA\Response(
     *          response=409,
     *          description="Conflict",
     *          @OA\JsonContent()
     *      ),
     * )
     */

    // public function store(StoreUserPostRequest $request): JsonResponse
    // {
    //     $userToStore = User::where('email', $request->input('email'))->withTrashed()->first();

    //     if ($userToStore) {
    //         if ($userToStore->trashed()) {
    //             $userToStore->restore();
    //             $userToStore->update($request->input());
    //             $userToStore->refresh();

    //             return $this->created($userToStore);
    //         }

    //         return $this->conflict('user_already_exist');
    //     }

    //     $data = $request->input();

    //     $storedUser = User::create($data);

    //     return $this->created($storedUser);
    // }
    function generateRandomPassword($length = 8)
    {
        $uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        $lowercase = 'abcdefghijklmnopqrstuvwxyz';
        $numbers = '0123456789';

        $allCharacters = $uppercase . $lowercase . $numbers;
        $password = '';

        $password .= $uppercase[random_int(0, strlen($uppercase) - 1)];
        $password .= $lowercase[random_int(0, strlen($lowercase) - 1)];
        $password .= $numbers[random_int(0, strlen($numbers) - 1)];

        for ($i = 3; $i < $length; $i++) {
            $password .= $allCharacters[random_int(0, strlen($allCharacters) - 1)];
        }

        return str_shuffle($password);
    }

    public function create(Request $request): JsonResponse
    {
        $user = $request->user();
        if (!$user->hasRights("EDIT", "ADMIN")) {
            return response()->json([
                'status' => 422,
                'error' => "Vous n'avez pas les droits pour effectuez cette action",
            ]);
        }
        $messages = [
            'size' => 'Un élément ne respecte pas la taille indiquée',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];

        $validator = Validator::make($request->all(), [
            'first_name' => 'required|string',
            'last_name' => 'required|string',
            'email' => 'required|string|email|unique:users',
        ], $messages);

        if ($validator->fails()) {
            return response()->json([
                'status' => 422,
                'error' => $validator->errors()->first()
            ]);
        }

        $requestData = $validator->validated();

        $user = new User();
        $user->first_name = $requestData['first_name'];
        $user->last_name = $requestData['last_name'];
        $user->email = $requestData['email'];

        $pass = $this->generateRandomPassword();
        $user->password = Hash::make($pass);
        $user->save();

        $rights = ['PRODUCT', 'COMMERCIAL'];

        UserRight::where('user_id', $user->id)->delete();

        foreach ($rights as $right) {
            UserRight::create([
                'user_id' => $user->id,
                'right' => $right,
                'right_level' => 'READ',
            ]);
        }

        $mail = new MailController();
        $mail->sendMailToUser($user, $pass);

        return response()->json([
            'status' => 201,
            'message' => 'Votre utilisateur a bien été ajouté',
            'content' => new UserResource($user, true),
        ]);
    }

    public function archive(Request $request, int $id)
    {
        $user = $request->user();
        if (!$user->hasRights("EDIT", "ADMIN")) {
            return response()->json([
                'status' => 422,
                'error' => "Vous n'avez pas les droits pour effectuez cette action",
            ]);
        }
        $user = User::withTrashed()->find($id);
        if ($user == null) {
            return response()->json([
                'status' => 404,
                'error' => "Votre utilisateur n'as pas été trouvé",
                // 'content' => new UserResource($user, false),
            ]);
        }
        $user->deleted_at = $user->deleted_at == null ? Carbon::now() : null;
        $user->save();
        return response()->json([
            'status' => 201,
            'message' => $user->deleted_at == null ? 'Votre utilisateur a bien été désarchivé' : 'Votre utilisateur a bien été archivé',
            'content' => new UserResource($user, true),
        ]);
    }

    /**
     * @OA\Put(
     *      path="/users/{id}",
     *      operationId="update",
     *      tags={"Users"},
     *      summary="Mise à jour d'un utilisateur",
     *      description="update user",
     *      security={{"bearerAuth":{}}},
     *      @OA\Parameter(
     *          name="id", in="path", description="User ID", required=true,
     *          @OA\Schema(
     *              type="integer",
     *          )
     *      ),
     *      @OA\RequestBody(
     *           required=true,
     *           @OA\JsonContent(
     *               required={"first_name", "last_name", "email"},
     *               @OA\Property(property="first_name", type="string", example="User"),
     *               @OA\Property(property="last_name", type="string", example="Name"),
     *               @OA\Property(property="email", type="string", format="email", example="user@email.com"),
     *           ),
     *      ),
     *      @OA\Response(
     *          response=200,
     *          description="Ok",
     *          @OA\JsonContent(
     *              @OA\Property( property="user", type="object", ref="#/components/schemas/User"),
     *          )
     *      ),
     *      @OA\Response(
     *          response=404,
     *          description="Not found",
     *          @OA\JsonContent()
     *      ),
     *      @OA\Response(
     *          response=422,
     *          description="Unprocessable Content",
     *          @OA\JsonContent()
     *      ),
     *      @OA\Response(
     *          response=409,
     *          description="Conflict",
     *          @OA\JsonContent()
     *      ),
     *      @OA\Response(
     *          response=401,
     *          description="Unauthenticated",
     *          @OA\JsonContent()
     *      ),
     * )
     */

    public function update(Request $request, $id): JsonResponse
    {
        $user = $request->user();
        if (!$user->hasRights("EDIT", "ADMIN") && $user->id !== $id) {
            return response()->json([
                'status' => 422,
                'error' => "Vous n'avez pas les droits pour effectuez cette action",
            ]);
        }

        $messages = [
            'size' => 'Un élément ne respecte pas la taille indiquée',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];

        $validator = Validator::make($request->all(), [
            'first_name' => 'required|string',
            'last_name' => 'required|string',
            'email' => 'required|string',
            'phone' => 'nullable|string',
        ], $messages);

        if ($validator->fails()) {
            return response()->json([
                'status' => 422,
                'error' => $validator->errors()->first()
            ]);
        }

        $requestData = $validator->validated();

        $user = User::findOrFail($id);

        $user->first_name = $requestData['first_name'];
        $user->last_name = $requestData['last_name'];
        $user->email = $requestData['email'];
        if ($requestData['phone'] !== null) {
            $requestData['phone'] = preg_replace("/[\s\D]/", "", $requestData['phone']);
            if (strlen($requestData['phone']) !== 10) {
                return response()->json([
                    'status' => 422,
                    'error' => "votre numéro de téléphone est incorrect"
                ], 422);
            }
            $user->phone = $requestData['phone'];
        }
        $user->save();

        return response()->json([
            'status' => 200,
            'message' => 'Votre utilisateur a bien été mis à jour',
            'content' => new UserResource($user, true),
        ]);
    }

    public function update_rights(Request $request, int $user_id, string $right, string $right_level): JsonResponse
    {
        $user = $request->user();
        if (!$user->hasRights("EDIT", "ADMIN")) {
            return response()->json([
                'status' => 422,
                'error' => "Vous n'avez pas les droits pour effectuez cette action",
            ]);
        }
        $validLevels = ['READ', 'EDIT', 'NONE'];
        // dd($user->rights->contains('ADMIN'));

        if (!in_array($right_level, $validLevels)) {
            return response()->json([
                'status' => 422,
                'error' => "Le niveau de droit fourni est invalide",
            ]);
        }

        $userData = User::find($user_id);
        if (!$userData) {
            return response()->json([
                'status' => 404,
                'message' => 'Utilisateur non trouvé',
            ]);
        }

        $userRight = UserRight::where('user_id', $user_id)
            ->where('right', $right)
            ->first();
        if ($right_level == "NONE" && $userRight) {
            $userRight->delete();
            $userRight->right_level = null;
        } else {
            if ($userRight) {
                $userRight->right_level = $right_level;
                $userRight->save();
            } else {
                $userRight = UserRight::create([
                    'user_id' => $user_id,
                    'right' => $right,
                    'right_level' => $right_level,
                ]);
            }
        }

        return response()->json([
            'status' => 200,
            'message' => 'Droit mis à jour avec succès',
            'content' => $userRight,
        ]);
    }

    public function getMailUsers(Request $request): JsonResponse
    {
        $user = $request->user();
        if (!$user->hasRights("EDIT", "ADMIN")) {
            return response()->json([
                'status' => 422,
                'error' => "Vous n'avez pas les droits pour effectuez cette action",
            ]);
        }

        $users = User::all();
        
        $emails = $users->pluck('email')->toArray();
        
        return response()->json([
            'status' => 200,
            'message' => 'Emails récupérés avec succès',
            'content' => $emails,
        ]);
    }



    /**
     * @OA\Delete(
     *      path="/users/{id}",
     *      operationId="destroy",
     *      tags={"Users"},
     *      summary="Supprime un utilisateur",
     *      description="Remove user",
     *      security={{"bearerAuth":{}}},
     *      @OA\Parameter(
     *          name="id", in="path", description="User ID", required=true,
     *          @OA\Schema(
     *              type="integer",
     *              default="",
     *          )
     *      ),
     *      @OA\Response(
     *          response=204,
     *          description="No Content",
     *          @OA\JsonContent()
     *      ),
     *      @OA\Response(
     *          response=401,
     *          description="Unauthenticated",
     *          @OA\JsonContent()
     *      ),
     *      @OA\Response(
     *          response=403,
     *          description="Forbidden",
     *          @OA\JsonContent()
     *      ),
     *      @OA\Response(
     *          response=404,
     *          description="Not found",
     *          @OA\JsonContent()
     *      ),
     * )
     */

    /**
     * @OA\Get(
     *      path="/users/{id}",
     *      operationId="get",
     *      tags={"Users"},
     *      summary="Récupérer l'utilisateur avec son id",
     *      description="Get user from the given id",
     *      security={{"bearerAuth":{}}},
     *      @OA\Parameter(
     *          name="id", in="path", description="User ID", required=true,
     *          @OA\Schema(
     *              type="integer",
     *          )
     *      ),
     *      @OA\Response(
     *          response=200,
     *          description="OK",
     *          @OA\JsonContent(
     *              @OA\Property( property="user", type="object", ref="#/components/schemas/User"),
     *          )
     *      ),
     *      @OA\Response(
     *          response=404,
     *          description="Not found",
     *          @OA\JsonContent()
     *      ),
     *      @OA\Response(
     *          response=401,
     *          description="Unauthenticated",
     *          @OA\JsonContent()
     *      ),
     * )
     */
    public function show($id, AuthenticatedRequest $request): JsonResponse
    {
        $user =  User::find($id);

        if (!$user) {
            return $this->notFound('user_not_found');
        }

        return $this->success($user);
    }
}
