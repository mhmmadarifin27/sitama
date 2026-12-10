<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SITAMA - Dashboard Admin</title>
    <link rel="stylesheet" href="{{ asset('css/sitama-dashboard.css') }}">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <div class="sidebar-overlay" id="sidebarOverlay"></div>

    <aside class="dash-sidebar" id="dashSidebar">
        <div class="sidebar-brand">
            <img src="{{ asset('img/pln.png') }}" alt="PLN">
            <div>
                <span class="sidebar-brand-text">SITAMA</span>
                <span class="sidebar-brand-sub">UBP Keramasan</span>
            </div>
        </div>

        <nav class="sidebar-nav">
            <div class="sidebar-section-label">Menu Utama</div>
            <a href="{{ route('dashboard.admin') }}" class="sidebar-link active">
                <i class="fas fa-home"></i>
                <span>Dashboard</span>
            </a>
            <a href="{{ route('admin.apd') }}" class="sidebar-link">
                <i class="fas fa-hard-hat"></i>
                <span>Kelola Stock APD</span>
            </a>

            <div class="sidebar-section-label">Manajemen Petugas</div>
            <a href="{{ route('admin.users', ['type' => 'satpamdepan']) }}" class="sidebar-link">
                <i class="fas fa-shield-alt"></i>
                <span>Satpam Depan</span>
            </a>
            <a href="{{ route('admin.users', ['type' => 'satpamlobi']) }}" class="sidebar-link">
                <i class="fas fa-concierge-bell"></i>
                <span>Satpam Lobi</span>
            </a>
            <a href="{{ route('admin.users', ['type' => 'k3']) }}" class="sidebar-link">
                <i class="fas fa-user-cog"></i>
                <span>Unit K3</span>
            </a>
        </nav>

        <div class="sidebar-footer">
            PT PLN Indonesia Power<br>UBP Keramasan
        </div>
    </aside>

    <div class="dash-wrapper">
        <header class="dash-topbar">
            <div class="topbar-left">
                <button type="button" class="btn-menu-toggle" id="menuToggle" aria-label="Buka Menu">
                    <i class="fas fa-bars"></i>
                </button>
                <span class="topbar-title">Dashboard Admin</span>
            </div>
            <div class="dash-user-area">
                <span class="role-badge"><i class="fas fa-user-shield"></i> Administrator</span>
                <form method="POST" action="{{ route('logout') }}" style="display:inline;">
                    @csrf
                    <button type="submit" class="btn-logout">
                        <i class="fas fa-sign-out-alt"></i>
                        <span>Logout</span>
                    </button>
                </form>
            </div>
        </header>

        <main class="dash-main">
            <section class="dash-hero">
                <div>
                    <h1>Selamat Datang, {{ $namaUser }}</h1>
                    <p>Panel Manajemen Sistem Informasi Tamu &amp; Keamanan (SITAMA)</p>
                </div>
                <div class="dash-hero-tag">
                    <i class="fas fa-bolt"></i>
                    <span>Administrator</span>
                </div>
            </section>

            <div class="section-label">Akses Cepat</div>
            <section class="dash-grid">
                <a href="{{ route('admin.apd') }}" class="dash-card">
                    <div class="dash-card-icon"><i class="fas fa-hard-hat"></i></div>
                    <div class="dash-card-title">Kelola Stock APD</div>
                    <p class="dash-card-desc">Tambah, perbarui, dan pantau ketersediaan Alat Pelindung Diri untuk tamu.</p>
                    <div class="dash-card-footer">Buka Menu <i class="fas fa-arrow-right"></i></div>
                </a>

                <a href="{{ route('admin.users', ['type' => 'satpamdepan']) }}" class="dash-card">
                    <div class="dash-card-icon"><i class="fas fa-shield-alt"></i></div>
                    <div class="dash-card-title">Kelola Satpam Depan</div>
                    <p class="dash-card-desc">Atur akun petugas keamanan yang bertugas di pos gerbang depan.</p>
                    <div class="dash-card-footer">Buka Menu <i class="fas fa-arrow-right"></i></div>
                </a>

                <a href="{{ route('admin.users', ['type' => 'satpamlobi']) }}" class="dash-card">
                    <div class="dash-card-icon"><i class="fas fa-concierge-bell"></i></div>
                    <div class="dash-card-title">Kelola Satpam Lobi</div>
                    <p class="dash-card-desc">Atur akun petugas keamanan yang bertugas di area lobi utama.</p>
                    <div class="dash-card-footer">Buka Menu <i class="fas fa-arrow-right"></i></div>
                </a>

                <a href="{{ route('admin.users', ['type' => 'k3']) }}" class="dash-card">
                    <div class="dash-card-icon"><i class="fas fa-user-cog"></i></div>
                    <div class="dash-card-title">Kelola Unit K3</div>
                    <p class="dash-card-desc">Atur akun petugas Keselamatan dan Kesehatan Kerja (K3).</p>
                    <div class="dash-card-footer">Buka Menu <i class="fas fa-arrow-right"></i></div>
                </a>
            </section>
        </main>

        <footer class="dash-footer">
            &copy; {{ date('Y') }} SITAMA — PT PLN Indonesia Power UBP Keramasan
        </footer>
    </div>

    <script>
        const menuToggle = document.getElementById('menuToggle');
        const dashSidebar = document.getElementById('dashSidebar');
        const sidebarOverlay = document.getElementById('sidebarOverlay');

        menuToggle?.addEventListener('click', () => {
            dashSidebar.classList.toggle('open');
            sidebarOverlay.classList.toggle('open');
        });

        sidebarOverlay?.addEventListener('click', () => {
            dashSidebar.classList.remove('open');
            sidebarOverlay.classList.remove('open');
        });
    </script>
</body>
</html>
