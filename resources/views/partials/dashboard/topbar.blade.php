@php
    $role = session('role', 'admin');
    $roleIcons = [
        'admin' => 'fa-user-shield',
        'k3' => 'fa-hard-hat',
        'satpamdepan' => 'fa-shield-alt',
        'satpamlobi' => 'fa-concierge-bell',
    ];
    $roleLabels = [
        'admin' => 'Administrator',
        'k3' => 'Unit K3',
        'satpamdepan' => 'Satpam Depan',
        'satpamlobi' => 'Satpam Lobi',
    ];
@endphp

<header class="dash-topbar">
    <div class="topbar-left">
        <button type="button" class="btn-menu-toggle" id="menuToggle" aria-label="Buka Menu">
            <i class="fas fa-bars"></i>
        </button>

        <div class="topbar-brand-group">
            <img src="{{ asset('img/pln.png') }}" alt="PLN Indonesia Power" class="topbar-logo-pln">
            <img src="{{ asset('img/cop.png') }}" alt="Cop Logo" class="topbar-logo-cop">
        </div>

        <span class="topbar-divider"></span>

        <div>
            <div class="topbar-title">@yield('page_title', 'Dashboard')</div>
            <div class="topbar-subtitle">@yield('page_subtitle', 'PT PLN Indonesia Power UBP Keramasan')</div>
        </div>
    </div>

    <div class="dash-user-area">
        <div class="topbar-clock" title="Waktu Lokal">
            <i class="far fa-clock"></i>
            <span id="liveClock">--:--:-- WIB</span>
        </div>

        <span class="role-badge">
            <i class="fas {{ $roleIcons[$role] ?? 'fa-user' }}"></i>
            <span>{{ $roleLabels[$role] ?? 'Petugas' }}</span>
        </span>

        <form method="POST" action="{{ route('logout') }}" style="display:inline;">
            @csrf
            <button type="submit" class="btn-logout">
                <i class="fas fa-sign-out-alt"></i>
                <span>Logout</span>
            </button>
        </form>
    </div>
</header>
