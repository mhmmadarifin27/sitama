<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SITAMA - Dashboard Unit K3</title>
    <link rel="stylesheet" href="{{ asset('css/dashboard.css') }}">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
    <div class="header">
        <div class="nav-container">
            <div class="logo-area">
                <img src="{{ asset('img/pln.png') }}" alt="PLN Indonesia Power" class="logo-image">
            </div>
            <div class="cop-atas">
                <img src="{{ asset('img/cop.png') }}" alt="Cop Logo" class="cop-atas">
            </div>
            <div class="header-decoration"></div>
            <nav class="menu">
                <form method="POST" action="{{ route('logout') }}" style="display:inline;">
                    @csrf
                    <button type="submit" class="nav-button contact-btn" style="border:none; cursor:pointer;">
                        <i class="fas fa-sign-out-alt"></i>
                        <span>Logout</span>
                    </button>
                </form>
            </nav>
        </div>
    </div>

    <div class="main-content" style="padding: 32px 24px; max-width: 1100px; margin: 0 auto;">
        <h2 style="margin-bottom: 8px;">Selamat Datang, {{ $namaUser }}</h2>
        <p style="margin-bottom: 24px; color: #475569;">Dashboard Unit K3 SITAMA - PLN Indonesia Power</p>

        <div class="dashboard-cards" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px;">
            <a href="{{ route('k3.apd') }}" class="card" style="padding: 24px; border-radius: 12px; background: #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.08); text-decoration: none; color: #0f172a;">
                <i class="fas fa-hard-hat" style="font-size: 28px; color: #0284c7; margin-bottom: 10px; display: block;"></i>
                <strong>Cek Stock APD</strong>
            </a>
            <a href="{{ route('k3.permohonan') }}" class="card" style="padding: 24px; border-radius: 12px; background: #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.08); text-decoration: none; color: #0f172a;">
                <i class="fas fa-clipboard-check" style="font-size: 28px; color: #0284c7; margin-bottom: 10px; display: block;"></i>
                <strong>Permohonan Kunjungan K3</strong>
            </a>
        </div>
    </div>

    <script src="{{ asset('js/dashboard.js') }}"></script>
</body>
</html>
