<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TabelKonfirmasi extends Model
{
    protected $table = 'tabel_konfirmasi';
    protected $primaryKey = 'Id_Kunjungan';
    public $incrementing = false;
    public $timestamps = false;

    protected $fillable = [
        'Id_Kunjungan',
        'Konfirmasi_Lobi',
        'Status_Konfirmasi',
        'Id_Konfirmasi',
        'Id_Tamu',
        'Konfirmasi_By',
        'Tanggal_Konfirmasi',
    ];
}
