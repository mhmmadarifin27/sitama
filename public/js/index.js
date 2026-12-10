// Page initialization
document.addEventListener('DOMContentLoaded', function() {
    // Ensure body is visible
    document.body.style.opacity = '1';
    
    // Add error handling for missing elements
    try {
        // Set initial state for animated elements
        const animateElements = document.querySelectorAll('.login-section, .footer-section');
        animateElements.forEach(el => {
            if (el) {
                el.style.transition = 'all 0.8s ease';
            }
        });
    } catch (error) {
        console.warn('Animation initialization error:', error);
    }
});

// Page load animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Ensure all elements are visible
    document.body.style.opacity = '1';
});

// COMPLETELY REWRITTEN DROPDOWN FUNCTIONALITY
const informasiBtn = document.getElementById('informasiBtn');
const informasiDropdown = document.getElementById('informasiDropdown');

if (informasiBtn && informasiDropdown) {
    let dropdownTimer;
    let isHovering = false;

    // Force reset function
    function resetDropdownState() {
        // Remove any conflicting styles
        informasiBtn.style.transform = '';
        informasiBtn.style.background = '';
        informasiBtn.style.boxShadow = '';
        
        // Remove classes that might interfere
        informasiBtn.classList.remove('clicked', 'force-hover');
        informasiDropdown.classList.remove('force-show');
    }

    // Show dropdown function
    function showDropdown() {
        clearTimeout(dropdownTimer);
        isHovering = true;
        
        // Force styles
        informasiBtn.classList.add('force-hover');
        informasiDropdown.classList.add('force-show');
        
        // Also apply inline styles as backup
        informasiDropdown.style.opacity = '1';
        informasiDropdown.style.visibility = 'visible';
        informasiDropdown.style.transform = 'translateY(0)';
        informasiDropdown.style.pointerEvents = 'auto';
    }

    // Hide dropdown function
    function hideDropdown() {
        isHovering = false;
        
        dropdownTimer = setTimeout(() => {
            if (!isHovering) {
                informasiBtn.classList.remove('force-hover');
                informasiDropdown.classList.remove('force-show');
                
                informasiDropdown.style.opacity = '0';
                informasiDropdown.style.visibility = 'hidden';
                informasiDropdown.style.transform = 'translateY(-10px)';
                informasiDropdown.style.pointerEvents = 'none';
            }
        }, 100);
    }

    // Mouse events for informasi button
    informasiBtn.addEventListener('mouseenter', function() {
        console.log('Mouse entered informasi button'); // Debug
        resetDropdownState();
        showDropdown();
    });

    informasiBtn.addEventListener('mouseleave', function() {
        console.log('Mouse left informasi button'); // Debug
        hideDropdown();
    });

    // Mouse events for dropdown
    informasiDropdown.addEventListener('mouseenter', function() {
        console.log('Mouse entered dropdown'); // Debug
        clearTimeout(dropdownTimer);
        isHovering = true;
        showDropdown();
    });

    informasiDropdown.addEventListener('mouseleave', function() {
        console.log('Mouse left dropdown'); // Debug
        hideDropdown();
    });

    // Click outside to close
    document.addEventListener('click', function(event) {
        if (!informasiBtn.contains(event.target) && !informasiDropdown.contains(event.target)) {
            isHovering = false;
            clearTimeout(dropdownTimer);
            hideDropdown();
        }
    });

    // Handle dropdown item clicks
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            
            // Hide dropdown
            isHovering = false;
            clearTimeout(dropdownTimer);
            hideDropdown();
            
            switch(href) {
                case '#info1':
                    handleBeritaTerbaru();
                    break;
                case '#info2':
                    handleLaporanKinerja();
                    break;
                case '#info3':
                    handleAgendaKegiatan();
                    break;
                case '#info4':
                    handleDokumen();
                    break;
            }
        });
    });

    // Reset dropdown state every 5 seconds (failsafe)
    setInterval(() => {
        if (!isHovering) {
            resetDropdownState();
        }
    }, 5000);
}

// Slider functionality
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

