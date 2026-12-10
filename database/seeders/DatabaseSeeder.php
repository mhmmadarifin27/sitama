<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $accounts = [
            [
                'name' => 'Administrator',
                'username' => 'admin',
                'email' => 'admin@sitama.local',
                'password' => Hash::make('admin123'),
                'role' => 'admin',
            ],
            [
                'name' => 'Petugas Unit K3',
                'username' => 'k3',
                'email' => 'k3@sitama.local',
                'password' => Hash::make('k3123'),
                'role' => 'k3',
            ],
            [
                'name' => 'Satpam Depan',
                'username' => 'satpamdepan',
                'email' => 'satpamdepan@sitama.local',
                'password' => Hash::make('depan123'),
                'role' => 'satpamdepan',
            ],
            [
                'name' => 'Satpam Lobi',
                'username' => 'satpamlobi',
                'email' => 'satpamlobi@sitama.local',
                'password' => Hash::make('lobi123'),
                'role' => 'satpamlobi',
            ],
        ];

        foreach ($accounts as $account) {
            User::firstOrCreate(
                ['username' => $account['username']],
                $account
            );
        }

        $this->call(DummySitamaSeeder::class);
    }
}
