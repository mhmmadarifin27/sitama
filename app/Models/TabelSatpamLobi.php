<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TabelSatpamLobi extends Model
{
    protected $table = 'tabel_satpamlobi';
    protected $primaryKey = 'Id_User';
    public $timestamps = false;

    protected $fillable = ['Nama', 'Username', 'Password'];
    protected $hidden = ['Password'];
}
