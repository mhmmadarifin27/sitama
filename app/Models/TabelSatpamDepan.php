<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TabelSatpamDepan extends Model
{
    protected $table = 'tabel_satpamdepan';
    protected $primaryKey = 'Id_User';
    public $timestamps = false;

    protected $fillable = ['Nama', 'Username', 'Password'];
    protected $hidden = ['Password'];
}
