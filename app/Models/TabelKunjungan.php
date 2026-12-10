<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TabelKunjungan extends Model
{
    protected $table = 'tabel_kunjungan';
    protected $primaryKey = 'Id_Kunjungan';
    public $timestamps = false;

    protected $fillable = [
        'Id_Tamu',
        'Tanggal_Kunjungan',
        'Keterangan_kunjungan',
        'Waktu_Masuk',
        'Waktu_Keluar',
        'Jaminan_Masuk',
        'Id_Lanyard',
        'Id_Input_By',
    ];

    public function tamu()
    {
        return $this->belongsTo(TabelTamu::class, 'Id_Tamu', 'Id_Tamu');
    }

    public function lanyard()
    {
        return $this->belongsTo(TabelLanyard::class, 'Id_Lanyard', 'Id_Lanyard');
    }

    public function inputBy()
    {
        return $this->belongsTo(TabelSatpamDepan::class, 'Id_Input_By', 'Id_User');
    }

    public function konfirmasiLobi()
    {
        return $this->hasOne(TabelKonfirmasi::class, 'Id_Kunjungan', 'Id_Kunjungan');
    }

    public function konfirmasiK3()
    {
        return $this->hasOne(TabelKonfirmasiK3::class, 'Id_Kunjungan', 'Id_Kunjungan');
    }

    public function kunjunganKhusus()
    {
        return $this->hasOne(TabelKunjunganKhusus::class, 'Id_Kunjungan', 'Id_Kunjungan');
    }

    public function peminjamanApd()
    {
        return $this->hasMany(TabelPeminjamanApd::class, 'Id_Kunjungan', 'Id_Kunjungan');
    }
}