// Auto-advance slides
let sliderInterval = setInterval(nextSlide, 4000);

// Pause slider on hover
const heroSlider = document.querySelector('.hero-slider');
if (heroSlider) {
    heroSlider.addEventListener('mouseenter', function() {
        clearInterval(sliderInterval);
    });

    heroSlider.addEventListener('mouseleave', function() {
        sliderInterval = setInterval(nextSlide, 4000);
    });
}

// Manual slide navigation function
function goToSlide(slideIndex) {
    slides[currentSlide].classList.remove('active');
    currentSlide = slideIndex;
    slides[currentSlide].classList.add('active');
}

// Login card interactions with enhanced animations
const loginCards = document.querySelectorAll('.login-card');
loginCards.forEach(card => {
    // Click handler with ripple effect
    card.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            position: absolute;
            background: rgba(2, 132, 199, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
            z-index: 1;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);

        // Add click animation
        this.style.transform = 'scale(0.95) translateY(-10px)';
        setTimeout(() => {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        }, 150);
    });

    // Add hover sound effect
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Navigation button interactions - COMPLETELY ISOLATED FROM DROPDOWN
const navButtons = document.querySelectorAll('.nav-button');
navButtons.forEach(button => {
    // Only add click and hover handlers for non-dropdown buttons
    if (!button.classList.contains('informasi-btn')) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add clicked class temporarily for animation
            this.classList.add('clicked');
            
            // Remove clicked class after animation
            setTimeout(() => {
                this.classList.remove('clicked');
            }, 300);
            
            if (this.classList.contains('admin-btn')) {
                handleAdminLogin();
            } else if (this.classList.contains('tutorial-btn')) {
                handleTutorial();
            } else if (this.classList.contains('contact-btn')) {
                handleContact();
            }
        });

        // Hover effects for non-dropdown buttons only
        button.addEventListener('mouseenter', function() {
            if (!this.classList.contains('informasi-btn')) {
                this.style.transform = 'translateY(-2px) scale(1.05)';
                this.style.background = 'rgba(255, 255, 255, 0.25)';
                this.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
            }
        });

        button.addEventListener('mouseleave', function() {
            if (!this.classList.contains('informasi-btn')) {
                this.style.transform = '';
                this.style.background = '';
                this.style.boxShadow = '';
            }
        });
    }
});

// Handle admin login function
function handleAdminLogin() {
    // Add loading animation
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '0';
    
    setTimeout(() => {
        window.location.href = 'loginadmin.php';
    }, 500);
}

// Handle tutorial function
function handleTutorial() {
    // ========== KONFIGURASI LINK TUTORIAL ==========
    // Ganti URL di bawah ini dengan link YouTube atau link lain yang diinginkan
    const tutorialLink = "https://youtu.be/7MD7ax_evrU?si=JVdwapZvyUU8Qw2f"; // Ganti dengan link tutorial Anda
    
    // Pilihan: buka di tab baru (true) atau tab yang sama (false)
    const openInNewTab = true;
    
    if (tutorialLink && tutorialLink !== "#") {
        // TAMPILKAN NOTIFIKASI DULU
        showNotification('Membuka tutorial...', 'info');
        
        // DELAY SEBENTAR BARU BUKA LINK
        setTimeout(() => {
            if (openInNewTab) {
                window.open(tutorialLink, '_blank');
            } else {
                window.location.href = tutorialLink;
            }
        }, 800); // Delay 800ms supaya notifikasi terlihat dulu
        
    } else {
        showNotification('Link tutorial belum dikonfigurasi', 'info');
    }
}

