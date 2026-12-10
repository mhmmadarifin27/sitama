@extends('layouts.dashboard')

@section('title', 'Dashboard Unit K3')
@section('page_title', 'Dashboard Unit K3')
@section('page_subtitle', 'Verifikasi keselamatan kerja & pemantauan stok APD')

@section('content')
    <section class="dash-hero">
        <div>
            <h1>Selamat Datang, {{ $namaUser }}</h1>
            <p>Tinjau permohonan kunjungan tamu dan pastikan ketersediaan Alat Pelindung Diri.</p>
        </div>
        <div class="hero-cta-group">
            <a href="{{ route('k3.permohonan') }}" class="btn-primary-yellow">
                <i class="fas fa-clipboard-check"></i>
                <span>Proses Permohonan K3</span>
            </a>
            <a href="{{ route('k3.apd') }}" class="btn-ghost-light">
                <i class="fas fa-hard-hat"></i>
                <span>Cek Stock APD</span>
            </a>
        </div>
    </section>

    <section class="stats-grid">
        @include('partials.dashboard.stat-card', [
            'label' => 'Menunggu Verifikasi K3',
            'value' => $stats['menunggu_k3'],
            'icon' => 'fa-hourglass-half',
            'variant' => 'amber',
            'hint' => 'Perlu persetujuan keselamatan',
        ])
        @include('partials.dashboard.stat-card', [
            'label' => 'Disetujui K3',
            'value' => $stats['disetujui_k3'],
            'icon' => 'fa-check-circle',
            'variant' => 'emerald',
            'hint' => 'Kunjungan memenuhi standar K3',
        ])
        @include('partials.dashboard.stat-card', [
            'label' => 'Ditolak K3',
            'value' => $stats['ditolak_k3'],
            'icon' => 'fa-times-circle',
            'variant' => 'rose',
            'hint' => 'Tidak memenuhi syarat K3',
        ])
        @include('partials.dashboard.stat-card', [
            'label' => 'Total Stok APD',
            'value' => $stats['total_stok_apd'],
            'icon' => 'fa-hard-hat',
            'variant' => $stats['apd_menipis'] > 0 ? 'amber' : 'blue',
            'hint' => $stats['apd_menipis'] > 0 ? $stats['apd_menipis'] . ' item perlu diperhatikan' : 'Stok APD memadai',
        ])
    </section>

    <section class="workspace-grid">
        <div>
            <div class="panel-card">
                <div class="panel-header">
                    <div class="panel-title"><i class="fas fa-clipboard-list"></i> Permohonan Kunjungan Terbaru</div>
                    <a href="{{ route('k3.permohonan') }}" class="panel-link">Lihat Semua &rarr;</a>
                </div>
                <div class="table-responsive">
                    @if($recentVisits->isEmpty())
                        <div class="empty-state">
                            <i class="fas fa-clipboard-check"></i>
                            Belum ada permohonan kunjungan.
                        </div>
                    @else
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Tamu / Instansi</th>
                                    <th>Tanggal</th>
                                    <th>Keperluan</th>
                                    <th>Status K3</th>
                                </tr>
                            </thead>
                            <tbody>
                                @foreach($recentVisits as $visit)
                                    <tr>
                                        <td>
                                            <span class="td-primary">{{ $visit->tamu->Nama ?? 'Tamu #' . $visit->Id_Tamu }}</span>
                                            <span class="td-sub">{{ $visit->tamu->Instansi ?? '-' }}</span>
                                        </td>
                                        <td>{{ $visit->Tanggal_Kunjungan ?? '-' }}</td>
                                        <td>{{ \Illuminate\Support\Str::limit($visit->Keterangan_kunjungan ?? '-', 36) }}</td>
                                        <td>@include('partials.dashboard.status-badge', ['status' => $visit->konfirmasiK3->Status_Konfirmasi_K3 ?? null])</td>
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
                    <div class="panel-title"><i class="fas fa-hard-hat"></i> Ketersediaan APD</div>
                    <a href="{{ route('k3.apd') }}" class="panel-link">Detail &rarr;</a>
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
        </div>
    </section>
@endsection
