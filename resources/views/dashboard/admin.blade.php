@extends('layouts.dashboard')

@section('title', 'Dashboard Admin')
@section('page_title', 'Dashboard Admin')
@section('page_subtitle', 'Ringkasan operasional SITAMA & manajemen sumber daya')

@section('content')
    <section class="dash-hero">
        <div>
            <h1>Selamat Datang, {{ $namaUser }}</h1>
            <p>Pantau aktivitas kunjungan tamu, ketersediaan APD, dan akun petugas secara terpusat.</p>
        </div>
        <div class="hero-cta-group">
            <a href="{{ route('admin.apd') }}" class="btn-primary-yellow">
                <i class="fas fa-hard-hat"></i>
                <span>Kelola Stock APD</span>
            </a>
            <a href="{{ route('admin.users', ['type' => 'satpamdepan']) }}" class="btn-ghost-light">
                <i class="fas fa-users-cog"></i>
                <span>Kelola Petugas</span>
            </a>
        </div>
    </section>

    <section class="stats-grid">
        @include('partials.dashboard.stat-card', [
            'label' => 'Kunjungan Hari Ini',
            'value' => $stats['kunjungan_hari_ini'],
            'icon' => 'fa-calendar-day',
            'variant' => 'blue',
            'hint' => 'Total tamu tercatat hari ini',
        ])
        @include('partials.dashboard.stat-card', [
            'label' => 'Tamu Aktif di Lokasi',
            'value' => $stats['tamu_aktif'],
            'icon' => 'fa-user-clock',
            'variant' => 'emerald',
            'hint' => 'Belum melakukan checkout',
        ])
        @include('partials.dashboard.stat-card', [
            'label' => 'Total Stok APD',
            'value' => $stats['total_stok_apd'],
            'icon' => 'fa-hard-hat',
            'variant' => $stats['apd_menipis'] > 0 ? 'amber' : 'blue',
            'hint' => $stats['apd_menipis'] > 0 ? $stats['apd_menipis'] . ' jenis APD stok menipis' : 'Semua stok dalam kondisi aman',
        ])
        @include('partials.dashboard.stat-card', [
            'label' => 'Total Akun Petugas',
            'value' => $stats['total_petugas'],
            'icon' => 'fa-users',
            'variant' => 'blue',
            'hint' => 'Admin, Unit K3, & Satpam',
        ])
    </section>

    <section class="workspace-grid">
        <div>
            <div class="panel-card">
                <div class="panel-header">
                    <div class="panel-title"><i class="fas fa-history"></i> Aktivitas Kunjungan Terbaru</div>
                </div>
                <div class="table-responsive">
                    @if($recentVisits->isEmpty())
                        <div class="empty-state">
                            <i class="fas fa-inbox"></i>
                            Belum ada data kunjungan tercatat.
                        </div>
                    @else
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Tamu / Instansi</th>
                                    <th>Tanggal &amp; Masuk</th>
                                    <th>Status K3</th>
                                    <th>Status Lobi</th>
                                </tr>
                            </thead>
                            <tbody>
                                @foreach($recentVisits as $visit)
                                    <tr>
                                        <td>
                                            <span class="td-primary">{{ $visit->tamu->Nama ?? 'Tamu #' . $visit->Id_Tamu }}</span>
                                            <span class="td-sub">{{ $visit->tamu->Instansi ?? '-' }}</span>
                                        </td>
                                        <td>
                                            <span class="td-primary">{{ $visit->Tanggal_Kunjungan ?? '-' }}</span>
                                            <span class="td-sub">{{ $visit->Waktu_Masuk ?? '-' }}</span>
                                        </td>
                                        <td>@include('partials.dashboard.status-badge', ['status' => $visit->konfirmasiK3->Status_Konfirmasi_K3 ?? null])</td>
                                        <td>@include('partials.dashboard.status-badge', ['status' => $visit->konfirmasiLobi->Status_Konfirmasi ?? null])</td>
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
                    <div class="panel-title"><i class="fas fa-hard-hat"></i> Monitor Stok APD</div>
                    <a href="{{ route('admin.apd') }}" class="panel-link">Kelola &rarr;</a>
                </div>
                <div class="panel-body">
                    @if($apdItems->isEmpty())
                        <div class="empty-state">Belum ada data APD.</div>
                    @else
                        <div class="stock-list">
                            @foreach($apdItems as $apd)
                                @php
                                    $qty = (int) $apd->Jumlah_Tersedia;
                                    $pct = min(100, max(6, $qty * 5));
                                    $isLow = $qty <= 5;
                                @endphp
                                <div>
                                    <div class="stock-row-top">
                                        <span>{{ $apd->Nama_APD }}</span>
                                        <span class="{{ $isLow ? 'stock-qty-low' : 'stock-qty-ok' }}">{{ $qty }} unit</span>
                                    </div>
                                    <div class="progress-track">
                                        <div class="progress-fill {{ $isLow ? 'low' : '' }}" style="width: {{ $pct }}%;"></div>
                                    </div>
                                </div>
                            @endforeach
                        </div>
                    @endif
                </div>
            </div>

            <div class="panel-card">
                <div class="panel-header">
                    <div class="panel-title"><i class="fas fa-user-shield"></i> Ringkasan Petugas</div>
                </div>
                <div class="panel-body">
                    <div class="role-summary-grid">
                        <div class="role-summary-box">
                            <div class="role-summary-count">{{ $roleCounts['admin'] }}</div>
                            <div class="role-summary-name">Administrator</div>
                        </div>
                        <div class="role-summary-box">
                            <div class="role-summary-count">{{ $roleCounts['k3'] }}</div>
                            <div class="role-summary-name">Unit K3</div>
                        </div>
                        <div class="role-summary-box">
                            <div class="role-summary-count">{{ $roleCounts['satpamdepan'] }}</div>
                            <div class="role-summary-name">Satpam Depan</div>
                        </div>
                        <div class="role-summary-box">
                            <div class="role-summary-count">{{ $roleCounts['satpamlobi'] }}</div>
                            <div class="role-summary-name">Satpam Lobi</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
@endsection
