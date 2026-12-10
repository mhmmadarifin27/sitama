<?php

namespace App\Http\Controllers;

use App\Models\TabelKonfirmasi;
use App\Models\TabelKonfirmasiK3;
use App\Models\TabelKunjungan;
use Illuminate\Http\Request;

class KunjunganController extends Controller
{
    public function permohonanLobi()
    {
        $kunjungans = TabelKunjungan::with(['tamu', 'konfirmasiLobi'])
            ->orderByDesc('Tanggal_Kunjungan')
            ->orderByDesc('Waktu_Masuk')
            ->get();

        return view('kunjungan.permohonan-lobi', compact('kunjungans'));
    }

    public function konfirmasiLobi(Request $request, int $id)
    {
        $validated = $request->validate([
            'status' => 'required|in:Approved,Rejected',
        ]);

        $kunjungan = TabelKunjungan::findOrFail($id);

        TabelKonfirmasi::updateOrCreate(
            ['Id_Kunjungan' => $id],
            [
                'Konfirmasi_Lobi' => $validated['status'] === 'Approved' ? 'Ya' : 'Tidak',
                'Status_Konfirmasi' => $validated['status'],
                'Id_Konfirmasi' => session('user_id', 1),
                'Id_Tamu' => $kunjungan->Id_Tamu,
                'Konfirmasi_By' => session('nama', 'Satpam Lobi'),
                'Tanggal_Konfirmasi' => now(),
            ]
        );

        return back()->with('success', 'Konfirmasi lobi berhasil diperbarui.');
    }

    public function permohonanK3()
    {
        $kunjungans = TabelKunjungan::with(['tamu', 'konfirmasiK3', 'peminjamanApd.apd'])
            ->orderByDesc('Tanggal_Kunjungan')
            ->orderByDesc('Waktu_Masuk')
            ->get();

        return view('kunjungan.permohonan-k3', compact('kunjungans'));
    }

    public function konfirmasiK3(Request $request, int $id)
    {
        $validated = $request->validate([
            'status' => 'required|in:Approved,Rejected',
            'keterangan' => 'nullable|string',
        ]);

        TabelKonfirmasiK3::updateOrCreate(
            ['Id_Kunjungan' => $id],
            [
                'Status_Konfirmasi_K3' => $validated['status'],
                'Keterangan_K3' => $validated['keterangan'] ?? '-',
                'Konfirmasi_By' => session('username', session('nama', 'K3')),
                'Tanggal_Konfirmasi' => now(),
            ]
        );

        return back()->with('success', 'Konfirmasi K3 berhasil diperbarui.');
    }
}
