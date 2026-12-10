@extends('layouts.dashboard')

@section('title', 'Kelola Stock APD')
@section('page_title', 'Kelola Stock APD')
@section('page_subtitle', 'Tambah, perbarui, dan hapus inventaris Alat Pelindung Diri')

@section('content')
    <div class="panel-card">
        <div class="panel-header">
            <div class="panel-title"><i class="fas fa-plus-circle"></i> Tambah Item APD Baru</div>
            <a href="{{ route('dashboard.admin') }}" class="btn btn-outline btn-sm">
                <i class="fas fa-arrow-left"></i> Kembali ke Overview
            </a>
        </div>
        <div class="panel-body">
            <form method="POST" action="{{ route('admin.apd.store') }}" class="form-inline-bar">
                @csrf
                <input type="text" name="Nama_APD" placeholder="Nama APD (mis. Helm Safety)" required class="form-control" style="flex: 2; min-width: 200px;">
                <input type="number" name="Jumlah_Tersedia" placeholder="Jumlah" min="0" required class="form-control" style="width: 130px;">
                <select name="Kondisi" class="form-control" style="width: 140px;">
                    <option value="Baik">Baik</option>
                    <option value="Rusak">Rusak</option>
                </select>
                <button type="submit" class="btn btn-primary">
                    <i class="fas fa-plus"></i> Tambah APD
                </button>
            </form>
        </div>
    </div>

    <div class="panel-card">
        <div class="panel-header">
            <div class="panel-title"><i class="fas fa-hard-hat"></i> Daftar Inventaris APD</div>
        </div>
        <div class="table-responsive">
            @if($apds->isEmpty())
                <div class="empty-state">
                    <i class="fas fa-hard-hat"></i>
                    Belum ada data APD terdaftar.
                </div>
            @else
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Nama APD</th>
                            <th style="width: 130px;">Jumlah</th>
                            <th style="width: 150px;">Kondisi</th>
                            <th style="width: 190px;">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($apds as $apd)
                            <tr>
                                <td>
                                    <input type="text" name="Nama_APD" form="update-apd-{{ $apd->Id_APD }}" value="{{ $apd->Nama_APD }}" class="form-control form-control-sm">
                                </td>
                                <td>
                                    <input type="number" name="Jumlah_Tersedia" form="update-apd-{{ $apd->Id_APD }}" value="{{ $apd->Jumlah_Tersedia }}" min="0" class="form-control form-control-sm">
                                </td>
                                <td>
                                    <select name="Kondisi" form="update-apd-{{ $apd->Id_APD }}" class="form-control form-control-sm">
                                        <option value="Baik" @selected($apd->Kondisi === 'Baik')>Baik</option>
                                        <option value="Rusak" @selected($apd->Kondisi === 'Rusak')>Rusak</option>
                                    </select>
                                </td>
                                <td>
                                    <div class="action-btn-group">
                                        <form id="update-apd-{{ $apd->Id_APD }}" method="POST" action="{{ route('admin.apd.update', ['id' => $apd->Id_APD]) }}">
                                            @csrf
                                            @method('PUT')
                                            <button type="submit" class="btn btn-success btn-sm">
                                                <i class="fas fa-save"></i> Simpan
                                            </button>
                                        </form>
                                        <form method="POST" action="{{ route('admin.apd.destroy', ['id' => $apd->Id_APD]) }}">
                                            @csrf
                                            @method('DELETE')
                                            <button type="submit" class="btn btn-danger btn-sm">
                                                <i class="fas fa-trash"></i> Hapus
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
