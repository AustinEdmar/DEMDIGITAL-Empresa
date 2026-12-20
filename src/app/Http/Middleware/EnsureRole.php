<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureRole
{
    public function handle(Request $request, Closure $next, string ...$papeis): Response
    {
        $user = $request->user();

        if (!$user || !$user->ativo || !in_array($user->role, $papeis, true)) {
            abort(403, 'Sem permissão.');
        }

        return $next($request);
    }
}