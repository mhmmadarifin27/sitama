<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SITAMA - Dashboard Unit K3</title>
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
            <div class="sidebar-section-label">Menu Unit K3</div>
            <a href="{{ route('dashboard.k3') }}" class="sidebar-link active">
                <i class="fas fa-home"></i>
                <span>Dashboard</span>
            </a>
            <a href="{{ route('k3.permohonan') }}" class="sidebar-link">
                <i class="fas fa-clipboard-check"></i>
                <span>Permohonan Kunjungan</span>
            </a>
            <a href="{{ route('k3.apd') }}" class="sidebar-link">
                <i class="fas fa-hard-hat"></i>
                <span>Cek Stock APD</span>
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
                <span class="topbar-title">Dashboard Unit K3</span>
            </div>
            <div class="dash-user-area">
                <span class="role-badge"><i class="fas fa-hard-hat"></i> Unit K3</span>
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
                    <p>Dashboard Unit K3 SITAMA — PT PLN Indonesia Power UBP Keramasan</p>
                </div>
                <div class="dash-hero-tag">
                    <i class="fas fa-shield-virus"></i>
                    <span>Keselamatan &amp; Kesehatan Kerja</span>
                </div>
            </section>

            <div class="section-label">Akses Cepat</div>
            <section class="dash-grid">
                <a href="{{ route('k3.permohonan') }}" class="dash-card">
                    <div class="dash-card-icon"><i class="fas fa-clipboard-check"></i></div>
                    <div class="dash-card-title">Permohonan Kunjungan</div>
                    <p class="dash-card-desc">Tinjau dan konfirmasi permohonan kunjungan tamu dari aspek keselamatan K3.</p>
                    <div class="dash-card-footer">Buka Menu <i class="fas fa-arrow-right"></i></div>
                </a>

                <a href="{{ route('k3.apd') }}" class="dash-card">
                    <div class="dash-card-icon"><i class="fas fa-hard-hat"></i></div>
                    <div class="dash-card-title">Cek Stock APD</div>
                    <p class="dash-card-desc">Pantau jumlah ketersediaan Alat Pelindung Diri yang tersedia untuk tamu.</p>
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
