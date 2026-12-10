@extends('layouts.app')

@section('title', 'Rekap Data Tamu')

@section('content')
<div style="font-family: sans-serif; max-width: 1100px; margin: 0 auto; padding: 24px;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="margin: 0;">Rekap Data Tamu</h2>
        <a href="{{ route('dashboard.satpamdepan') }}" style="color: #2563eb; text-decoration: none;">&larr; Kembali ke Dashboard</a>
    </div>

    <form method="GET" action="{{ route('tamu.rekap') }}" style="display: flex; gap: 12px; margin-bottom: 20px;">
        <input type="text" name="search" value="{{ request('search') }}" placeholder="Cari nama, NIK, atau instansi..." style="padding: 8px 12px; flex: 1;">
        <input type="date" name="tanggal" value="{{ request('tanggal') }}" style="padding: 8px 12px;">
        <button type="submit" style="padding: 8px 16px; background: #2563eb; color: #fff; border: none; border-radius: 6px; cursor: pointer;">Filter</button>
    </form>

    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #f1f5f9; text-align: left;">
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Tanggal</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Nama</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Instansi</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Masuk</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Keluar</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Lobi</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">K3</th>
            </tr>
        </thead>
        <tbody>
            @forelse($kunjungans as $k)
                <tr>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->Tanggal_Kunjungan }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->tamu->Nama ?? '-' }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->tamu->Instansi ?? '-' }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->Waktu_Masuk }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->Waktu_Keluar ?? '-' }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->konfirmasiLobi->Status_Konfirmasi ?? 'Pending' }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->konfirmasiK3->Status_Konfirmasi_K3 ?? 'Pending' }}</td>
                </tr>
            @empty
                <tr><td colspan="7" style="padding: 16px; text-align: center;">Belum ada data kunjungan.</td></tr>
            @endforelse
        </tbody>
    </table>
</div>
@endsection
