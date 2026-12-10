<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SITAMA - Dashboard Satpam Depan</title>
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
            <div class="sidebar-section-label">Menu Satpam Depan</div>
            <a href="{{ route('dashboard.satpamdepan') }}" class="sidebar-link active">
                <i class="fas fa-home"></i>
                <span>Dashboard</span>
            </a>
            <a href="{{ route('tamu.input') }}" class="sidebar-link">
                <i class="fas fa-user-plus"></i>
                <span>Input Data Tamu</span>
            </a>
            <a href="{{ route('tamu.status-depan') }}" class="sidebar-link">
                <i class="fas fa-tasks"></i>
                <span>Cek Status Tamu</span>
            </a>
            <a href="{{ route('tamu.rekap') }}" class="sidebar-link">
                <i class="fas fa-file-alt"></i>
                <span>Rekap Data Tamu</span>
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
                <span class="topbar-title">Dashboard Satpam Depan</span>
            </div>
            <div class="dash-user-area">
                <span class="role-badge"><i class="fas fa-shield-alt"></i> Satpam Depan</span>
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
                    <p>Dashboard Satpam Depan SITAMA — PT PLN Indonesia Power UBP Keramasan</p>
                </div>
                <div class="dash-hero-tag">
                    <i class="fas fa-door-open"></i>
                    <span>Pos Keamanan Gerbang Depan</span>
                </div>
            </section>

            <div class="section-label">Akses Cepat</div>
            <section class="dash-grid">
                <a href="{{ route('tamu.input') }}" class="dash-card">
                    <div class="dash-card-icon"><i class="fas fa-user-plus"></i></div>
                    <div class="dash-card-title">Input Data Tamu</div>
                    <p class="dash-card-desc">Daftarkan tamu baru yang masuk beserta keperluan dan peminjaman APD.</p>
                    <div class="dash-card-footer">Buka Menu <i class="fas fa-arrow-right"></i></div>
                </a>

                <a href="{{ route('tamu.status-depan') }}" class="dash-card">
                    <div class="dash-card-icon"><i class="fas fa-tasks"></i></div>
                    <div class="dash-card-title">Cek Status Tamu</div>
                    <p class="dash-card-desc">Pantau status verifikasi tamu yang sedang berkunjung dan proses checkout.</p>
                    <div class="dash-card-footer">Buka Menu <i class="fas fa-arrow-right"></i></div>
                </a>

                <a href="{{ route('tamu.rekap') }}" class="dash-card">
                    <div class="dash-card-icon"><i class="fas fa-file-alt"></i></div>
                    <div class="dash-card-title">Rekap Data Tamu</div>
                    <p class="dash-card-desc">Lihat riwayat lengkap dan laporan kunjungan tamu.</p>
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
