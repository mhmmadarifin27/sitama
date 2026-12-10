@extends('layouts.dashboard')

@section('title', 'Cek Status Tamu - Satpam Lobi')
@section('page_title', 'Cek Status Tamu (Lobi)')
@section('page_subtitle', 'Pemantauan status verifikasi Lobi dan Unit K3')

@section('content')
    <div class="panel-card">
        <div class="panel-header">
            <div class="panel-title"><i class="fas fa-tasks"></i> Status Kunjungan Tamu</div>
            <a href="{{ route('dashboard.satpamlobi') }}" class="btn btn-outline btn-sm">
                <i class="fas fa-arrow-left"></i> Kembali ke Overview
            </a>
        </div>

        <div class="table-responsive">
            @if($kunjungans->isEmpty())
                <div class="empty-state">
                    <i class="fas fa-inbox"></i>
                    Belum ada data kunjungan tercatat.
                </div>
            @else
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>Nama Tamu</th>
                            <th>Instansi</th>
                            <th>Status Lobi</th>
                            <th>Status K3</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($kunjungans as $k)
                            <tr>
                                <td>{{ $k->Tanggal_Kunjungan }}</td>
                                <td class="td-primary">{{ $k->tamu->Nama ?? '-' }}</td>
                                <td>{{ $k->tamu->Instansi ?? '-' }}</td>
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
