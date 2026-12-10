@extends('layouts.app')

@section('title', 'Kelola Stock APD - Admin')

@section('content')
<div style="font-family: sans-serif; max-width: 1000px; margin: 0 auto; padding: 24px;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="margin: 0;">Kelola Stock APD</h2>
        <a href="{{ route('dashboard.admin') }}" style="color: #2563eb; text-decoration: none;">&larr; Kembali ke Dashboard</a>
    </div>

    <form method="POST" action="{{ route('admin.apd.store') }}" style="display: flex; gap: 10px; margin-bottom: 20px; background: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0;">
        @csrf
        <input type="text" name="Nama_APD" placeholder="Nama APD" required style="padding: 8px; flex: 1;">
        <input type="number" name="Jumlah_Tersedia" placeholder="Jumlah" min="0" required style="padding: 8px; width: 120px;">
        <select name="Kondisi" style="padding: 8px;">
            <option value="Baik">Baik</option>
            <option value="Rusak">Rusak</option>
        </select>
        <button type="submit" style="padding: 8px 16px; background: #2563eb; color: #fff; border: none; border-radius: 6px; cursor: pointer;">Tambah</button>
    </form>

    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #f1f5f9; text-align: left;">
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Nama APD</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Jumlah</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Kondisi</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Aksi</th>
            </tr>
        </thead>
        <tbody>
            @foreach($apds as $apd)
                <tr>
                    <form method="POST" action="{{ route('admin.apd.update', ['id' => $apd->Id_APD]) }}">
                        @csrf
                        @method('PUT')
                        <td style="padding: 8px; border: 1px solid #cbd5e1;">
                            <input type="text" name="Nama_APD" value="{{ $apd->Nama_APD }}" style="width: 100%; padding: 6px; box-sizing: border-box;">
                        </td>
                        <td style="padding: 8px; border: 1px solid #cbd5e1;">
                            <input type="number" name="Jumlah_Tersedia" value="{{ $apd->Jumlah_Tersedia }}" min="0" style="width: 80px; padding: 6px;">
                        </td>
                        <td style="padding: 8px; border: 1px solid #cbd5e1;">
                            <select name="Kondisi" style="padding: 6px;">
                                <option value="Baik" @selected($apd->Kondisi === 'Baik')>Baik</option>
                                <option value="Rusak" @selected($apd->Kondisi === 'Rusak')>Rusak</option>
                            </select>
                        </td>
                        <td style="padding: 8px; border: 1px solid #cbd5e1; display: flex; gap: 6px;">
                            <button type="submit" style="padding: 6px 10px; background: #16a34a; color: #fff; border: none; border-radius: 4px; cursor: pointer;">Simpan</button>
                    </form>
                            <form method="POST" action="{{ route('admin.apd.destroy', ['id' => $apd->Id_APD]) }}">
                                @csrf
                                @method('DELETE')
                                <button type="submit" style="padding: 6px 10px; background: #ef4444; color: #fff; border: none; border-radius: 4px; cursor: pointer;">Hapus</button>
                            </form>
                        </td>
                </tr>
            @endforeach
        </tbody>
    </table>
</div>
@endsection
