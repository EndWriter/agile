<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Enums\TokenAbility;
use App\Http\Requests\Auth\AuthLoginRequest;
use App\Http\Requests\Auth\AuthOtpRequest;
use App\Http\Requests\AuthenticatedRequest;
use App\Models\UserRight;
use App\Models\UserToken;
use App\Services\OtpService;
use Auth;
use Carbon\Carbon;
use Hash;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Log;

class AuthController extends Controller
{
    /**
     * @OA\Post(
     *      path="/auth/login",
     *      operationId="UserLogin",
     *      tags={"Auth"},
     *      summary="Connexion",
     *      description="",
     *      @OA\RequestBody(
     *          required=true,
     *          @OA\JsonContent(
     *              required={"otp", "email", "token"},
     *              @OA\Property(property="otp", type="string", example="1234"),
     *              @OA\Property(property="token", type="string", example=""),
     *              @OA\Property(property="email", type="string", format="email", example="user@webexpr.fr"),
     *          ),
     *      ),
     *      @OA\Response(
     *          response=200,
     *          description="Ok",
     *          @OA\JsonContent(
     *              @OA\Property( property="user", type="object", ref="#/components/schemas/User"),
     *              @OA\Property(property="token", type="string"),
     *              @OA\Property(property="refresh_token", type="string")
     *          )
     *      ),
     *      @OA\Response(
     *          response=401,
     *          description="Unauthorized",
     *      ),
     *      @OA\Response(
     *          response=422,
     *          description="Unprocessable Entity",
     *      ),
     * )
     */
    public function register(Request $request)
    {        
        $validatedData = $request->validate([
            'first_name' => 'required|string',
            'last_name' => 'required|string',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:8',
        ]);
        $hashedPassword = Hash::make($validatedData['password']);
        $user = User::create([
            'first_name' => $validatedData['first_name'],
            'last_name' => $validatedData['last_name'],
            'email' => $validatedData['email'],
            'password' => $hashedPassword,
        ]);

        return response()->json(['message' => 'User registered successfully']);
    }

