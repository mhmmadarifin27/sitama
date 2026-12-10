<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TabelPeminjamanApd extends Model
{
    protected $table = 'tabel_peminjamanapd';
    protected $primaryKey = 'Id_Peminjaman';
    public $timestamps = false;

    protected $fillable = ['Id_Kunjungan', 'Id_APD', 'Jumlah_Dipinjam'];

    public function apd()
    {
        return $this->belongsTo(TabelApd::class, 'Id_APD', 'Id_APD');
    }
}
