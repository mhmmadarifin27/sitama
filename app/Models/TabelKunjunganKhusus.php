<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TabelKunjunganKhusus extends Model
{
    protected $table = 'tabel_kunjungankhusus';
    protected $primaryKey = 'Id_Detail';
    public $timestamps = false;

    protected $fillable = [
        'Id_Kunjungan',
        'Id_Pembimbing',
        'Id_Peminjaman',
        'Id_Konfirmasi',
        'Perlu_Pembimbing',
        'Keterangan',
    ];

    public function pembimbing()
    {
        return $this->belongsTo(TabelPembimbing::class, 'Id_Pembimbing', 'Id_Pembimbing');
    }
}
