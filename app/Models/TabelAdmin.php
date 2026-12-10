<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TabelAdmin extends Model
{
    protected $table = 'tabel_admin';
    protected $primaryKey = 'Id_User';
    public $timestamps = false;

    protected $fillable = ['Nama', 'Username', 'Password'];
    protected $hidden = ['Password'];
}
