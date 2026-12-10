<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TabelK3 extends Model
{
    protected $table = 'tabel_k3';
    protected $primaryKey = 'Id_User';
    public $timestamps = false;

    protected $fillable = ['Nama', 'Username', 'Password'];
    protected $hidden = ['Password'];
}
