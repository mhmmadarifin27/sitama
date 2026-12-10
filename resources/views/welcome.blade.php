<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SITAMA - Sistem Informasi Tamu PLN Indonesia Power</title>
    <link rel="stylesheet" href="{{ asset('css/index.css') }}">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
    <div style="min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px; background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%); color: #fff; font-family: sans-serif;">
        <img src="{{ asset('img/pln.png') }}" alt="PLN Indonesia Power" style="height: 72px; margin-bottom: 16px;">
        <h1 style="margin: 0 0 8px; font-size: 2rem; text-align: center;">SITAMA</h1>
        <p style="margin: 0 0 32px; opacity: 0.85; text-align: center;">Sistem Informasi Tamu &amp; K3 - PLN Indonesia Power</p>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; width: 100%; max-width: 880px;">
            <a href="{{ route('login.show', ['role' => 'admin']) }}" style="background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); border-radius: 12px; padding: 24px; color: #fff; text-decoration: none; text-align: center;">
                <i class="fas fa-user-shield" style="font-size: 28px; margin-bottom: 10px; display: block;"></i>
                <strong>Login Admin</strong>
            </a>
            <a href="{{ route('login.show', ['role' => 'k3']) }}" style="background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); border-radius: 12px; padding: 24px; color: #fff; text-decoration: none; text-align: center;">
                <i class="fas fa-hard-hat" style="font-size: 28px; margin-bottom: 10px; display: block;"></i>
                <strong>Login Unit K3</strong>
            </a>
            <a href="{{ route('login.show', ['role' => 'satpamdepan']) }}" style="background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); border-radius: 12px; padding: 24px; color: #fff; text-decoration: none; text-align: center;">
                <i class="fas fa-shield-alt" style="font-size: 28px; margin-bottom: 10px; display: block;"></i>
                <strong>Login Satpam Depan</strong>
            </a>
            <a href="{{ route('login.show', ['role' => 'satpamlobi']) }}" style="background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); border-radius: 12px; padding: 24px; color: #fff; text-decoration: none; text-align: center;">
                <i class="fas fa-concierge-bell" style="font-size: 28px; margin-bottom: 10px; display: block;"></i>
                <strong>Login Satpam Lobi</strong>
            </a>
        </div>
    </div>
    <script src="{{ asset('js/index.js') }}"></script>
</body>
</html>