// Handle contact function
function handleContact() {
    showNotification('Menuju ke kontak...', 'info');
    
    const footer = document.querySelector('.footer');
    if (footer) {
        footer.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Handle informasi dropdown functions
function handleBeritaTerbaru() {
    // ========== KONFIGURASI LINK BERITA TERBARU ==========
    const beritaLink = "https://plnindonesiapower.co.id/id/komunikasi-berkelanjutan/berita/Default.aspx"; // Masukkan link berita terbaru di sini
    const openInNewTab = true;
    
    if (beritaLink && beritaLink !== "#") {
        showNotification('Membuka berita terbaru...', 'info');
        
        setTimeout(() => {
            if (openInNewTab) {
                window.open(beritaLink, '_blank');
            } else {
                window.location.href = beritaLink;
            }
        }, 800);
    } else {
        showNotification('Link berita terbaru belum dikonfigurasi', 'info');
    }
}

function handleLaporanKinerja() {
    // ========== KONFIGURASI LINK LAPORAN KINERJA ==========
    const laporanLink = "https://plnindonesiapower.co.id/id/profil/Pages/Performa-Perusahaan.aspx"; // Masukkan link laporan kinerja di sini
    const openInNewTab = true;
    
    if (laporanLink && laporanLink !== "") {
        showNotification('Membuka laporan kinerja...', 'info');
        
        setTimeout(() => {
            if (openInNewTab) {
                window.open(laporanLink, '_blank');
            } else {
                window.location.href = laporanLink;
            }
        }, 800);
    } else {
        showNotification('Link laporan kinerja belum dikonfigurasi', 'info');
    }
}

function handleAgendaKegiatan() {
    // ========== KONFIGURASI LINK AGENDA KEGIATAN ==========
    const agendaLink = "https://plnindonesiapower.co.id/id/Default.aspx"; // Masukkan link agenda kegiatan di sini
    const openInNewTab = true;
    
    if (agendaLink && agendaLink !== "") {
        showNotification('Membuka agenda kegiatan...', 'info');
        
        setTimeout(() => {
            if (openInNewTab) {
                window.open(agendaLink, '_blank');
            } else {
                window.location.href = agendaLink;
            }
        }, 800);
    } else {
        showNotification('Link agenda kegiatan belum dikonfigurasi', 'info');
    }
}

function handleDokumen() {
    // ========== KONFIGURASI LINK DOKUMEN ==========
    const dokumenLink = "https://plnindonesiapower.co.id/id/komunikasi-berkelanjutan/DokumentasiVideo.aspx"; // Masukkan link dokumen di sini
    const openInNewTab = true;
    
    if (dokumenLink && dokumenLink !== "") {
        showNotification('Membuka dokumen...', 'info');
        
        setTimeout(() => {
            if (openInNewTab) {
                window.open(dokumenLink, '_blank');
            } else {
                window.location.href = dokumenLink;
            }
        }, 800);
    } else {
        showNotification('Link dokumen belum dikonfigurasi', 'info');
    }
}

// Enhanced notification system
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'info' ? 'fa-info-circle' : 'fa-check-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    document.body.appendChild(notification);

    // Show notification with animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Auto remove
    setTimeout(() => {
        if (notification.parentElement) {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    // ESC key to close dropdowns
    if (e.key === 'Escape') {
        if (informasiDropdown) {
            isHovering = false;
            clearTimeout(dropdownTimer);
            hideDropdown();
        }
        
        // Also close notifications
        const notification = document.querySelector('.notification');
        if (notification) {
            notification.remove();
        }
    }
});

// Add scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animation
const animateElements = document.querySelectorAll('.login-section, .footer-section');
animateElements.forEach(el => {
    observer.observe(el);
});

// Mobile menu toggle (for responsive design)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Add click outside listener for mobile menu
document.addEventListener('click', function(event) {
    const navMenu = document.querySelector('.nav-menu');
    const header = document.querySelector('.header');
    
    if (navMenu && navMenu.classList.contains('active') && !header.contains(event.target)) {
        navMenu.classList.remove('active');
    }
});

// Handle window resize
window.addEventListener('resize', function() {
    // Adjust layout for different screen sizes
    const navMenu = document.querySelector('.nav-menu');
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
    }
});

// Add floating animation to background shapes
const bgShapes = document.querySelectorAll('.bg-shape');
bgShapes.forEach((shape, index) => {
    const animationDelay = index * 0.5;
    const animationDuration = 3 + (index * 0.5);
    
    shape.style.animation = `float ${animationDuration}s ease-in-out infinite`;
    shape.style.animationDelay = `${animationDelay}s`;
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimized scroll handler for header effects
const handleScroll = debounce(() => {
    const scrollTop = window.pageYOffset;
    const header = document.querySelector('.header');
    
    if (scrollTop > 50) {
        header.style.background = 'linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(2,132,199,0.95) 100%)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(90deg, #ffffff 0%, #0284c7 100%)';
        header.style.backdropFilter = 'none';
    }
}, 10);

window.addEventListener('scroll', handleScroll);

// Add CSS for animations and notifications dynamically
const dynamicStyles = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    }
    
    .notification.show {
        opacity: 1;
        transform: translateX(0);
    }
    
    .notification-content {
        background: white;
        padding: 15px 20px;
        border-radius: 12px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 300px;
        border-left: 4px solid #0284c7;
        backdrop-filter: blur(10px);
    }
    
    .notification-content i:first-child {
        color: #0284c7;
        font-size: 18px;
    }
    
    .notification-content span {
        flex-grow: 1;
        color: #374151;
        font-weight: 500;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: #9ca3af;
        cursor: pointer;
        padding: 5px;
        border-radius: 4px;
        transition: all 0.2s ease;
    }
    
    .notification-close:hover {
        background: #f3f4f6;
        color: #374151;
        transform: scale(1.1);
    }
    
    .nav-menu.active {
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        padding: 20px;
        border-radius: 0 0 15px 15px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }
    
    @media (max-width: 768px) {
        .nav-menu.active .nav-button {
            color: #374151;
            background: rgba(2, 132, 199, 0.1);
            border-color: rgba(2, 132, 199, 0.2);
        }
        
        .nav-menu.active .nav-button:hover {
            background: rgba(2, 132, 199, 0.2);
            color: #0284c7;
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);

// Intersection Observer for scroll animations
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, { threshold: 0.3 });

// Observe hero section
const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroObserver.observe(heroSection);
}

// Add parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const rate = scrolled * -0.5;
    
    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Initialize lazy loading for images
const images = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));

