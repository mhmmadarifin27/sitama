@extends('layouts.app')

@section('title', 'Permohonan Kunjungan Lobi')

@section('content')
<div style="font-family: sans-serif; max-width: 1100px; margin: 0 auto; padding: 24px;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="margin: 0;">Permohonan Kunjungan Lobi</h2>
        <a href="{{ route('dashboard.satpamlobi') }}" style="color: #2563eb; text-decoration: none;">&larr; Kembali ke Dashboard</a>
    </div>

    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #f1f5f9; text-align: left;">
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Tanggal</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Nama Tamu</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Instansi</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Status</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Aksi</th>
            </tr>
        </thead>
        <tbody>
            @foreach($kunjungans as $k)
                <tr>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->Tanggal_Kunjungan }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->tamu->Nama ?? '-' }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->tamu->Instansi ?? '-' }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $k->konfirmasiLobi->Status_Konfirmasi ?? 'Pending' }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1; display: flex; gap: 6px;">
                        <form method="POST" action="{{ route('lobi.konfirmasi', ['id' => $k->Id_Kunjungan]) }}">
                            @csrf
                            <input type="hidden" name="status" value="Approved">
                            <button type="submit" style="padding: 6px 10px; background: #16a34a; color: #fff; border: none; border-radius: 4px; cursor: pointer;">Approve</button>
                        </form>
                        <form method="POST" action="{{ route('lobi.konfirmasi', ['id' => $k->Id_Kunjungan]) }}">
                            @csrf
                            <input type="hidden" name="status" value="Rejected">
                            <button type="submit" style="padding: 6px 10px; background: #ef4444; color: #fff; border: none; border-radius: 4px; cursor: pointer;">Reject</button>
                        </form>
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>
</div>
@endsection
