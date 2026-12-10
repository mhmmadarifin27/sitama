@extends('layouts.dashboard')

@section('title', 'Input Data Tamu')
@section('page_title', 'Input Data Tamu & Kunjungan')
@section('page_subtitle', 'Registrasi tamu baru di pos keamanan gerbang depan')

@section('content')
    <div class="panel-card">
        <div class="panel-header">
            <div class="panel-title"><i class="fas fa-user-plus"></i> Formulir Registrasi Tamu</div>
            <a href="{{ route('dashboard.satpamdepan') }}" class="btn btn-outline btn-sm">
                <i class="fas fa-arrow-left"></i> Kembali ke Overview
            </a>
        </div>

        <div class="panel-body">
            <form method="POST" action="{{ route('tamu.store') }}">
                @csrf
                <div class="form-grid">
                    <div class="form-group">
                        <label class="form-label">Nama Lengkap</label>
                        <input type="text" name="nama" value="{{ old('nama') }}" required class="form-control" placeholder="Masukkan nama lengkap">
                    </div>
                    <div class="form-group">
                        <label class="form-label">No. NIK (16 digit)</label>
                        <input type="text" name="no_nik" maxlength="16" value="{{ old('no_nik') }}" required class="form-control" placeholder="16 digit NIK">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Tempat Lahir</label>
                        <input type="text" name="tempat" value="{{ old('tempat') }}" required class="form-control" placeholder="Kota / Kabupaten">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Tanggal Lahir</label>
                        <input type="date" name="tanggal_lahir" value="{{ old('tanggal_lahir') }}" required class="form-control">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Jenis Kelamin</label>
                        <select name="jenis_kelamin" required class="form-control">
                            <option value="L" @selected(old('jenis_kelamin') === 'L')>Laki-laki</option>
                            <option value="P" @selected(old('jenis_kelamin') === 'P')>Perempuan</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">No. Telepon</label>
                        <input type="text" name="no_telepon" value="{{ old('no_telepon') }}" required class="form-control" placeholder="08xxxxxxxxxx">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Instansi</label>
                        <input type="text" name="instansi" value="{{ old('instansi') }}" required class="form-control" placeholder="Nama perusahaan / instansi">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Tanggal Kunjungan</label>
                        <input type="date" name="tanggal_kunjungan" value="{{ old('tanggal_kunjungan', date('Y-m-d')) }}" required class="form-control">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Waktu Masuk</label>
                        <input type="time" name="waktu_masuk" value="{{ old('waktu_masuk', date('H:i')) }}" required class="form-control">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Jaminan Masuk</label>
                        <input type="text" name="jaminan_masuk" value="{{ old('jaminan_masuk', 'KTP') }}" required class="form-control">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Lanyard</label>
                        <select name="id_lanyard" class="form-control">
                            <option value="">-- Pilih Lanyard --</option>
                            @foreach($lanyards as $lanyard)
                                <option value="{{ $lanyard->Id_Lanyard }}">{{ $lanyard->Id_Lanyard }} - {{ $lanyard->Warna_Lanyard }}</option>
                            @endforeach
                        </select>
                    </div>
                </div>

                <div class="form-group" style="margin-top: 1.1rem;">
                    <label class="form-label">Alamat</label>
                    <textarea name="alamat" rows="2" required class="form-control" placeholder="Alamat lengkap tamu">{{ old('alamat') }}</textarea>
                </div>

                <div class="form-group" style="margin-top: 1.1rem;">
                    <label class="form-label">Keterangan Kunjungan</label>
                    <textarea name="keterangan_kunjungan" rows="2" class="form-control" placeholder="Keperluan kunjungan">{{ old('keterangan_kunjungan') }}</textarea>
                </div>

                <div style="margin-top: 1.5rem; display: flex; justify-content: flex-end;">
                    <button type="submit" class="btn btn-primary">
                        <i class="fas fa-save"></i> Simpan Data Tamu
                    </button>
                </div>
            </form>
        </div>
    </div>
@endsection