    public function loginWithPassword(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
            // 'pole' => 'required|string',
        ]);

        if (!Auth::attempt($credentials)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }
        $user = Auth::user();
        if ($user->deleted_at !== null) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        // Gestion de la maintenance
        // if (!$user->hasRights('EDIT', 'ADMIN')) {
        //     return response()->json(['message' => 'Invalid credentials'], 401);
        // }

        $rights = $user->rights;
        $customRights = [];
        foreach ($rights as $right) {
            $customRights[$right->right] = $right->right_level;
        }
        $token = $user->createToken('API Token', [TokenAbility::ACCESS_API->value]);
        Log::info('loginWithPassword ' . json_encode([
            'id' => $user->id,
            'first_name' => $user->first_name,
            'last_name' => $user->last_name,
            'email' => $user->email,
            'access_token' => $token->plainTextToken,
            'token_type' => 'Bearer',
            'role' => $customRights
        ]));
        return response()->json([
            'id' => $user->id,
            'first_name' => $user->first_name,
            'last_name' => $user->last_name,
            'email' => $user->email,
            'access_token' => $token->plainTextToken,
            'token_type' => 'Bearer',
            'role' => $customRights
        ]);
    }


    public function login(AuthLoginRequest $request): JsonResponse
    {
        $token = UserToken::active()
            ->whereHas('user', function ($query) use ($request) {
                $query->where('email', $request->email);
            })
            ->where('token_login', $request->token)
            ->where('otp', $request->otp)
            ->first();

        if (empty($token)) {
            return $this->unauthorized('invalid_otp_token');
        }

        $user = $token->user;

        if (empty($user->email_verified_at)) {
            $user->email_verified_at = now();
            $user->save();
        }

        $accessToken = $user->createToken(
            'access_token',
            [TokenAbility::ACCESS_API->value],
            Carbon::now()->addMinutes(
                config('sanctum.ac_expiration')
            )
        );

        $refreshToken = $user->createToken(
            'refresh_token',
            [TokenAbility::ISSUE_ACCESS_TOKEN->value],
            Carbon::now()->addMinutes(
                config('sanctum.rt_expiration')
            )
        );

        return $this->success([
            'user' => $user,
            'token' => $accessToken->plainTextToken,
            'refresh_token' => $refreshToken->plainTextToken,
        ]);
    }

    /**
     * @OA\Get(
     *      path="/auth/me",
     *      operationId="UserMe",
     *      tags={"Auth"},
     *      summary="Utilisateur connecté",
     *      description="",
     *      security={{"bearerAuth":{}}},
     *      @OA\Response(
     *          response=200,
     *          description="Ok",
     *          @OA\JsonContent(
     *              @OA\Property( property="user", type="object", ref="#/components/schemas/User"),
     *          )
     *      ),
     *      @OA\Response(
     *          response=401,
     *          description="Unauthorized",
     *      )
     * )
     */
    public function me(AuthenticatedRequest $request): JsonResponse
    {
        return $this->success($request->user());
    }

    /**
     * @OA\Delete(
     *      path="/auth/logout",
     *      operationId="UserLogout",
     *      tags={"Auth"},
     *      summary="Déconnexion",
     *      description="",
     *      security={{"bearerAuth":{}}},
     *      @OA\Response(
     *          response=200,
     *          description="Ok",
     *          @OA\JsonContent(
     *              @OA\Property(property="message", type="string")
     *          )
     *      ),
     *     @OA\Response(
     *          response=401,
     *          description="Unauthorized",
     *     )
     * )
     */
    public function logout(AuthenticatedRequest $request): JsonResponse
    {
        $request->user()->tokens()->delete();

        return $this->success([
            'message' => trans('success.logged_out'),
        ]);
    }

    /**
     * @OA\Post(
     *     path="/auth/otp",
     *     operationId="SendOtp",
     *     tags={"Auth"},
     *     summary="Envoyer un code OTP",
     *     description="",
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             required={"email"},
     *             @OA\Property(property="email", type="email", format="email", example="")
     *         ),
     *     ),
     *    @OA\Response(
     *        response=200,
     *        description="Ok",
     *        @OA\JsonContent(
     *            @OA\Property(property="message", type="string"),
     *            @OA\Property(property="token", type="string"),
     *             @OA\Property(property="status", type="boolean"),
     *        )
     *    ),
     *    @OA\Response(
     *        response=404,
     *        description="User not found",
     *    ),
     *    @OA\Response(
     *      response=422,
     *      description="Unprocessable Entity",
     *    ),
     * )
     */
    public function otp(AuthOtpRequest $request): JsonResponse
    {
        $email = $request->input('email');
        $user = User::where('email', $email)->first();

        if (empty($user)) {
            return $this->notFound('user_not_found');
        }

        $token = (new OtpService())->sendOtp($user);

        return $this->success([
            'status' => true,
            'message' => trans('success.otp_sent'),
            'token' => $token,
        ]);
    }

    /**
     * @OA\Get(
     *     path="/auth/refresh-token",
     *     operationId="RefreshToken",
     *     tags={"Auth"},
     *     summary="Régénérer le token",
     *     description="",
     *     security={{"bearerAuth":{}}},
     *     @OA\Response(
     *          response=200,
     *          description="Ok",
     *          @OA\JsonContent(
     *              @OA\Property(property="message", type="string"),
     *              @OA\Property(property="token", type="string"),
     *              @OA\Property(property="refresh_token", type="string"),
     *          )
     *     ),
     *     @OA\Response(
     *          response=401,
     *          description="Unauthorized",
     *     ),
     * )
     */
    public function refreshToken(Request $request): JsonResponse
    {
        $userToken = $request->user()
            ->tokens()
            ->where('abilities', '["' . TokenAbility::ISSUE_ACCESS_TOKEN->value . '"]')
            ->first();

        $userToken->update(['expires_at' => now()->subMinute()]);

        $accessToken = $request->user()->createToken(
            'access_token',
            [TokenAbility::ACCESS_API->value],
            Carbon::now()->addMinutes(
                config('sanctum.ac_expiration')
            )
        );

        $refreshToken = $request->user()->createToken(
            'refresh_token',
            [TokenAbility::ISSUE_ACCESS_TOKEN->value],
            Carbon::now()->addMinutes(
                config('sanctum.rt_expiration')
            )
        );

        return $this->success([
            'message' => trans('success.refresh_token'),
            'token' => $accessToken->plainTextToken,
            'refresh_token' => $refreshToken->plainTextToken,
        ]);
    }
}
