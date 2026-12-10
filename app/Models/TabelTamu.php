<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TabelTamu extends Model
{
    protected $table = 'tabel_tamu';
    protected $primaryKey = 'Id_Tamu';
    public $timestamps = false;

    protected $fillable = [
        'Nama',
        'No_NIK',
        'Tempat',
        'Tanggal_Lahir',
        'Jenis_Kelamin',
        'Alamat',
        'No_Telepon',
        'Instansi',
    ];

    public function kunjungans()
    {
        return $this->hasMany(TabelKunjungan::class, 'Id_Tamu', 'Id_Tamu');
    }
}