// Add loading states to login cards
const loginLinks = document.querySelectorAll('.login-link');
loginLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const card = this.querySelector('.login-card');
        const icon = card.querySelector('.login-icon i');
        const originalClass = icon.className;
        
        // Add loading state
        card.style.opacity = '0.7';
        icon.className = 'fas fa-spinner fa-spin';
        
        // Simulate loading
        setTimeout(() => {
            // Add page transition
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '0';
            
            setTimeout(() => {
                window.location.href = this.getAttribute('href');
            }, 500);
        }, 1000);
    });
});

// Console welcome message
console.log('%cðŸ­ PLN Indonesia Power Dashboard', 'color: #0284c7; font-size: 16px; font-weight: bold;');
console.log('%cSistem Tamu (SITAMA) - Ready!', 'color: #059669; font-size: 14px;');
console.log('%cAnimations loaded successfully!', 'color: #fbbf24; font-size: 12px;');
console.log('%cDropdown functionality fixed!', 'color: #10b981; font-size: 12px;');

// ========== PANDUAN KONFIGURASI LINK ==========
console.log('%cðŸ“‹ PANDUAN KONFIGURASI LINK:', 'color: #f59e0b; font-size: 14px; font-weight: bold;');
console.log('%c1. Tutorial Button: Edit handleTutorial() function', 'color: #6366f1; font-size: 12px;');
console.log('%c2. Berita Terbaru: Edit handleBeritaTerbaru() function', 'color: #6366f1; font-size: 12px;');
console.log('%c3. Laporan Kinerja: Edit handleLaporanKinerja() function', 'color: #6366f1; font-size: 12px;');
console.log('%c4. Agenda Kegiatan: Edit handleAgendaKegiatan() function', 'color: #6366f1; font-size: 12px;');
console.log('%c5. Dokumen: Edit handleDokumen() function', 'color: #6366f1; font-size: 12px;');
console.log('%cContoh: const tutorialLink = "https://youtube.com/your-channel";', 'color: #10b981; font-size: 11px; font-style: italic;');