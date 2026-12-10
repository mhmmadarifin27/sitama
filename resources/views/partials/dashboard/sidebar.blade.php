@php
    $role = session('role', 'admin');
    $nama = session('nama', 'Petugas');
    $initials = strtoupper(substr(preg_replace('/[^A-Za-z]/', '', $nama) ?: 'U', 0, 2));

    $roleLabels = [
        'admin' => 'Administrator',
        'k3' => 'Unit K3',
        'satpamdepan' => 'Satpam Depan',
        'satpamlobi' => 'Satpam Lobi',
    ];
@endphp

<aside class="dash-sidebar" id="dashSidebar">
    <div class="sidebar-brand">
        <div class="sidebar-logo-box">
            <img src="{{ asset('img/pln.png') }}" alt="PLN">
        </div>
        <div>
            <span class="sidebar-brand-text">SITAMA</span>
            <span class="sidebar-brand-sub">UBP Keramasan</span>
        </div>
    </div>

    <nav class="sidebar-nav">
        @if($role === 'admin')
            <div class="sidebar-section-label">Utama</div>
            <a href="{{ route('dashboard.admin') }}" class="sidebar-link {{ request()->routeIs('dashboard.admin') ? 'active' : '' }}">
                <i class="fas fa-chart-pie"></i>
                <span>Overview</span>
            </a>
            <a href="{{ route('admin.apd') }}" class="sidebar-link {{ request()->routeIs('admin.apd*') ? 'active' : '' }}">
                <i class="fas fa-hard-hat"></i>
                <span>Kelola Stock APD</span>
            </a>

            <div class="sidebar-section-label">Manajemen Petugas</div>
            <a href="{{ route('admin.users', ['type' => 'satpamdepan']) }}" class="sidebar-link {{ request()->is('admin/users/satpamdepan') ? 'active' : '' }}">
                <i class="fas fa-shield-alt"></i>
                <span>Satpam Depan</span>
            </a>
            <a href="{{ route('admin.users', ['type' => 'satpamlobi']) }}" class="sidebar-link {{ request()->is('admin/users/satpamlobi') ? 'active' : '' }}">
                <i class="fas fa-concierge-bell"></i>
                <span>Satpam Lobi</span>
            </a>
            <a href="{{ route('admin.users', ['type' => 'k3']) }}" class="sidebar-link {{ request()->is('admin/users/k3') ? 'active' : '' }}">
                <i class="fas fa-user-cog"></i>
                <span>Unit K3</span>
            </a>
        @elseif($role === 'k3')
            <div class="sidebar-section-label">Menu Unit K3</div>
            <a href="{{ route('dashboard.k3') }}" class="sidebar-link {{ request()->routeIs('dashboard.k3') ? 'active' : '' }}">
                <i class="fas fa-chart-pie"></i>
                <span>Overview</span>
            </a>
            <a href="{{ route('k3.permohonan') }}" class="sidebar-link {{ request()->routeIs('k3.permohonan') ? 'active' : '' }}">
                <i class="fas fa-clipboard-check"></i>
                <span>Permohonan Kunjungan</span>
            </a>
            <a href="{{ route('k3.apd') }}" class="sidebar-link {{ request()->routeIs('k3.apd') ? 'active' : '' }}">
                <i class="fas fa-hard-hat"></i>
                <span>Cek Stock APD</span>
            </a>
        @elseif($role === 'satpamdepan')
            <div class="sidebar-section-label">Pos Gerbang Depan</div>
            <a href="{{ route('dashboard.satpamdepan') }}" class="sidebar-link {{ request()->routeIs('dashboard.satpamdepan') ? 'active' : '' }}">
                <i class="fas fa-chart-pie"></i>
                <span>Overview</span>
            </a>
            <a href="{{ route('tamu.input') }}" class="sidebar-link {{ request()->routeIs('tamu.input') ? 'active' : '' }}">
                <i class="fas fa-user-plus"></i>
                <span>Input Data Tamu</span>
            </a>
            <a href="{{ route('tamu.status-depan') }}" class="sidebar-link {{ request()->routeIs('tamu.status-depan') ? 'active' : '' }}">
                <i class="fas fa-tasks"></i>
                <span>Cek Status &amp; Checkout</span>
            </a>
            <a href="{{ route('tamu.rekap') }}" class="sidebar-link {{ request()->routeIs('tamu.rekap') ? 'active' : '' }}">
                <i class="fas fa-file-alt"></i>
                <span>Rekap Data Tamu</span>
            </a>
        @elseif($role === 'satpamlobi')
            <div class="sidebar-section-label">Pos Lobi Utama</div>
            <a href="{{ route('dashboard.satpamlobi') }}" class="sidebar-link {{ request()->routeIs('dashboard.satpamlobi') ? 'active' : '' }}">
                <i class="fas fa-chart-pie"></i>
                <span>Overview</span>
            </a>
            <a href="{{ route('lobi.permohonan') }}" class="sidebar-link {{ request()->routeIs('lobi.permohonan') ? 'active' : '' }}">
                <i class="fas fa-clipboard-check"></i>
                <span>Permohonan Kunjungan</span>
            </a>
            <a href="{{ route('tamu.status-lobi') }}" class="sidebar-link {{ request()->routeIs('tamu.status-lobi') ? 'active' : '' }}">
                <i class="fas fa-tasks"></i>
                <span>Cek Status Tamu</span>
            </a>
        @endif

        <div class="sidebar-section-label">Lainnya</div>
        <a href="{{ route('home') }}" class="sidebar-link">
            <i class="fas fa-globe"></i>
            <span>Halaman Beranda</span>
        </a>
    </nav>

    <div class="sidebar-user">
        <div class="sidebar-avatar">{{ $initials }}</div>
        <div class="sidebar-user-info">
            <div class="sidebar-user-name">{{ $nama }}</div>
            <div class="sidebar-user-role">{{ $roleLabels[$role] ?? 'Petugas' }}</div>
        </div>
    </div>
</aside>
