<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SITAMA - Dashboard Satpam Lobi</title>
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
            <div class="sidebar-section-label">Menu Satpam Lobi</div>
            <a href="{{ route('dashboard.satpamlobi') }}" class="sidebar-link active">
                <i class="fas fa-home"></i>
                <span>Dashboard</span>
            </a>
            <a href="{{ route('lobi.permohonan') }}" class="sidebar-link">
                <i class="fas fa-clipboard-check"></i>
                <span>Permohonan Kunjungan</span>
            </a>
            <a href="{{ route('tamu.status-lobi') }}" class="sidebar-link">
                <i class="fas fa-tasks"></i>
                <span>Cek Status Tamu</span>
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
                <span class="topbar-title">Dashboard Satpam Lobi</span>
            </div>
            <div class="dash-user-area">
                <span class="role-badge"><i class="fas fa-concierge-bell"></i> Satpam Lobi</span>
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
                    <p>Dashboard Satpam Lobi SITAMA — PT PLN Indonesia Power UBP Keramasan</p>
                </div>
                <div class="dash-hero-tag">
                    <i class="fas fa-building"></i>
                    <span>Pos Keamanan Lobi Utama</span>
                </div>
            </section>

            <div class="section-label">Akses Cepat</div>
            <section class="dash-grid">
                <a href="{{ route('lobi.permohonan') }}" class="dash-card">
                    <div class="dash-card-icon"><i class="fas fa-clipboard-check"></i></div>
                    <div class="dash-card-title">Permohonan Kunjungan</div>
                    <p class="dash-card-desc">Konfirmasi kedatangan tamu yang telah disetujui menuju area lobi.</p>
                    <div class="dash-card-footer">Buka Menu <i class="fas fa-arrow-right"></i></div>
                </a>

                <a href="{{ route('tamu.status-lobi') }}" class="dash-card">
                    <div class="dash-card-icon"><i class="fas fa-tasks"></i></div>
                    <div class="dash-card-title">Cek Status Tamu</div>
                    <p class="dash-card-desc">Pantau status tamu yang sedang berada di area lobi gedung.</p>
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
