@extends('layouts.dashboard')

@section('title', 'Rekap Data Tamu')
@section('page_title', 'Rekap Data Tamu')
@section('page_subtitle', 'Pencarian dan riwayat lengkap kunjungan tamu')

@section('content')
    <div class="panel-card">
        <div class="panel-header">
            <div class="panel-title"><i class="fas fa-filter"></i> Filter Rekap</div>
            <a href="{{ route('dashboard.satpamdepan') }}" class="btn btn-outline btn-sm">
                <i class="fas fa-arrow-left"></i> Kembali ke Overview
            </a>
        </div>
        <div class="panel-body">
            <form method="GET" action="{{ route('tamu.rekap') }}" class="form-inline-bar">
                <input type="text" name="search" value="{{ request('search') }}" placeholder="Cari nama, NIK, atau instansi..." class="form-control" style="flex: 2; min-width: 220px;">
                <input type="date" name="tanggal" value="{{ request('tanggal') }}" class="form-control" style="width: 180px;">
                <button type="submit" class="btn btn-primary">
                    <i class="fas fa-search"></i> Filter
                </button>
                @if(request('search') || request('tanggal'))
                    <a href="{{ route('tamu.rekap') }}" class="btn btn-outline">Reset</a>
                @endif
            </form>
        </div>
    </div>

    <div class="panel-card">
        <div class="panel-header">
            <div class="panel-title"><i class="fas fa-file-alt"></i> Hasil Rekap Kunjungan</div>
        </div>
        <div class="table-responsive">
            @if($kunjungans->isEmpty())
                <div class="empty-state">
                    <i class="fas fa-file-alt"></i>
                    Belum ada data kunjungan sesuai filter.
                </div>
            @else
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>Nama Tamu</th>
                            <th>Instansi</th>
                            <th>Masuk</th>
                            <th>Keluar</th>
                            <th>Lobi</th>
                            <th>K3</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($kunjungans as $k)
                            <tr>
                                <td>{{ $k->Tanggal_Kunjungan }}</td>
                                <td class="td-primary">{{ $k->tamu->Nama ?? '-' }}</td>
                                <td>{{ $k->tamu->Instansi ?? '-' }}</td>
                                <td>{{ $k->Waktu_Masuk }}</td>
                                <td>{{ $k->Waktu_Keluar ?? '-' }}</td>
                                <td>@include('partials.dashboard.status-badge', ['status' => $k->konfirmasiLobi->Status_Konfirmasi ?? null])</td>
                                <td>@include('partials.dashboard.status-badge', ['status' => $k->konfirmasiK3->Status_Konfirmasi_K3 ?? null])</td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            @endif
        </div>
    </div>
@endsection
