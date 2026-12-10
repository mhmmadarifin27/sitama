<?php

namespace App\Http\Controllers;

use App\Services\DashboardStatsService;

class DashboardController extends Controller
{
    public function __construct(private readonly DashboardStatsService $statsService) {}

    public function admin()
    {
        return view('dashboard.admin', array_merge(
            ['namaUser' => session('nama', 'Administrator')],
            $this->statsService->getAdminData()
        ));
    }

    public function k3()
    {
        return view('dashboard.k3', array_merge(
            ['namaUser' => session('nama', 'Unit K3')],
            $this->statsService->getK3Data()
        ));
    }

    public function satpamDepan()
    {
        return view('dashboard.satpamdepan', array_merge(
            ['namaUser' => session('nama', 'Satpam Depan')],
            $this->statsService->getSatpamDepanData()
        ));
    }

    public function satpamLobi()
    {
        return view('dashboard.satpamlobi', array_merge(
            ['namaUser' => session('nama', 'Satpam Lobi')],
            $this->statsService->getSatpamLobiData()
        ));
    }
}
