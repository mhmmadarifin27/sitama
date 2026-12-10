<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TabelLanyard extends Model
{
    protected $table = 'tabel_lanyard';
    protected $primaryKey = 'Id_Lanyard';
    public $timestamps = false;

    protected $fillable = ['Warna_Lanyard'];
}
