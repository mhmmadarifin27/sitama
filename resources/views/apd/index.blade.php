@extends('layouts.dashboard')

@section('title', 'Cek Stock APD')
@section('page_title', 'Stock APD Tersedia')
@section('page_subtitle', 'Pemantauan ketersediaan dan kondisi Alat Pelindung Diri')

@section('content')
    <div class="panel-card">
        <div class="panel-header">
            <div class="panel-title"><i class="fas fa-hard-hat"></i> Daftar Stock APD</div>
            <a href="{{ route('dashboard.k3') }}" class="btn btn-outline btn-sm">
                <i class="fas fa-arrow-left"></i> Kembali ke Overview
            </a>
        </div>

        <div class="table-responsive">
            @if($apds->isEmpty())
                <div class="empty-state">
                    <i class="fas fa-hard-hat"></i>
                    Belum ada data stock APD.
                </div>
            @else
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nama APD</th>
                            <th>Jumlah Tersedia</th>
                            <th>Kondisi</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($apds as $apd)
                            <tr>
                                <td>#{{ $apd->Id_APD }}</td>
                                <td class="td-primary">{{ $apd->Nama_APD }}</td>
                                <td>
                                    <span class="{{ (int) $apd->Jumlah_Tersedia <= 5 ? 'stock-qty-low' : 'stock-qty-ok' }}">
                                        {{ $apd->Jumlah_Tersedia }} unit
                                    </span>
                                </td>
                                <td>
                                    @if(strtolower((string) $apd->Kondisi) === 'baik')
                                        <span class="status-pill pill-success"><i class="fas fa-check"></i> Baik</span>
                                    @else
                                        <span class="status-pill pill-danger"><i class="fas fa-exclamation-triangle"></i> {{ $apd->Kondisi }}</span>
                                    @endif
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            @endif
        </div>
    </div>
@endsection
