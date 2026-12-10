@extends('layouts.dashboard')

@section('title', 'Cek Status Tamu - Satpam Depan')
@section('page_title', 'Cek Status Tamu & Checkout')
@section('page_subtitle', 'Pantau tamu yang sedang berada di lokasi dan catat waktu keluar')

@section('content')
    <div class="panel-card">
        <div class="panel-header">
            <div class="panel-title"><i class="fas fa-tasks"></i> Daftar Status Tamu (Pos Depan)</div>
            <a href="{{ route('dashboard.satpamdepan') }}" class="btn btn-outline btn-sm">
                <i class="fas fa-arrow-left"></i> Kembali ke Overview
            </a>
        </div>

        <div class="table-responsive">
            @if($kunjungans->isEmpty())
                <div class="empty-state">
                    <i class="fas fa-user-clock"></i>
                    Belum ada data kunjungan tercatat.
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
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($kunjungans as $k)
                            <tr>
                                <td>{{ $k->Tanggal_Kunjungan }}</td>
                                <td class="td-primary">{{ $k->tamu->Nama ?? '-' }}</td>
                                <td>{{ $k->tamu->Instansi ?? '-' }}</td>
                                <td>{{ $k->Waktu_Masuk }}</td>
                                <td>
                                    @if($k->Waktu_Keluar)
                                        <span class="status-pill pill-success">{{ $k->Waktu_Keluar }}</span>
                                    @else
                                        <span class="status-pill pill-warning">Belum Keluar</span>
                                    @endif
                                </td>
                                <td>
                                    @if(!$k->Waktu_Keluar)
                                        <form method="POST" action="{{ route('tamu.checkout', ['id' => $k->Id_Kunjungan]) }}">
                                            @csrf
                                            <button type="submit" class="btn btn-success btn-sm">
                                                <i class="fas fa-sign-out-alt"></i> Catat Keluar
                                            </button>
                                        </form>
                                    @else
                                        <span class="td-sub">Selesai</span>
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
