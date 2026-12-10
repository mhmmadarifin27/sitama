<?php

use App\Http\Controllers\ApdController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\KunjunganController;
use App\Http\Controllers\TamuController;
use App\Http\Controllers\UserManagementController;
use Illuminate\Support\Facades\Route;

Route::view('/', 'welcome')->name('home');

Route::get('/login', [AuthController::class, 'showUnifiedLogin'])->name('login.unified');
Route::post('/login', [AuthController::class, 'unifiedLogin'])->name('login.unified.submit');
Route::get('/login/{role}', [AuthController::class, 'showLogin'])->name('login.show');
Route::post('/login/{role}', [AuthController::class, 'login'])->name('login.submit');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
Route::get('/logout', [AuthController::class, 'logout']);

// Admin routes
Route::middleware('role:admin')->group(function () {
    Route::get('/dashboard/admin', [DashboardController::class, 'admin'])->name('dashboard.admin');
    Route::get('/admin/apd', [ApdController::class, 'adminIndex'])->name('admin.apd');
    Route::post('/admin/apd', [ApdController::class, 'store'])->name('admin.apd.store');
    Route::put('/admin/apd/{id}', [ApdController::class, 'update'])->name('admin.apd.update');
    Route::delete('/admin/apd/{id}', [ApdController::class, 'destroy'])->name('admin.apd.destroy');

    Route::get('/admin/users/{type}', [UserManagementController::class, 'index'])->name('admin.users');
    Route::post('/admin/users/{type}', [UserManagementController::class, 'store'])->name('admin.users.store');
    Route::delete('/admin/users/{type}/{id}', [UserManagementController::class, 'destroy'])->name('admin.users.destroy');
});

// Unit K3 routes
Route::middleware('role:k3')->group(function () {
    Route::get('/dashboard/k3', [DashboardController::class, 'k3'])->name('dashboard.k3');
    Route::get('/k3/apd', [ApdController::class, 'index'])->name('k3.apd');
    Route::get('/k3/permohonan', [KunjunganController::class, 'permohonanK3'])->name('k3.permohonan');
    Route::post('/k3/permohonan/{id}', [KunjunganController::class, 'konfirmasiK3'])->name('k3.konfirmasi');
});

// Satpam Depan routes
Route::middleware('role:satpamdepan')->group(function () {
    Route::get('/dashboard/satpamdepan', [DashboardController::class, 'satpamDepan'])->name('dashboard.satpamdepan');
    Route::get('/tamu/input', [TamuController::class, 'create'])->name('tamu.input');
    Route::post('/tamu/input', [TamuController::class, 'store'])->name('tamu.store');
    Route::get('/tamu/status-depan', [TamuController::class, 'statusDepan'])->name('tamu.status-depan');
    Route::post('/tamu/checkout/{id}', [TamuController::class, 'checkout'])->name('tamu.checkout');
    Route::get('/tamu/rekap', [TamuController::class, 'rekap'])->name('tamu.rekap');
});

// Satpam Lobi routes
Route::middleware('role:satpamlobi')->group(function () {
    Route::get('/dashboard/satpamlobi', [DashboardController::class, 'satpamLobi'])->name('dashboard.satpamlobi');
    Route::get('/tamu/status-lobi', [TamuController::class, 'statusLobi'])->name('tamu.status-lobi');
    Route::get('/lobi/permohonan', [KunjunganController::class, 'permohonanLobi'])->name('lobi.permohonan');
    Route::post('/lobi/permohonan/{id}', [KunjunganController::class, 'konfirmasiLobi'])->name('lobi.konfirmasi');
});
