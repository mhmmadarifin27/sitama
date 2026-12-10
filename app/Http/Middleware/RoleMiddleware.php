<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        if (!session()->has('user_id') || !in_array(session('role'), $roles, true)) {
            $targetRole = $roles[0] ?? null;
            if ($targetRole && in_array($targetRole, ['admin', 'k3', 'satpamdepan', 'satpamlobi'], true)) {
                return redirect()->route('login.show', ['role' => $targetRole]);
            }

            return redirect()->route('home');
        }

        return $next($request);
    }
}
