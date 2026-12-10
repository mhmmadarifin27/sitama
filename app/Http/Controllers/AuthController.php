<?php

namespace App\Http\Controllers;

use App\Models\TabelAdmin;
use App\Models\TabelK3;
use App\Models\TabelSatpamDepan;
use App\Models\TabelSatpamLobi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    private const ROLE_MODELS = [
        'admin' => TabelAdmin::class,
        'k3' => TabelK3::class,
        'satpamdepan' => TabelSatpamDepan::class,
        'satpamlobi' => TabelSatpamLobi::class,
    ];

    private const ROLE_LABELS = [
        'admin' => 'Admin',
        'k3' => 'Unit K3',
        'satpamdepan' => 'Satpam Depan',
        'satpamlobi' => 'Satpam Lobi',
    ];

    private const ROLE_DASHBOARDS = [
        'admin' => 'dashboard.admin',
        'k3' => 'dashboard.k3',
        'satpamdepan' => 'dashboard.satpamdepan',
        'satpamlobi' => 'dashboard.satpamlobi',
    ];

    public function showLogin(string $role)
    {
        if (!array_key_exists($role, self::ROLE_MODELS)) {
            abort(404);
        }

        if (session('role') === $role && session()->has('user_id')) {
            return redirect()->route(self::ROLE_DASHBOARDS[$role]);
        }

        return view('auth.login', [
            'role' => $role,
            'roleLabel' => self::ROLE_LABELS[$role],
        ]);
    }

    public function login(Request $request, string $role)
    {
        if (!array_key_exists($role, self::ROLE_MODELS)) {
            abort(404);
        }

        $username = trim((string) $request->input('username'));
        $password = trim((string) $request->input('password'));

        if ($username === '' || $password === '') {
            return back()->with('login_error', true)->withInput(['username' => $username]);
        }

        $modelClass = self::ROLE_MODELS[$role];
        $user = $modelClass::where('Username', $username)->first();

        if (!$user || !$this->verifyPassword($password, (string) $user->Password)) {
            return back()->with('login_error', true)->withInput(['username' => $username]);
        }

        session([
            'user_id' => $user->Id_User,
            'username' => $user->Username,
            'nama' => $user->Nama,
            'role' => $role,
        ]);

        return redirect()->route(self::ROLE_DASHBOARDS[$role]);
    }

    public function logout(Request $request)
    {
        $request->session()->flush();
        $request->session()->regenerateToken();

        return redirect()->route('home');
    }

    private function verifyPassword(string $input, string $stored): bool
    {
        if ($input === $stored) {
            return true;
        }

        return str_starts_with($stored, '$2y$') && Hash::check($input, $stored);
    }
}
