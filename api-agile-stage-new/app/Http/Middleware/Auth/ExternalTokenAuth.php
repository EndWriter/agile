<?php

namespace App\Http\Middleware\Auth;

use Illuminate\Support\Facades\Log;

class ExternalTokenAuth
{
    const MESSAGE = 'Invalid Service token.';

    const ALLOWED_TOKENS = [
        // @todo: Manage these tokens securely, possibly in an environment variable or a secure vault.
        'Nodevo' => 'ca52248f-840b-4ec6-9ca3-e45fb953cd7f'
    ];

    public function handle($request, $next)
    {

        $token = $request->bearerToken();

        if (!$token) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }

        $isValid = in_array($token, self::ALLOWED_TOKENS);

        if (!$isValid) {
            return response()->json(['message' => self::MESSAGE], 403);
        }

        return $next($request);
    }
}
