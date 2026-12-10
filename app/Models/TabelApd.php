<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TabelApd extends Model
{
    protected $table = 'tabel_apd';
    protected $primaryKey = 'Id_APD';
    public $timestamps = false;

    protected $fillable = ['Nama_APD', 'Jumlah_Tersedia', 'Kondisi'];
}
