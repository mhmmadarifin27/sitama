<?php

namespace App\Http\Controllers;

class DashboardController extends Controller
{
    public function admin()
    {
        return view('dashboard.admin', [
            'namaUser' => session('nama', 'Demo Admin'),
        ]);
    }

    public function k3()
    {
        return view('dashboard.k3', [
            'namaUser' => session('nama', 'Unit K3'),
        ]);
    }

    public function satpamDepan()
    {
        return view('dashboard.satpamdepan', [
            'namaUser' => session('nama', 'Satpam Depan'),
        ]);
    }

    public function satpamLobi()
    {
        return view('dashboard.satpamlobi', [
            'namaUser' => session('nama', 'Satpam Lobi'),
        ]);
    }
}
