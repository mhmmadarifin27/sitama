<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SITAMA — PT PLN Indonesia Power UBP Keramasan</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --pln-blue: #005b96;
            --pln-cyan: #00a8e8;
            --pln-dark: #0b1f3a;
            --pln-yellow: #ffd100;
            --surface: #ffffff;
            --bg-soft: #f4f7fb;
            --text-main: #0f172a;
            --text-muted: #64748b;
            --border-soft: #e2e8f0;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        html {
            scroll-behavior: smooth;
        }

        body {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            color: var(--text-main);
            background-color: var(--surface);
            line-height: 1.6;
            overflow-x: hidden;
        }

        /* Header */
        .header {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 1000;
            background: rgba(255, 255, 255, 0.92);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border-bottom: 1px solid rgba(226, 232, 240, 0.8);
            transition: box-shadow 0.3s ease;
        }

        .nav-container {
            max-width: 1280px;
            margin: 0 auto;
            padding: 0.75rem 1.5rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1.5rem;
        }

        .brand-logos {
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .logo-image {
            height: 40px;
            width: auto;
            object-fit: contain;
        }

        .cop-image {
            height: 36px;
            width: auto;
            object-fit: contain;
        }

        .nav-menu {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .nav-link {
            position: relative;
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            padding: 0.55rem 0.95rem;
            border-radius: 10px;
            color: var(--text-main);
            text-decoration: none;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            transition: background 0.2s ease, color 0.2s ease;
        }

        .nav-link:hover {
            background: var(--bg-soft);
            color: var(--pln-blue);
        }

        .dropdown {
            position: relative;
        }

        .dropdown-menu {
            position: absolute;
            top: calc(100% + 0.5rem);
            right: 0;
            min-width: 220px;
            background: var(--surface);
            border: 1px solid var(--border-soft);
            border-radius: 14px;
            box-shadow: 0 18px 40px rgba(15, 23, 42, 0.12);
            padding: 0.5rem;
            opacity: 0;
            visibility: hidden;
            transform: translateY(8px);
            transition: all 0.2s ease;
        }

        .dropdown.open .dropdown-menu {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }

        .dropdown-item {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 0.65rem 0.85rem;
            border-radius: 10px;
            color: var(--text-main);
            text-decoration: none;
            font-size: 0.875rem;
            font-weight: 500;
            transition: background 0.15s ease, color 0.15s ease;
        }

        .dropdown-item:hover {
            background: var(--bg-soft);
            color: var(--pln-blue);
        }

        .dropdown-item i {
            color: var(--pln-cyan);
            width: 16px;
            text-align: center;
        }

        .btn-login-nav {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.6rem 1.25rem;
            border-radius: 10px;
            background: linear-gradient(135deg, var(--pln-blue), var(--pln-cyan));
            color: #ffffff;
            text-decoration: none;
            font-size: 0.9rem;
            font-weight: 700;
            box-shadow: 0 6px 18px rgba(0, 91, 150, 0.25);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .btn-login-nav:hover {
            transform: translateY(-1px);
            box-shadow: 0 10px 24px rgba(0, 91, 150, 0.35);
        }

        /* Hero Slider */
        .hero {
            position: relative;
            margin-top: 65px;
            height: 540px;
            overflow: hidden;
            background: var(--pln-dark);
        }

        .slide {
            position: absolute;
            inset: 0;
            opacity: 0;
            transition: opacity 0.8s ease;
            display: flex;
            align-items: center;
        }

        .slide.active {
            opacity: 1;
            z-index: 2;
        }

        .slide-image {
            position: absolute;
            inset: 0;
            background-size: cover;
            background-position: center;
            transform: scale(1.03);
            transition: transform 6s ease;
        }

        .slide.active .slide-image {
            transform: scale(1);
        }

        .slide-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(95deg, rgba(11, 31, 58, 0.9) 0%, rgba(11, 31, 58, 0.65) 55%, rgba(11, 31, 58, 0.3) 100%);
        }

        .slide-content {
            position: relative;
            z-index: 3;
            max-width: 1280px;
            width: 100%;
            margin: 0 auto;
            padding: 0 1.5rem;
            color: #ffffff;
        }

        .slide-inner {
            max-width: 720px;
        }

        .danantara-logo img {
            height: 44px;
            width: auto;
            margin-bottom: 1.25rem;
            filter: brightness(1.05);
        }

        .slide-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.4rem 0.9rem;
            border-radius: 999px;
            background: rgba(0, 168, 232, 0.2);
            border: 1px solid rgba(0, 168, 232, 0.45);
            color: #7dd3fc;
            font-size: 0.8rem;
            font-weight: 700;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            margin-bottom: 1rem;
        }

        .slide-heading {
            font-size: clamp(1.75rem, 3.2vw, 2.75rem);
            font-weight: 800;
            line-height: 1.2;
            margin-bottom: 1.5rem;
            letter-spacing: -0.02em;
        }

        .hero-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 1rem;
        }

        .btn-hero-primary {
            display: inline-flex;
            align-items: center;
            gap: 0.6rem;
            padding: 0.85rem 1.75rem;
            border-radius: 12px;
            background: var(--pln-yellow);
            color: var(--pln-dark);
            text-decoration: none;
            font-weight: 800;
            font-size: 0.95rem;
            box-shadow: 0 10px 25px rgba(255, 209, 0, 0.3);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .btn-hero-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 14px 30px rgba(255, 209, 0, 0.4);
        }

        .btn-hero-secondary {
            display: inline-flex;
            align-items: center;
            gap: 0.6rem;
            padding: 0.85rem 1.5rem;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.12);
            border: 1px solid rgba(255, 255, 255, 0.28);
            color: #ffffff;
            text-decoration: none;
            font-weight: 600;
            font-size: 0.95rem;
            backdrop-filter: blur(8px);
            transition: background 0.2s ease;
        }

        .btn-hero-secondary:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        .slider-dots {
            position: absolute;
            bottom: 1.5rem;
            left: 50%;
            transform: translateX(-50%);
            z-index: 4;
            display: flex;
            gap: 0.5rem;
        }

        .dot {
            width: 10px;
            height: 10px;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.4);
            border: none;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .dot.active {
            width: 28px;
            background: var(--pln-yellow);
        }

        /* SITAMA Section */
        .sitama-section {
            padding: 5rem 1.5rem;
            background: var(--bg-soft);
        }

        .section-container {
            max-width: 1280px;
            margin: 0 auto;
        }

        .section-header {
            text-align: center;
            max-width: 700px;
            margin: 0 auto 3.5rem;
        }

        .section-kicker {
            display: inline-block;
            font-size: 0.8rem;
            font-weight: 800;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: var(--pln-blue);
            background: rgba(0, 91, 150, 0.08);
            padding: 0.35rem 0.85rem;
            border-radius: 999px;
            margin-bottom: 0.75rem;
        }

        .section-title {
            font-size: clamp(1.75rem, 3vw, 2.4rem);
            font-weight: 800;
            color: var(--pln-dark);
            margin-bottom: 0.75rem;
            letter-spacing: -0.02em;
        }

        .section-desc {
            color: var(--text-muted);
            font-size: 1rem;
        }

        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 1.5rem;
            margin-bottom: 3rem;
        }

        .feature-card {
            background: var(--surface);
            border: 1px solid var(--border-soft);
            border-radius: 18px;
            padding: 1.75rem;
            transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .feature-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 18px 36px rgba(15, 23, 42, 0.08);
        }

        .feature-icon {
            width: 52px;
            height: 52px;
            border-radius: 14px;
            background: linear-gradient(135deg, rgba(0, 91, 150, 0.12), rgba(0, 168, 232, 0.15));
            color: var(--pln-blue);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.35rem;
            margin-bottom: 1.25rem;
        }

        .feature-card h3 {
            font-size: 1.15rem;
            font-weight: 700;
            color: var(--pln-dark);
            margin-bottom: 0.4rem;
        }

        .feature-card p {
            font-size: 0.9rem;
            color: var(--text-muted);
        }

        .cta-box {
            background: linear-gradient(135deg, var(--pln-dark), var(--pln-blue));
            border-radius: 22px;
            padding: 2.5rem;
            color: #ffffff;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 1.5rem;
            box-shadow: 0 20px 45px rgba(11, 31, 58, 0.18);
        }

        .cta-box h3 {
            font-size: 1.5rem;
            font-weight: 800;
            margin-bottom: 0.35rem;
        }

        .cta-box p {
            color: rgba(255, 255, 255, 0.8);
            font-size: 0.95rem;
        }

        /* Footer */
        .footer {
            background: var(--pln-dark);
            color: rgba(255, 255, 255, 0.85);
            padding: 4rem 1.5rem 2.5rem;
        }

        .footer-container {
            max-width: 1280px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 2.5rem;
        }

        .footer-section h3 {
            color: #ffffff;
            font-size: 1.05rem;
            font-weight: 700;
            margin-bottom: 1.15rem;
        }

        .footer-section ul {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 0.6rem;
        }

        .footer-section ul a {
            color: rgba(255, 255, 255, 0.75);
            text-decoration: none;
            font-size: 0.9rem;
            transition: color 0.2s ease;
        }

        .footer-section ul a:hover {
            color: var(--pln-yellow);
        }

        .contact-info p {
            font-size: 0.9rem;
            color: rgba(255, 255, 255, 0.75);
            margin-bottom: 0.35rem;
        }

        .social-icons {
            display: flex;
            gap: 0.75rem;
            margin-top: 1rem;
        }

        .social-icons a {
            width: 38px;
            height: 38px;
            border-radius: 10px;
            background: rgba(255, 255, 255, 0.1);
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            text-decoration: none;
            transition: background 0.2s ease, transform 0.2s ease;
        }

        .social-icons a:hover {
            background: var(--pln-cyan);
            transform: translateY(-2px);
        }

        .gallery-item {
            width: 100%;
            height: 130px;
            border-radius: 12px;
            background-size: cover;
            background-position: center;
            border: 1px solid rgba(255, 255, 255, 0.15);
        }

        .footer-bottom {
            max-width: 1280px;
            margin: 2.5rem auto 0;
            padding-top: 1.5rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            text-align: center;
            font-size: 0.85rem;
            color: rgba(255, 255, 255, 0.55);
        }

        @media (max-width: 768px) {
            .cop-image {
                display: none;
            }

            .nav-link span {
                display: none;
            }

            .hero {
                height: 480px;
            }
        }
    </style>
