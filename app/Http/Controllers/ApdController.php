<?php

namespace App\Http\Controllers;

use App\Models\TabelApd;
use Illuminate\Http\Request;

class ApdController extends Controller
{
    public function index()
    {
        $apds = TabelApd::orderBy('Id_APD')->get();
        return view('apd.index', compact('apds'));
    }

    public function adminIndex()
    {
        $apds = TabelApd::orderBy('Id_APD')->get();
        return view('apd.admin', compact('apds'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'Nama_APD' => 'required|string|max:100',
            'Jumlah_Tersedia' => 'required|integer|min:0',
            'Kondisi' => 'required|in:Baik,Rusak',
        ]);

        TabelApd::create($validated);

        return back()->with('success', 'Data APD berhasil ditambahkan.');
    }

    public function update(Request $request, int $id)
    {
        $validated = $request->validate([
            'Nama_APD' => 'required|string|max:100',
            'Jumlah_Tersedia' => 'required|integer|min:0',
            'Kondisi' => 'required|in:Baik,Rusak',
        ]);

        $apd = TabelApd::findOrFail($id);
        $apd->update($validated);

        return back()->with('success', 'Data APD berhasil diperbarui.');
    }

    public function destroy(int $id)
    {
        TabelApd::findOrFail($id)->delete();
        return back()->with('success', 'Data APD berhasil dihapus.');
    }
}
