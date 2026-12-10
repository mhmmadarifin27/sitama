@extends('layouts.app')

@section('title', 'Input Data Tamu')

@section('content')
<div style="font-family: sans-serif; max-width: 800px; margin: 0 auto; padding: 24px;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="margin: 0;">Input Data Tamu &amp; Kunjungan</h2>
        <a href="{{ route('dashboard.satpamdepan') }}" style="color: #2563eb; text-decoration: none;">&larr; Kembali ke Dashboard</a>
    </div>

    <form method="POST" action="{{ route('tamu.store') }}" style="background: #f8fafc; padding: 24px; border-radius: 12px; border: 1px solid #e2e8f0;">
        @csrf
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
            <div>
                <label>Nama Lengkap</label>
                <input type="text" name="nama" value="{{ old('nama') }}" required style="width:100%; padding:8px; margin-top:4px; box-sizing:border-box;">
            </div>
            <div>
                <label>No. NIK (16 digit)</label>
                <input type="text" name="no_nik" maxlength="16" value="{{ old('no_nik') }}" required style="width:100%; padding:8px; margin-top:4px; box-sizing:border-box;">
            </div>
            <div>
                <label>Tempat Lahir</label>
                <input type="text" name="tempat" value="{{ old('tempat') }}" required style="width:100%; padding:8px; margin-top:4px; box-sizing:border-box;">
            </div>
            <div>
                <label>Tanggal Lahir</label>
                <input type="date" name="tanggal_lahir" value="{{ old('tanggal_lahir') }}" required style="width:100%; padding:8px; margin-top:4px; box-sizing:border-box;">
            </div>
            <div>
                <label>Jenis Kelamin</label>
                <select name="jenis_kelamin" required style="width:100%; padding:8px; margin-top:4px; box-sizing:border-box;">
                    <option value="L" @selected(old('jenis_kelamin') === 'L')>Laki-laki</option>
                    <option value="P" @selected(old('jenis_kelamin') === 'P')>Perempuan</option>
                </select>
            </div>
            <div>
                <label>No. Telepon</label>
                <input type="text" name="no_telepon" value="{{ old('no_telepon') }}" required style="width:100%; padding:8px; margin-top:4px; box-sizing:border-box;">
            </div>
            <div>
                <label>Instansi</label>
                <input type="text" name="instansi" value="{{ old('instansi') }}" required style="width:100%; padding:8px; margin-top:4px; box-sizing:border-box;">
            </div>
            <div>
                <label>Tanggal Kunjungan</label>
                <input type="date" name="tanggal_kunjungan" value="{{ old('tanggal_kunjungan', date('Y-m-d')) }}" required style="width:100%; padding:8px; margin-top:4px; box-sizing:border-box;">
            </div>
            <div>
                <label>Waktu Masuk</label>
                <input type="time" name="waktu_masuk" value="{{ old('waktu_masuk', date('H:i')) }}" required style="width:100%; padding:8px; margin-top:4px; box-sizing:border-box;">
            </div>
            <div>
                <label>Jaminan Masuk</label>
                <input type="text" name="jaminan_masuk" value="{{ old('jaminan_masuk', 'KTP') }}" required style="width:100%; padding:8px; margin-top:4px; box-sizing:border-box;">
            </div>
            <div>
                <label>Lanyard</label>
                <select name="id_lanyard" style="width:100%; padding:8px; margin-top:4px; box-sizing:border-box;">
                    <option value="">-- Pilih Lanyard --</option>
                    @foreach($lanyards as $lanyard)
                        <option value="{{ $lanyard->Id_Lanyard }}">{{ $lanyard->Id_Lanyard }} - {{ $lanyard->Warna_Lanyard }}</option>
                    @endforeach
                </select>
            </div>
        </div>
        <div style="margin-top: 16px;">
            <label>Alamat</label>
            <textarea name="alamat" rows="2" required style="width:100%; padding:8px; margin-top:4px; box-sizing:border-box;">{{ old('alamat') }}</textarea>
        </div>
        <div style="margin-top: 16px;">
            <label>Keterangan Kunjungan</label>
            <textarea name="keterangan_kunjungan" rows="2" style="width:100%; padding:8px; margin-top:4px; box-sizing:border-box;">{{ old('keterangan_kunjungan') }}</textarea>
        </div>
        <button type="submit" style="margin-top: 20px; padding: 10px 24px; background: #2563eb; color: #fff; border: none; border-radius: 8px; cursor: pointer;">Simpan Data Tamu</button>
    </form>
</div>
@endsection
