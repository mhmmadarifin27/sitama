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
    <header class="dash-header">
        <div class="dash-nav">
            <div class="dash-brand">
                <img src="{{ asset('img/pln.png') }}" alt="PLN Indonesia Power" class="logo-pln">
                <img src="{{ asset('img/cop.png') }}" alt="Cop Logo" class="logo-cop">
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
</body>
</html>
