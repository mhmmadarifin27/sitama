<?php

namespace App\Http\Controllers;

use App\Models\TabelK3;
use App\Models\TabelSatpamDepan;
use App\Models\TabelSatpamLobi;
use Illuminate\Http\Request;

class UserManagementController extends Controller
{
    private const ROLE_MAP = [
        'satpamdepan' => ['model' => TabelSatpamDepan::class, 'title' => 'Kelola Satpam Depan'],
        'satpamlobi' => ['model' => TabelSatpamLobi::class, 'title' => 'Kelola Satpam Lobi'],
        'k3' => ['model' => TabelK3::class, 'title' => 'Kelola Unit K3'],
    ];

    public function index(string $type)
    {
        abort_unless(isset(self::ROLE_MAP[$type]), 404);
        $config = self::ROLE_MAP[$type];
        $users = $config['model']::orderBy('Id_User')->get();

        return view('admin.users', [
            'type' => $type,
            'title' => $config['title'],
            'users' => $users,
        ]);
    }

    public function store(Request $request, string $type)
    {
        abort_unless(isset(self::ROLE_MAP[$type]), 404);
        $validated = $request->validate([
            'Nama' => 'required|string|max:100',
            'Username' => 'required|string|max:20',
            'Password' => 'required|string|max:255',
        ]);

        self::ROLE_MAP[$type]['model']::create($validated);

        return back()->with('success', 'User berhasil ditambahkan.');
    }

    public function destroy(string $type, int $id)
    {
        abort_unless(isset(self::ROLE_MAP[$type]), 404);
        self::ROLE_MAP[$type]['model']::findOrFail($id)->delete();

        return back()->with('success', 'User berhasil dihapus.');
    }
}
