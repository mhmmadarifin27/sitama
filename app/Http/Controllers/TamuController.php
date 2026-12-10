<?php

namespace App\Http\Controllers;

use App\Models\TabelKonfirmasi;
use App\Models\TabelKonfirmasiK3;
use App\Models\TabelKunjungan;
use App\Models\TabelLanyard;
use App\Models\TabelTamu;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TamuController extends Controller
{
    public function create()
    {
        $lanyards = TabelLanyard::all();
        return view('tamu.input', compact('lanyards'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:100',
            'no_nik' => 'required|string|max:16',
            'tempat' => 'required|string|max:50',
            'tanggal_lahir' => 'required|date',
            'jenis_kelamin' => 'required|in:L,P',
            'alamat' => 'required|string',
            'no_telepon' => 'required|string|max:20',
            'instansi' => 'required|string|max:100',
            'tanggal_kunjungan' => 'required|date',
            'waktu_masuk' => 'required',
            'jaminan_masuk' => 'required|string|max:50',
            'id_lanyard' => 'nullable|integer',
            'keterangan_kunjungan' => 'nullable|string',
        ]);

        DB::transaction(function () use ($validated) {
            $tamu = TabelTamu::updateOrCreate(
                ['No_NIK' => $validated['no_nik']],
                [
                    'Nama' => $validated['nama'],
                    'Tempat' => $validated['tempat'],
                    'Tanggal_Lahir' => $validated['tanggal_lahir'],
                    'Jenis_Kelamin' => $validated['jenis_kelamin'],
                    'Alamat' => $validated['alamat'],
                    'No_Telepon' => $validated['no_telepon'],
                    'Instansi' => $validated['instansi'],
                ]
            );

            $kunjungan = TabelKunjungan::create([
                'Id_Tamu' => $tamu->Id_Tamu,
                'Tanggal_Kunjungan' => $validated['tanggal_kunjungan'],
                'Keterangan_kunjungan' => $validated['keterangan_kunjungan'] ?? '-',
                'Waktu_Masuk' => $validated['waktu_masuk'],
                'Jaminan_Masuk' => $validated['jaminan_masuk'],
                'Id_Lanyard' => $validated['id_lanyard'] ?? null,
                'Id_Input_By' => session('user_id', 1),
            ]);

            TabelKonfirmasi::create([
                'Id_Kunjungan' => $kunjungan->Id_Kunjungan,
                'Konfirmasi_Lobi' => 'Tidak',
                'Status_Konfirmasi' => 'Pending',
                'Id_Tamu' => $tamu->Id_Tamu,
            ]);

            TabelKonfirmasiK3::create([
                'Id_Kunjungan' => $kunjungan->Id_Kunjungan,
                'Status_Konfirmasi_K3' => 'Pending',
            ]);
        });

        return redirect()->route('tamu.input')->with('success', 'Data tamu dan kunjungan berhasil disimpan.');
    }

    public function rekap(Request $request)
    {
        $query = TabelKunjungan::with(['tamu', 'lanyard', 'konfirmasiLobi', 'konfirmasiK3'])
            ->orderByDesc('Tanggal_Kunjungan')
            ->orderByDesc('Waktu_Masuk');

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->whereHas('tamu', function ($q) use ($search) {
                $q->where('Nama', 'like', "%{$search}%")
                  ->orWhere('Instansi', 'like', "%{$search}%")
                  ->orWhere('No_NIK', 'like', "%{$search}%");
            });
        }

        if ($request->filled('tanggal')) {
            $query->whereDate('Tanggal_Kunjungan', $request->input('tanggal'));
        }

        $kunjungans = $query->get();

        return view('tamu.rekap', compact('kunjungans'));
    }

    public function statusDepan()
    {
        $kunjungans = TabelKunjungan::with(['tamu', 'lanyard', 'konfirmasiLobi', 'konfirmasiK3'])
            ->orderByDesc('Tanggal_Kunjungan')
            ->orderByDesc('Waktu_Masuk')
            ->get();

        return view('tamu.status-depan', compact('kunjungans'));
    }

    public function checkout(Request $request, int $id)
    {
        $kunjungan = TabelKunjungan::findOrFail($id);
        $kunjungan->update([
            'Waktu_Keluar' => $request->input('waktu_keluar', now()->format('H:i:s')),
        ]);

        return back()->with('success', 'Waktu keluar tamu berhasil dicatat.');
    }

    public function statusLobi()
    {
        $kunjungans = TabelKunjungan::with(['tamu', 'lanyard', 'konfirmasiLobi', 'konfirmasiK3'])
            ->orderByDesc('Tanggal_Kunjungan')
            ->orderByDesc('Waktu_Masuk')
            ->get();

        return view('tamu.status-lobi', compact('kunjungans'));
    }
}
