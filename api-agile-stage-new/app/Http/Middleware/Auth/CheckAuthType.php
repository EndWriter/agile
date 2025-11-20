<?php

namespace App\Http\Middleware\Auth;

class CheckAuthType
{
    const MESSAGE = 'Forbidden : Invalid Token type.';
    const CODE  = 403;

    public function handle($request, $next, $class)
    {
        // check if the user is authenticated
        $user = $request->user();

        if ($user && $user::class === $class) {
            // check if the user is authenticated with the correct model
            return $next($request);
        }

        return response()->json(['message' => self::MESSAGE], self::CODE);
    }

}