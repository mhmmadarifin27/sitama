<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TabelPembimbing extends Model
{
    protected $table = 'tabel_pembimbing';
    protected $primaryKey = 'Id_Pembimbing';
    public $timestamps = false;

    protected $fillable = ['Nama', 'NIP', 'Jabatan', 'No_Telepon'];
}