</head>
<body>
    <header class="header">
        <div class="nav-container">
            <div class="brand-logos">
                <img src="{{ asset('img/pln.png') }}" alt="PLN Logo" class="logo-image">
                <img src="{{ asset('img/cop.png') }}" alt="Cop Logo" class="cop-image">
            </div>

            <nav class="nav-menu">
                <a href="#sitama" class="nav-link">
                    <i class="fas fa-play-circle"></i>
                    <span>Tutorial</span>
                </a>

                <div class="dropdown" id="informasiDropdownWrapper">
                    <button type="button" class="nav-link" id="informasiBtn" style="border:none;background:transparent;">
                        <i class="fas fa-info-circle"></i>
                        <span>Informasi</span>
                        <i class="fas fa-chevron-down" style="font-size:0.75rem;"></i>
                    </button>
                    <div class="dropdown-menu" id="informasiDropdown">
                        <a href="#sitama" class="dropdown-item">
                            <i class="fas fa-newspaper"></i>
                            <span>Berita Terbaru</span>
                        </a>
                        <a href="#sitama" class="dropdown-item">
                            <i class="fas fa-chart-bar"></i>
                            <span>Laporan Kinerja</span>
                        </a>
                        <a href="#sitama" class="dropdown-item">
                            <i class="fas fa-calendar-alt"></i>
                            <span>Agenda Kegiatan</span>
                        </a>
                        <a href="#sitama" class="dropdown-item">
                            <i class="fas fa-file-alt"></i>
                            <span>Dokumen</span>
                        </a>
                    </div>
                </div>

                <a href="#contact" class="nav-link">
                    <i class="fas fa-phone"></i>
                    <span>Contact</span>
                </a>

                <a href="{{ route('login.unified') }}" class="btn-login-nav">
                    <i class="fas fa-sign-in-alt"></i>
                    <span>Login</span>
                </a>
            </nav>
        </div>
    </header>

    <section class="hero">
        <div class="slide active">
            <div class="slide-image" style="background-image: url('{{ asset('img/banner1.png') }}');"></div>
            <div class="slide-overlay"></div>
            <div class="slide-content">
                <div class="slide-inner">
                    <div class="danantara-logo">
                        <img src="{{ asset('img/danantara.png') }}" alt="Danantara Indonesia Power">
                    </div>
                    <div class="slide-badge">PT PLN INDONESIA POWER UBP KERAMASAN</div>
                    <h1 class="slide-heading">Indonesia Power Is Dedicated To Provide Effective And Reliable Solution For The Fulfillment Of Electricity Power Supplies</h1>
                    <div class="hero-actions">
                        <a href="{{ route('login.unified') }}" class="btn-hero-primary">
                            <i class="fas fa-sign-in-alt"></i>
                            <span>Masuk ke SITAMA</span>
                        </a>
                        <a href="#sitama" class="btn-hero-secondary">
                            <span>Pelajari Sistem</span>
                            <i class="fas fa-arrow-down"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <div class="slide">
            <div class="slide-image" style="background-image: url('{{ asset('img/banner4.png') }}');"></div>
            <div class="slide-overlay"></div>
            <div class="slide-content">
                <div class="slide-inner">
                    <div class="danantara-logo">
                        <img src="{{ asset('img/danantara.png') }}" alt="Danantara Indonesia Power">
                    </div>
                    <div class="slide-badge">SUSTAINABLE ENERGY SOLUTIONS</div>
                    <h1 class="slide-heading">Leading Indonesia's Energy Transformation With Clean And Sustainable Power Generation Technologies</h1>
                    <div class="hero-actions">
                        <a href="{{ route('login.unified') }}" class="btn-hero-primary">
                            <i class="fas fa-sign-in-alt"></i>
                            <span>Masuk ke SITAMA</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <div class="slide">
            <div class="slide-image" style="background-image: url('{{ asset('img/banner3.png') }}');"></div>
            <div class="slide-overlay"></div>
            <div class="slide-content">
                <div class="slide-inner">
                    <div class="danantara-logo">
                        <img src="{{ asset('img/danantara.png') }}" alt="Danantara Indonesia Power">
                    </div>
                    <div class="slide-badge">INNOVATION &amp; TECHNOLOGY</div>
                    <h1 class="slide-heading">Advancing Power Generation Through Innovation And Technology Excellence For Indonesia's Future</h1>
                    <div class="hero-actions">
                        <a href="{{ route('login.unified') }}" class="btn-hero-primary">
                            <i class="fas fa-sign-in-alt"></i>
                            <span>Masuk ke SITAMA</span>
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <div class="slider-dots">
            <button type="button" class="dot active" data-slide="0" aria-label="Slide 1"></button>
            <button type="button" class="dot" data-slide="1" aria-label="Slide 2"></button>
            <button type="button" class="dot" data-slide="2" aria-label="Slide 3"></button>
        </div>
    </section>

    <section class="sitama-section" id="sitama">
        <div class="section-container">
            <div class="section-header">
                <span class="section-kicker">Sistem Informasi Tamu &amp; Keamanan</span>
                <h2 class="section-title">SITAMA — Terintegrasi &amp; Real-Time</h2>
                <p class="section-desc">
                    Platform pengelolaan tamu, verifikasi keselamatan K3, dan peminjaman APD di lingkungan PT PLN Indonesia Power UBP Keramasan.
                </p>
            </div>

            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-shield-alt"></i>
                    </div>
                    <h3>Satpam Depan</h3>
                    <p>Registrasi tamu masuk, pemantauan status kunjungan di pos depan, dan rekap data tamu harian.</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-hard-hat"></i>
                    </div>
                    <h3>Unit K3</h3>
                    <p>Verifikasi keselamatan kerja, konfirmasi permohonan kunjungan, dan pengelolaan stok APD.</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-building"></i>
                    </div>
                    <h3>Satpam Lobi</h3>
                    <p>Pemantauan tamu di area lobi serta konfirmasi akhir kedatangan tamu di gedung utama.</p>
                </div>

                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-user-cog"></i>
                    </div>
                    <h3>Administrator</h3>
                    <p>Manajemen akun petugas, pengelolaan inventaris APD, dan pengawasan sistem secara menyeluruh.</p>
                </div>
            </div>

            <div class="cta-box">
                <div>
                    <h3>Siap Mengakses Sistem?</h3>
                    <p>Masuk menggunakan akun petugas Anda — sistem akan mengarahkan ke dashboard sesuai unit kerja.</p>
                </div>
                <a href="{{ route('login.unified') }}" class="btn-hero-primary">
                    <i class="fas fa-sign-in-alt"></i>
                    <span>Login Sekarang</span>
                </a>
            </div>
        </div>
    </section>

    <footer class="footer" id="contact">
        <div class="footer-container">
            <div class="footer-section">
                <h3>Quick Link</h3>
                <ul>
                    <li><a href="#sitama">About Us</a></li>
                    <li><a href="#sitama">Privacy Policy</a></li>
                    <li><a href="#sitama">Terms &amp; Condition</a></li>
                </ul>
            </div>

            <div class="footer-section">
                <h3>Contact</h3>
                <div class="contact-info">
                    <p>PT PLN Indonesia Power UBP Keramasan</p>
                    <p>Jl. KI Merogan Lr Kawasan RT.4 RW.07</p>
                    <p>Kemuning Agung Kelurahan Palembang</p>
                    <p><strong>+ 62 711 5621 107</strong></p>
                </div>
                <div class="social-icons">
                    <a href="https://www.facebook.com/explore.skrm/" target="_blank" rel="noopener" title="Facebook">
                        <i class="fab fa-facebook-f"></i>
                    </a>
                    <a href="https://www.youtube.com/@plnipubpkeramasan" target="_blank" rel="noopener" title="YouTube">
                        <i class="fab fa-youtube"></i>
                    </a>
                    <a href="https://www.instagram.com/plnipubpkeramasan?igsh=Z2gxbDYyZDZ4dTF3" target="_blank" rel="noopener" title="Instagram">
                        <i class="fab fa-instagram"></i>
                    </a>
                </div>
            </div>

            <div class="footer-section">
                <h3>Galeri</h3>
                <div class="gallery-item" style="background-image: url('{{ asset('img/banner6.png') }}');"></div>
            </div>

            <div class="footer-section">
                <h3>PLN IP UBP Keramasan</h3>
                <p style="font-size:0.9rem;color:rgba(255,255,255,0.75);">
                    Anak Perusahaan PLN yang bergerak dibidang pembangkit listrik.
                </p>
            </div>
        </div>

        <div class="footer-bottom">
            &copy; {{ date('Y') }} PT PLN Indonesia Power UBP Keramasan — SITAMA. All rights reserved.
        </div>
    </footer>

    <script>
        // Hero Slider
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.dot');
        let currentSlide = 0;

        function showSlide(index) {
            slides.forEach((s, i) => s.classList.toggle('active', i === index));
            dots.forEach((d, i) => d.classList.toggle('active', i === index));
            currentSlide = index;
        }

        dots.forEach((dot) => {
            dot.addEventListener('click', () => {
                showSlide(Number(dot.dataset.slide));
            });
        });

        setInterval(() => {
            showSlide((currentSlide + 1) % slides.length);
        }, 5500);

        // Informasi Dropdown
        const dropdownWrapper = document.getElementById('informasiDropdownWrapper');
        const informasiBtn = document.getElementById('informasiBtn');

        informasiBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownWrapper.classList.toggle('open');
        });

        document.addEventListener('click', () => {
            dropdownWrapper.classList.remove('open');
        });
    </script>
</body>
</html>
