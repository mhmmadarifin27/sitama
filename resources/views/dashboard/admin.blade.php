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
    <header class="dash-header">
        <div class="dash-nav">
            <div class="dash-brand">
                <img src="{{ asset('img/pln.png') }}" alt="PLN Indonesia Power" class="logo-pln">
                <img src="{{ asset('img/cop.png') }}" alt="Cop Logo" class="logo-cop">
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
        </div>
    </header>

    <main class="dash-main">
        <section class="dash-hero">
            <div>
                <h1>Selamat Datang, {{ $namaUser }}</h1>
                <p>Dashboard Admin SITAMA — PT PLN Indonesia Power UBP Keramasan</p>
            </div>
            <div class="dash-hero-tag">
                <i class="fas fa-bolt"></i>
                <span>Panel Manajemen Sistem</span>
            </div>
        </section>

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
</body>
</html>
