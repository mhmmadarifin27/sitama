<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $isAuthenticated = Auth::check() || session()->has('user_id');
        $currentRole = Auth::check() ? (Auth::user()->role ?? session('role')) : session('role');

        if (!$isAuthenticated || !in_array($currentRole, $roles, true)) {
            return redirect()->route('login.unified');
        }

        return $next($request);
    }
}
