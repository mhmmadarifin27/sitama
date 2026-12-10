@extends('layouts.app')

@section('title', 'Cek Stock APD')

@section('content')
<div style="font-family: sans-serif; max-width: 900px; margin: 0 auto; padding: 24px;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="margin: 0;">Stock APD Tersedia</h2>
        <a href="{{ route('dashboard.k3') }}" style="color: #2563eb; text-decoration: none;">&larr; Kembali ke Dashboard</a>
    </div>

    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #f1f5f9; text-align: left;">
                <th style="padding: 10px; border: 1px solid #cbd5e1;">ID</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Nama APD</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Jumlah Tersedia</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Kondisi</th>
            </tr>
        </thead>
        <tbody>
            @foreach($apds as $apd)
                <tr>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $apd->Id_APD }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $apd->Nama_APD }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $apd->Jumlah_Tersedia }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $apd->Kondisi }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
</div>
@endsection
