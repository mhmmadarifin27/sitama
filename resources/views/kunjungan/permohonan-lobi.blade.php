@extends('layouts.dashboard')

@section('title', 'Permohonan Kunjungan Lobi')
@section('page_title', 'Permohonan Kunjungan Lobi')
@section('page_subtitle', 'Verifikasi dan konfirmasi kedatangan tamu di area lobi utama')

@section('content')
    <div class="panel-card">
        <div class="panel-header">
            <div class="panel-title">
                <i class="fas fa-clipboard-check"></i> Daftar Permohonan Kunjungan
            </div>
            <a href="{{ route('dashboard.satpamlobi') }}" class="btn btn-outline btn-sm">
                <i class="fas fa-arrow-left"></i> Kembali ke Overview
            </a>
        </div>

        <div class="table-responsive">
            @if($kunjungans->isEmpty())
                <div class="empty-state">
                    <i class="fas fa-inbox"></i>
                    Belum ada permohonan kunjungan masuk.
                </div>
            @else
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Tanggal &amp; Masuk</th>
                            <th>Nama Tamu</th>
                            <th>Instansi</th>
                            <th>Status Lobi</th>
                            <th>Aksi Konfirmasi</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($kunjungans as $k)
                            <tr>
                                <td>
                                    <span class="td-primary">{{ $k->Tanggal_Kunjungan }}</span>
                                    <span class="td-sub">{{ $k->Waktu_Masuk ?? '-' }}</span>
                                </td>
                                <td class="td-primary">{{ $k->tamu->Nama ?? '-' }}</td>
                                <td>{{ $k->tamu->Instansi ?? '-' }}</td>
                                <td>@include('partials.dashboard.status-badge', ['status' => $k->konfirmasiLobi->Status_Konfirmasi ?? null])</td>
                                <td>
                                    <div class="action-btn-group">
                                        <form method="POST" action="{{ route('lobi.konfirmasi', ['id' => $k->Id_Kunjungan]) }}">
                                            @csrf
                                            <input type="hidden" name="status" value="Approved">
                                            <button type="submit" class="btn btn-success btn-sm">
                                                <i class="fas fa-check"></i> Approve
                                            </button>
                                        </form>
                                        <form method="POST" action="{{ route('lobi.konfirmasi', ['id' => $k->Id_Kunjungan]) }}">
                                            @csrf
                                            <input type="hidden" name="status" value="Rejected">
                                            <button type="submit" class="btn btn-danger btn-sm">
                                                <i class="fas fa-times"></i> Reject
                                            </button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            @endif
        </div>
    </div>
@endsection
