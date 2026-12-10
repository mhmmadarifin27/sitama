@extends('layouts.app')

@section('title', 'Cek Status Tamu - Satpam Depan')

@section('content')
<div style="font-family: sans-serif; max-width: 1100px; margin: 0 auto; padding: 24px;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="margin: 0;">Cek Status Tamu (Satpam Depan)</h2>
        <a href="{{ route('dashboard.satpamdepan') }}" style="color: #2563eb; text-decoration: none;">&larr; Kembali ke Dashboard</a>
    </div>

    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #f1f5f9; text-align: left;">
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Tanggal</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Nama</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Instansi</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Masuk</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Keluar</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Aksi</th>
            </tr>
        </thead>
        <tbody>
            @forelse($kunjungans as $k)
                <tr>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->Tanggal_Kunjungan }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->tamu->Nama ?? '-' }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->tamu->Instansi ?? '-' }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->Waktu_Masuk }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->Waktu_Keluar ?? 'Belum Keluar' }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">
                        @if(!$k->Waktu_Keluar)
                            <form method="POST" action="{{ route('tamu.checkout', ['id' => $k->Id_Kunjungan]) }}">
                                @csrf
                                <button type="submit" style="padding: 6px 12px; background: #16a34a; color: #fff; border: none; border-radius: 6px; cursor: pointer;">Catat Keluar</button>
                            </form>
                        @else
                            <span style="color: #64748b;">Selesai</span>
                        @endif
                    </td>
                </tr>
            @empty
                <tr><td colspan="6" style="padding: 16px; text-align: center;">Belum ada data kunjungan.</td></tr>
            @endforelse
        </tbody>
    </table>
</div>
@endsection
