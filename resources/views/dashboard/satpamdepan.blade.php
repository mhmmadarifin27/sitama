@extends('layouts.dashboard')

@section('title', 'Dashboard Satpam Depan')
@section('page_title', 'Dashboard Satpam Depan')
@section('page_subtitle', 'Pos keamanan gerbang depan — registrasi & pemantauan tamu')

@section('content')
    <section class="dash-hero">
        <div>
            <h1>Selamat Datang, {{ $namaUser }}</h1>
            <p>Kelola registrasi tamu masuk, pemantauan status persetujuan, serta proses checkout tamu.</p>
        </div>
        <div class="hero-cta-group">
            <a href="{{ route('tamu.input') }}" class="btn-primary-yellow">
                <i class="fas fa-user-plus"></i>
                <span>Input Tamu Baru</span>
            </a>
            <a href="{{ route('tamu.status-depan') }}" class="btn-ghost-light">
                <i class="fas fa-tasks"></i>
                <span>Cek Status &amp; Checkout</span>
            </a>
        </div>
    </section>

    <section class="stats-grid">
        @include('partials.dashboard.stat-card', [
            'label' => 'Tamu Masuk Hari Ini',
            'value' => $stats['tamu_hari_ini'],
            'icon' => 'fa-door-open',
            'variant' => 'blue',
            'hint' => 'Tercatat di pos depan hari ini',
        ])
        @include('partials.dashboard.stat-card', [
            'label' => 'Sedang Berkunjung',
            'value' => $stats['tamu_aktif'],
            'icon' => 'fa-user-clock',
            'variant' => 'amber',
            'hint' => 'Belum checkout dari lokasi',
        ])
        @include('partials.dashboard.stat-card', [
            'label' => 'Sudah Checkout',
            'value' => $stats['sudah_checkout'],
            'icon' => 'fa-sign-out-alt',
            'variant' => 'emerald',
            'hint' => 'Kunjungan telah selesai',
        ])
        @include('partials.dashboard.stat-card', [
            'label' => 'Total Rekap Tamu',
            'value' => $stats['total_rekap'],
            'icon' => 'fa-file-alt',
            'variant' => 'blue',
            'hint' => 'Akumulasi seluruh kunjungan',
        ])
    </section>

    <section class="workspace-grid">
        <div>
            <div class="panel-card">
                <div class="panel-header">
                    <div class="panel-title"><i class="fas fa-users"></i> Daftar Tamu Terbaru</div>
                    <a href="{{ route('tamu.status-depan') }}" class="panel-link">Kelola Status &rarr;</a>
                </div>
                <div class="table-responsive">
                    @if($recentVisits->isEmpty())
                        <div class="empty-state">
                            <i class="fas fa-user-friends"></i>
                            Belum ada data tamu tercatat.
                        </div>
                    @else
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Tamu / Instansi</th>
                                    <th>Masuk</th>
                                    <th>Status K3</th>
                                    <th>Status Lobi</th>
                                    <th>Checkout</th>
                                </tr>
                            </thead>
                            <tbody>
                                @foreach($recentVisits as $visit)
                                    <tr>
                                        <td>
                                            <span class="td-primary">{{ $visit->tamu->Nama ?? 'Tamu #' . $visit->Id_Tamu }}</span>
                                            <span class="td-sub">{{ $visit->tamu->Instansi ?? '-' }}</span>
                                        </td>
                                        <td>{{ $visit->Waktu_Masuk ?? '-' }}</td>
                                        <td>@include('partials.dashboard.status-badge', ['status' => $visit->konfirmasiK3->Status_Konfirmasi_K3 ?? null])</td>
                                        <td>@include('partials.dashboard.status-badge', ['status' => $visit->konfirmasiLobi->Status_Konfirmasi ?? null])</td>
                                        <td>
                                            @if($visit->Waktu_Keluar)
                                                <span class="status-pill pill-success">{{ $visit->Waktu_Keluar }}</span>
                                            @else
                                                <span class="status-pill pill-warning">Di Lokasi</span>
                                            @endif
                                        </td>
                                    </tr>
                                @endforeach
                            </tbody>
                        </table>
                    @endif
                </div>
            </div>
        </div>

        <div>
            <div class="panel-card">
                <div class="panel-header">
                    <div class="panel-title"><i class="fas fa-bolt"></i> Aksi Cepat Pos Depan</div>
                </div>
                <div class="panel-body">
                    <div class="action-list">
                        <a href="{{ route('tamu.input') }}" class="action-item">
                            <div class="action-item-icon"><i class="fas fa-user-plus"></i></div>
                            <div>
                                <div class="action-item-title">Input Data Tamu</div>
                                <div class="action-item-sub">Registrasi tamu baru &amp; peminjaman APD</div>
                            </div>
                            <i class="fas fa-chevron-right action-item-arrow"></i>
                        </a>
                        <a href="{{ route('tamu.status-depan') }}" class="action-item">
                            <div class="action-item-icon"><i class="fas fa-tasks"></i></div>
                            <div>
                                <div class="action-item-title">Cek Status &amp; Checkout</div>
                                <div class="action-item-sub">Pantau persetujuan &amp; catat waktu keluar</div>
                            </div>
                            <i class="fas fa-chevron-right action-item-arrow"></i>
                        </a>
                        <a href="{{ route('tamu.rekap') }}" class="action-item">
                            <div class="action-item-icon"><i class="fas fa-file-alt"></i></div>
                            <div>
                                <div class="action-item-title">Rekap Data Tamu</div>
                                <div class="action-item-sub">Riwayat lengkap kunjungan tamu</div>
                            </div>
                            <i class="fas fa-chevron-right action-item-arrow"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
@endsection
