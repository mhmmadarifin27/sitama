<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PLN Indonesia Power - Login {{ $roleLabel }}</title>
    <link rel="stylesheet" href="{{ asset('css/login.css') }}">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body class="loaded">
    <div id="loadingScreen" class="loading-screen hidden">
        <div class="loading-spinner">
            <div class="spinner-inner">
                <i class="fas fa-bolt"></i>
            </div>
        </div>
        <div class="loading-text">PLN Indonesia Power</div>
    </div>

    <div class="login-container">
        <div class="login-card">
            <div class="login-header">
                <img src="{{ asset('img/pln.png') }}" alt="PLN Indonesia Power" class="login-logo">
                <h2>Login {{ $roleLabel }}</h2>
                <p>SITAMA - PLN Indonesia Power</p>
            </div>

            @if(session('login_error'))
                <div class="error-message" style="display:block; background:#fee2e2; color:#991b1b; padding:10px; border-radius:8px; margin-bottom:15px; text-align:center;">
                    Username atau password salah!
                </div>
            @endif

            <form method="POST" action="{{ route('login.submit', ['role' => $role]) }}" class="login-form">
                @csrf
                <div class="input-group">
                    <label for="username"><i class="fas fa-user"></i> Username</label>
                    <input type="text" id="username" name="username" value="{{ old('username') }}" placeholder="Masukkan username" required>
                </div>
                <div class="input-group">
                    <label for="password"><i class="fas fa-lock"></i> Password</label>
                    <input type="password" id="password" name="password" placeholder="Masukkan password" required>
                </div>
                <button type="submit" class="login-btn">
                    <span>Masuk</span>
                    <i class="fas fa-arrow-right"></i>
                </button>
            </form>

            <div class="login-footer" style="margin-top: 16px; text-align: center;">
                <a href="{{ route('home') }}" style="color: #0284c7; text-decoration: none; font-size: 14px;">
                    <i class="fas fa-arrow-left"></i> Kembali ke Beranda
                </a>
            </div>
        </div>
    </div>

    <script src="{{ asset('js/login.js') }}"></script>
</body>
</html>
