@extends('layouts.dashboard')

@section('title', 'Dashboard Satpam Lobi')
@section('page_title', 'Dashboard Satpam Lobi')
@section('page_subtitle', 'Pos keamanan lobi utama — verifikasi kedatangan tamu')

@section('content')
    <section class="dash-hero">
        <div>
            <h1>Selamat Datang, {{ $namaUser }}</h1>
            <p>Konfirmasi kedatangan tamu di area lobi utama dan pantau status kunjungan aktif.</p>
        </div>
        <div class="hero-cta-group">
            <a href="{{ route('lobi.permohonan') }}" class="btn-primary-yellow">
                <i class="fas fa-clipboard-check"></i>
                <span>Proses Permohonan Lobi</span>
            </a>
            <a href="{{ route('tamu.status-lobi') }}" class="btn-ghost-light">
                <i class="fas fa-tasks"></i>
                <span>Cek Status Tamu</span>
            </a>
        </div>
    </section>

    <section class="stats-grid">
        @include('partials.dashboard.stat-card', [
            'label' => 'Menunggu Konfirmasi Lobi',
            'value' => $stats['menunggu_lobi'],
            'icon' => 'fa-hourglass-half',
            'variant' => 'amber',
            'hint' => 'Perlu verifikasi di lobi utama',
        ])
        @include('partials.dashboard.stat-card', [
            'label' => 'Disetujui Lobi',
            'value' => $stats['disetujui_lobi'],
            'icon' => 'fa-check-circle',
            'variant' => 'emerald',
            'hint' => 'Tamu telah diterima di lobi',
        ])
        @include('partials.dashboard.stat-card', [
            'label' => 'Ditolak Lobi',
            'value' => $stats['ditolak_lobi'],
            'icon' => 'fa-times-circle',
            'variant' => 'rose',
            'hint' => 'Permohonan tidak disetujui',
        ])
        @include('partials.dashboard.stat-card', [
            'label' => 'Tamu Hari Ini',
            'value' => $stats['tamu_hari_ini'],
            'icon' => 'fa-building',
            'variant' => 'blue',
            'hint' => 'Total kunjungan tercatat hari ini',
        ])
    </section>

    <section class="workspace-grid">
        <div>
            <div class="panel-card">
                <div class="panel-header">
                    <div class="panel-title"><i class="fas fa-clipboard-list"></i> Antrean Konfirmasi Lobi</div>
                    <a href="{{ route('lobi.permohonan') }}" class="panel-link">Lihat Semua &rarr;</a>
                </div>
                <div class="table-responsive">
                    @if($recentVisits->isEmpty())
                        <div class="empty-state">
                            <i class="fas fa-inbox"></i>
                            Belum ada permohonan kunjungan di lobi.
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
                    <div class="panel-title"><i class="fas fa-bolt"></i> Aksi Cepat Pos Lobi</div>
                </div>
                <div class="panel-body">
                    <div class="action-list">
                        <a href="{{ route('lobi.permohonan') }}" class="action-item">
                            <div class="action-item-icon"><i class="fas fa-clipboard-check"></i></div>
                            <div>
                                <div class="action-item-title">Permohonan Kunjungan</div>
                                <div class="action-item-sub">Setujui atau tolak kedatangan tamu</div>
                            </div>
                            <i class="fas fa-chevron-right action-item-arrow"></i>
                        </a>
                        <a href="{{ route('tamu.status-lobi') }}" class="action-item">
                            <div class="action-item-icon"><i class="fas fa-tasks"></i></div>
                            <div>
                                <div class="action-item-title">Cek Status Tamu</div>
                                <div class="action-item-sub">Pantau daftar tamu di area lobi</div>
                            </div>
                            <i class="fas fa-chevron-right action-item-arrow"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
@endsection
