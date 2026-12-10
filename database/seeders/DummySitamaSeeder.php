<?php

namespace Database\Seeders;

use App\Models\TabelApd;
use App\Models\TabelKonfirmasi;
use App\Models\TabelKonfirmasiK3;
use App\Models\TabelKunjungan;
use App\Models\TabelLanyard;
use App\Models\TabelSatpamDepan;
use App\Models\TabelTamu;
use Illuminate\Database\Seeder;

class DummySitamaSeeder extends Seeder
{
    public function run(): void
    {
        $apds = [
            ['Nama_APD' => 'Helm Safety (Kuning)', 'Jumlah_Tersedia' => 18, 'Kondisi' => 'Baik'],
            ['Nama_APD' => 'Rompi Reflektif K3', 'Jumlah_Tersedia' => 14, 'Kondisi' => 'Baik'],
            ['Nama_APD' => 'Sepatu Safety Boot', 'Jumlah_Tersedia' => 4, 'Kondisi' => 'Baik'],
            ['Nama_APD' => 'Kacamata Safety', 'Jumlah_Tersedia' => 12, 'Kondisi' => 'Baik'],
            ['Nama_APD' => 'Sarung Tangan Kerja', 'Jumlah_Tersedia' => 3, 'Kondisi' => 'Baik'],
            ['Nama_APD' => 'Earplug Pelindung Telinga', 'Jumlah_Tersedia' => 20, 'Kondisi' => 'Baik'],
        ];

        foreach ($apds as $apd) {
            TabelApd::firstOrCreate(['Nama_APD' => $apd['Nama_APD']], $apd);
        }

        $lanyardId = TabelLanyard::query()->value('Id_Lanyard');
        $inputById = TabelSatpamDepan::query()->value('Id_User') ?? 1;

        $visitors = [
            [
                'nik' => '1671011205950001',
                'nama' => 'Ahmad Fauzi',
                'tempat' => 'Palembang',
                'tgl_lahir' => '1995-05-12',
                'jk' => 'L',
                'alamat' => 'Jl. Jenderal Sudirman No. 45, Palembang',
                'telp' => '081271001101',
                'instansi' => 'PT Rekayasa Energi Nusantara',
                'tgl_kunjungan' => '2025-08-25',
                'masuk' => '08:15:00',
                'keluar' => '11:30:00',
                'keperluan' => 'Inspeksi berkala turbin uap unit 1',
                'k3' => 'Approved',
                'lobi' => 'Approved',
            ],
            [
                'nik' => '1671022408920002',
                'nama' => 'Siti Rahmawati',
                'tempat' => 'Prabumulih',
                'tgl_lahir' => '1992-08-24',
                'jk' => 'P',
                'alamat' => 'Jl. Demang Lebar Daun No. 18, Palembang',
                'telp' => '081373002202',
                'instansi' => 'Universitas Sriwijaya',
                'tgl_kunjungan' => '2025-08-26',
                'masuk' => '09:00:00',
                'keluar' => '13:15:00',
                'keperluan' => 'Koordinasi penelitian mahasiswa magang',
                'k3' => 'Approved',
                'lobi' => 'Approved',
            ],
            [
                'nik' => '1671031503880003',
                'nama' => 'Budi Santoso',
                'tempat' => 'Lahad',
                'tgl_lahir' => '1988-03-15',
                'jk' => 'L',
                'alamat' => 'Jl. Basuki Rahmat No. 92, Palembang',
                'telp' => '081278003303',
                'instansi' => 'CV Mitra Teknik Mandiri',
                'tgl_kunjungan' => '2025-08-27',
                'masuk' => '08:45:00',
                'keluar' => '16:00:00',
                'keperluan' => 'Pengiriman suku cadang pompa boiler',
                'k3' => 'Approved',
                'lobi' => 'Approved',
            ],
            [
                'nik' => '1671040911970004',
                'nama' => 'Dewi Lestari',
                'tempat' => 'Palembang',
                'tgl_lahir' => '1997-11-09',
                'jk' => 'P',
                'alamat' => 'Jl. Angkatan 45 Lorong Pakjo, Palembang',
                'telp' => '085267004404',
                'instansi' => 'Dinas Lingkungan Hidup Sumsel',
                'tgl_kunjungan' => '2025-08-28',
                'masuk' => '09:30:00',
                'keluar' => '14:20:00',
                'keperluan' => 'Monitoring kualitas udara & emisi cerobong',
                'k3' => 'Approved',
                'lobi' => 'Approved',
            ],
            [
                'nik' => '1671051907900005',
                'nama' => 'Rizky Pratama',
                'tempat' => 'Muara Enim',
                'tgl_lahir' => '1990-07-19',
                'jk' => 'L',
                'alamat' => 'Jl. Kapten A. Rivai No. 10, Palembang',
                'telp' => '082175005505',
                'instansi' => 'PT Haleyora Powerindo',
                'tgl_kunjungan' => '2025-08-29',
                'masuk' => '10:00:00',
                'keluar' => null,
                'keperluan' => 'Pemeliharaan panel distribusi gardu induk',
                'k3' => 'Approved',
                'lobi' => 'Pending',
            ],
            [
                'nik' => '1671060201940006',
                'nama' => 'Nadia Putri',
                'tempat' => 'Baturaja',
                'tgl_lahir' => '1994-01-02',
                'jk' => 'P',
                'alamat' => 'Jl. Veteran No. 77, Palembang',
                'telp' => '081368006606',
                'instansi' => 'Bank Mandiri KC Palembang',
                'tgl_kunjungan' => '2025-08-30',
                'masuk' => '10:20:00',
                'keluar' => '12:10:00',
                'keperluan' => 'Pertemuan administrasi keuangan unit',
                'k3' => 'Approved',
                'lobi' => 'Approved',
            ],
            [
                'nik' => '1671072804850007',
                'nama' => 'Hendra Wijaya',
                'tempat' => 'Jakarta',
                'tgl_lahir' => '1985-04-28',
                'jk' => 'L',
                'alamat' => 'Jl. Sukabangun II No. 23, Palembang',
                'telp' => '081171007707',
                'instansi' => 'PT Siemens Indonesia',
                'tgl_kunjungan' => '2025-09-01',
                'masuk' => '08:30:00',
                'keluar' => null,
                'keperluan' => 'Kalibrasi sensor kontrol PLTGU Keramasan',
                'k3' => 'Pending',
                'lobi' => 'Pending',
            ],
            [
                'nik' => '1671081109960008',
                'nama' => 'Fajar Nugroho',
                'tempat' => 'Lubuklinggau',
                'tgl_lahir' => '1996-09-11',
                'jk' => 'L',
                'alamat' => 'Jl. KI Merogan Kemuning Agung, Palembang',
                'telp' => '085380008808',
                'instansi' => 'PT Prima Karya Sarana',
                'tgl_kunjungan' => '2025-09-02',
                'masuk' => '11:05:00',
                'keluar' => '12:00:00',
                'keperluan' => 'Pengajuan vendor pengadaan alat kantor',
                'k3' => 'Rejected',
                'lobi' => 'Rejected',
            ],
            [
                'nik' => '1671090506930009',
                'nama' => 'Maya Sari',
                'tempat' => 'Palembang',
                'tgl_lahir' => '1993-06-05',
                'jk' => 'P',
                'alamat' => 'Jl. MP Mangkunegara No. 54, Palembang',
                'telp' => '082281009909',
                'instansi' => 'Politeknik Negeri Sriwijaya',
                'tgl_kunjungan' => '2025-09-03',
                'masuk' => '09:15:00',
                'keluar' => null,
                'keperluan' => 'Kunjungan studi lapangan teknik elektro',
                'k3' => 'Approved',
                'lobi' => 'Pending',
            ],
            [
                'nik' => '1671101712910010',
                'nama' => 'Dedi Kurniawan',
                'tempat' => 'Sekayu',
                'tgl_lahir' => '1991-12-17',
                'jk' => 'L',
                'alamat' => 'Jl. Residen Abdul Rozak No. 31, Palembang',
                'telp' => '081279001010',
                'instansi' => 'PT PLN Nusa Daya',
                'tgl_kunjungan' => '2025-09-04',
                'masuk' => '08:00:00',
                'keluar' => null,
                'keperluan' => 'Audit keselamatan kerja & kelistrikan',
                'k3' => 'Pending',
                'lobi' => 'Pending',
            ],
        ];

        foreach ($visitors as $v) {
            $tamu = TabelTamu::updateOrCreate(
                ['No_NIK' => $v['nik']],
                [
                    'Nama' => $v['nama'],
                    'Tempat' => $v['tempat'],
                    'Tanggal_Lahir' => $v['tgl_lahir'],
                    'Jenis_Kelamin' => $v['jk'],
                    'Alamat' => $v['alamat'],
                    'No_Telepon' => $v['telp'],
                    'Instansi' => $v['instansi'],
                ]
            );

            $exists = TabelKunjungan::where('Id_Tamu', $tamu->Id_Tamu)
                ->where('Tanggal_Kunjungan', $v['tgl_kunjungan'])
                ->exists();

            if ($exists) {
                continue;
            }

            $kunjungan = TabelKunjungan::create([
                'Id_Tamu' => $tamu->Id_Tamu,
                'Tanggal_Kunjungan' => $v['tgl_kunjungan'],
                'Keterangan_kunjungan' => $v['keperluan'],
                'Waktu_Masuk' => $v['masuk'],
                'Waktu_Keluar' => $v['keluar'],
                'Jaminan_Masuk' => 'KTP',
                'Id_Lanyard' => $lanyardId,
                'Id_Input_By' => $inputById,
            ]);

            TabelKonfirmasi::create([
                'Id_Kunjungan' => $kunjungan->Id_Kunjungan,
                'Konfirmasi_Lobi' => $v['lobi'] === 'Approved' ? 'Ya' : 'Tidak',
                'Status_Konfirmasi' => $v['lobi'],
                'Id_Konfirmasi' => $v['lobi'] !== 'Pending' ? 1 : null,
                'Id_Tamu' => $tamu->Id_Tamu,
                'Konfirmasi_By' => $v['lobi'] !== 'Pending' ? 'Satpam Lobi' : null,
                'Tanggal_Konfirmasi' => $v['lobi'] !== 'Pending' ? $v['tgl_kunjungan'] . ' ' . $v['masuk'] : null,
            ]);

            TabelKonfirmasiK3::create([
                'Id_Kunjungan' => $kunjungan->Id_Kunjungan,
                'Status_Konfirmasi_K3' => $v['k3'],
                'Keterangan_K3' => $v['k3'] === 'Rejected' ? 'Belum melengkapi APD wajib' : ($v['k3'] === 'Approved' ? 'Memenuhi standar K3' : '-'),
                'Konfirmasi_By' => $v['k3'] !== 'Pending' ? 'Unit K3' : null,
                'Tanggal_Konfirmasi' => $v['k3'] !== 'Pending' ? $v['tgl_kunjungan'] . ' ' . $v['masuk'] : null,
            ]);
        }
    }
}
