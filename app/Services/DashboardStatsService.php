<?php

namespace App\Services;

use App\Models\TabelAdmin;
use App\Models\TabelApd;
use App\Models\TabelK3;
use App\Models\TabelKonfirmasi;
use App\Models\TabelKonfirmasiK3;
use App\Models\TabelKunjungan;
use App\Models\TabelSatpamDepan;
use App\Models\TabelSatpamLobi;
use App\Models\User;
use Illuminate\Support\Collection;

class DashboardStatsService
{
    public function getAdminData(): array
    {
        $today = now()->toDateString();

        $recentVisits = $this->getRecentVisits(6);
        $apdItems = TabelApd::orderBy('Jumlah_Tersedia')->take(6)->get();

        $totalPetugas = User::count()
            + TabelAdmin::count()
            + TabelK3::count()
            + TabelSatpamDepan::count()
            + TabelSatpamLobi::count();

        return [
            'stats' => [
                'kunjungan_hari_ini' => TabelKunjungan::whereDate('Tanggal_Kunjungan', $today)->count(),
                'tamu_aktif' => TabelKunjungan::whereNull('Waktu_Keluar')->count(),
                'total_stok_apd' => (int) TabelApd::sum('Jumlah_Tersedia'),
                'apd_menipis' => TabelApd::where('Jumlah_Tersedia', '<=', 5)->count(),
                'total_petugas' => $totalPetugas,
            ],
            'roleCounts' => [
                'admin' => TabelAdmin::count() + User::where('role', 'admin')->count(),
                'k3' => TabelK3::count() + User::where('role', 'k3')->count(),
                'satpamdepan' => TabelSatpamDepan::count() + User::where('role', 'satpamdepan')->count(),
                'satpamlobi' => TabelSatpamLobi::count() + User::where('role', 'satpamlobi')->count(),
            ],
            'recentVisits' => $recentVisits,
            'apdItems' => $apdItems,
        ];
    }

    public function getK3Data(): array
    {
        $totalKunjungan = TabelKunjungan::count();
        $approvedK3 = TabelKonfirmasiK3::where('Status_Konfirmasi_K3', 'Approved')->count();
        $rejectedK3 = TabelKonfirmasiK3::where('Status_Konfirmasi_K3', 'Rejected')->count();
        $confirmedK3 = TabelKonfirmasiK3::count();

        return [
            'stats' => [
                'menunggu_k3' => max(0, $totalKunjungan - $confirmedK3),
                'disetujui_k3' => $approvedK3,
                'ditolak_k3' => $rejectedK3,
                'total_stok_apd' => (int) TabelApd::sum('Jumlah_Tersedia'),
                'apd_menipis' => TabelApd::where('Jumlah_Tersedia', '<=', 5)->count(),
            ],
            'recentVisits' => $this->getRecentVisits(6),
            'apdItems' => TabelApd::orderBy('Jumlah_Tersedia')->take(6)->get(),
        ];
    }

    public function getSatpamDepanData(): array
    {
        $today = now()->toDateString();

        return [
            'stats' => [
                'tamu_hari_ini' => TabelKunjungan::whereDate('Tanggal_Kunjungan', $today)->count(),
                'tamu_aktif' => TabelKunjungan::whereNull('Waktu_Keluar')->count(),
                'sudah_checkout' => TabelKunjungan::whereNotNull('Waktu_Keluar')->count(),
                'total_rekap' => TabelKunjungan::count(),
            ],
            'recentVisits' => $this->getRecentVisits(6),
        ];
    }

    public function getSatpamLobiData(): array
    {
        $today = now()->toDateString();
        $totalKunjungan = TabelKunjungan::count();
        $approvedLobi = TabelKonfirmasi::where('Status_Konfirmasi', 'Approved')->count();
        $rejectedLobi = TabelKonfirmasi::where('Status_Konfirmasi', 'Rejected')->count();
        $confirmedLobi = TabelKonfirmasi::count();

        return [
            'stats' => [
                'menunggu_lobi' => max(0, $totalKunjungan - $confirmedLobi),
                'disetujui_lobi' => $approvedLobi,
                'ditolak_lobi' => $rejectedLobi,
                'tamu_hari_ini' => TabelKunjungan::whereDate('Tanggal_Kunjungan', $today)->count(),
            ],
            'recentVisits' => $this->getRecentVisits(6),
        ];
    }

    private function getRecentVisits(int $limit = 6): Collection
    {
        return TabelKunjungan::with(['tamu', 'konfirmasiK3', 'konfirmasiLobi'])
            ->orderByDesc('Tanggal_Kunjungan')
            ->orderByDesc('Waktu_Masuk')
            ->take($limit)
            ->get();
    }
}
