<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Dashboard') — SITAMA PLN IP UBP Keramasan</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="{{ asset('css/dashboard/tokens.css') }}">
    <link rel="stylesheet" href="{{ asset('css/dashboard/layout.css') }}">
    <link rel="stylesheet" href="{{ asset('css/dashboard/components.css') }}">
    <link rel="stylesheet" href="{{ asset('css/dashboard/forms.css') }}">
    @stack('styles')
</head>
<body>
    <div class="sidebar-overlay" id="sidebarOverlay"></div>

    @include('partials.dashboard.sidebar')

    <div class="dash-wrapper">
        @include('partials.dashboard.topbar')

        <main class="dash-main">
            @if(session('success'))
                <div class="alert-banner alert-success">
                    <i class="fas fa-check-circle"></i>
                    <span>{{ session('success') }}</span>
                </div>
            @endif

            @if($errors->any())
                <div class="alert-banner alert-danger">
                    <i class="fas fa-exclamation-triangle"></i>
                    <span>{{ $errors->first() }}</span>
                </div>
            @endif

            @yield('content')
        </main>

        <footer class="dash-footer">
            <span>&copy; {{ date('Y') }} <strong>SITAMA</strong> — PT PLN Indonesia Power UBP Keramasan</span>
            <span class="footer-version">Sistem Informasi Tamu &amp; Keamanan</span>
        </footer>
    </div>

    <script>
        (function () {
            const toggle = document.getElementById('menuToggle');
            const sidebar = document.getElementById('dashSidebar');
            const overlay = document.getElementById('sidebarOverlay');

            function closeSidebar() {
                sidebar?.classList.remove('open');
                overlay?.classList.remove('open');
            }

            toggle?.addEventListener('click', () => {
                sidebar?.classList.toggle('open');
                overlay?.classList.toggle('open');
            });

            overlay?.addEventListener('click', closeSidebar);

            // Live clock in topbar
            const clockEl = document.getElementById('liveClock');
            if (clockEl) {
                const updateClock = () => {
                    const now = new Date();
                    clockEl.textContent = now.toLocaleTimeString('id-ID', {
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit'
                    }) + ' WIB';
                };
                updateClock();
                setInterval(updateClock, 1000);
            }
        })();
    </script>
    @stack('scripts')
</body>
</html>
