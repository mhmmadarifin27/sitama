<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TabelKonfirmasiK3 extends Model
{
    protected $table = 'tabel_konfirmasi_k3';
    protected $primaryKey = 'Id_Kunjungan';
    public $incrementing = false;
    public $timestamps = false;

    protected $fillable = [
        'Id_Kunjungan',
        'Status_Konfirmasi_K3',
        'Keterangan_K3',
        'Konfirmasi_By',
        'Tanggal_Konfirmasi',
    ];
}
