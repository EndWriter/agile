<?php

namespace App\Http\Middleware\Auth;

class CheckGranted
{
    public function handle($request, $next, $role)
    {
        // check if the user is authenticated
        $user = $request->user();

        if ($user && $user->isGranted($role)) {
            // check if the user is authenticated with the correct model
            return $next($request);
        }

        return response()->json(['message' => 'Forbidden.'], 403);
    }

}