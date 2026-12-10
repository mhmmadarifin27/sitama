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
    <header class="dash-header">
        <div class="dash-nav">
            <div class="dash-brand">
                <img src="{{ asset('img/pln.png') }}" alt="PLN Indonesia Power" class="logo-pln">
                <img src="{{ asset('img/cop.png') }}" alt="Cop Logo" class="logo-cop">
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
</body>
</html>
