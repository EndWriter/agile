<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ProductMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
        if (!isset($user) || $user == null || !$user->hasRights("EDIT", "PRODUCT")) {
            return response()->json([
                'status' => 422,
                'error' => "Vous n'avez pas les droits pour effectuez cette action",
            ]);
        }
        return $next($request);
    }
}
