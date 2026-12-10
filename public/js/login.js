// Loading Screen Animation
document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        document.body.classList.add('loaded');
        
        // Start entrance animations
        startEntranceAnimations();
        
        // Check login status from PHP
        checkLoginStatus();
        
    }, 1000);
});

// Check login status and show appropriate message
function checkLoginStatus() {
    if (typeof loginStatus !== 'undefined') {
        // Hanya handle error, success sudah di-handle oleh PHP redirect
        if (loginStatus.error) {
            showErrorMessage('Username atau password salah!');
            // Shake the form
            shakeForm();
        }
    }
}

// Show animated error message
function showErrorMessage(message) {
    const alertContainer = document.getElementById('alertContainer');
    const alert = document.createElement('div');
    alert.className = 'alert error shake';
    
    alert.innerHTML = `
        <i class="fas fa-exclamation-triangle alert-icon"></i>
        <span>${message}</span>
    `;
    
    alertContainer.innerHTML = '';
    alertContainer.appendChild(alert);
    
    // Add sound effect (optional)
    playNotificationSound('error');
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        removeAlert(alert);
    }, 5000);
}

// Remove alert with animation
function removeAlert(alert) {
    alert.style.animation = 'alertSlideOut 0.3s ease forwards';
    setTimeout(() => {
        if (alert.parentNode) {
            alert.parentNode.removeChild(alert);
        }
    }, 300);
}

// Shake form animation for errors
function shakeForm() {
    const loginContainer = document.querySelector('.login-form-container');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    // Shake the entire form
    loginContainer.style.animation = 'formShake 0.6s ease-in-out';
    
    // Mark inputs as invalid
    usernameInput.parentElement.classList.add('invalid');
    passwordInput.parentElement.classList.add('invalid');
    
    // Clear animation after it completes
    setTimeout(() => {
        loginContainer.style.animation = '';
    }, 600);
    
    // Remove invalid state when user starts typing
    usernameInput.addEventListener('input', clearErrorState, { once: true });
    passwordInput.addEventListener('input', clearErrorState, { once: true });
}

// Clear error state
function clearErrorState() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const alertContainer = document.getElementById('alertContainer');
    
    usernameInput.parentElement.classList.remove('invalid');
    passwordInput.parentElement.classList.remove('invalid');
    
    // Clear any existing alerts
    alertContainer.innerHTML = '';
}

// Play notification sound (optional - can be disabled)
function playNotificationSound(type) {
    try {
        // You can add actual sound files here
        // For now, just using Web Audio API to create simple beeps
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = type === 'success' ? 800 : 400;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
        // Sound not supported or failed, continue silently
    }
}

// Start entrance animations for elements
function startEntranceAnimations() {
    const animatedElements = [
        { selector: '.header', delay: 200 },
        { selector: '.login-container', delay: 400 },
        { selector: '.form-group', delay: 600 },
        { selector: '.login-btn', delay: 800 },
        { selector: '.forgot-password', delay: 1000 }
    ];

    animatedElements.forEach(element => {
        setTimeout(() => {
            const el = document.querySelector(element.selector);
            if (el && !el.classList.contains('animated')) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
                el.classList.add('animated');
            }
        }, element.delay);
    });
}

// Password Toggle Functionality
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('passwordToggleIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
    
    // Add animation to toggle icon
    toggleIcon.style.transform = 'scale(0.8)';
    setTimeout(() => {
        toggleIcon.style.transform = 'scale(1)';
    }, 150);
}

// Form Enhancement and Validation
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginBtn = document.querySelector('.login-btn');

// Add input focus animations
function addInputAnimations() {
    const inputs = document.querySelectorAll('input[type="text"], input[type="password"]');
    
    inputs.forEach(input => {
        // Focus animation
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
            this.style.transform = 'translateY(-2px)';
        });
        
        // Blur animation
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
            this.style.transform = 'translateY(0)';
        });
        
        // Input animation
        input.addEventListener('input', function() {
            this.style.borderColor = '#0891b2';
            setTimeout(() => {
                this.style.borderColor = '#e5e7eb';
            }, 300);
        });
    });
}

// Form submission with enhanced loading animation
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        // Clear any existing error states
        clearErrorState();
        
        // Manual validation - hanya cek kosong
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        
        if (username === '' || password === '') {
            e.preventDefault();
            
            if (username === '') {
                usernameInput.parentElement.classList.add('invalid');
                usernameInput.focus();
            }
            if (password === '') {
                passwordInput.parentElement.classList.add('invalid');
                if (username !== '') passwordInput.focus();
            }
            
            showErrorMessage('Username dan password harus diisi!');
            shakeForm();
            return false;
        }
        
        // Add loading state to button with enhanced animation
        loginBtn.classList.add('loading');
        loginBtn.disabled = true;
        
        // Add loading overlay to form
        addLoadingOverlay();
        
        // Form akan submit ke PHP, jika berhasil akan redirect dari server
        return true;
    });
}

// Add loading overlay
function addLoadingOverlay() {
    const formContainer = document.querySelector('.login-form-container');
    const overlay = document.createElement('div');
    overlay.className = 'form-loading-overlay';
    overlay.innerHTML = `
        <div class="loading-spinner-small">
            <i class="fas fa-spinner fa-spin"></i>
        </div>
        <p>Memverifikasi login...</p>
    `;
    
    formContainer.style.position = 'relative';
    formContainer.appendChild(overlay);
}

// Forgot Password Function
function forgotPassword() {
    // Create modal for forgot password
    const modal = createModal();
    document.body.appendChild(modal);
    
    // Animate modal appearance
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
}

// Create forgot password modal
function createModal() {
    const modal = document.createElement('div');
    modal.className = 'forgot-password-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeModal(this.parentElement)"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fas fa-key"></i> Forgot Password</h3>
                <button class="modal-close" onclick="closeModal(this.closest('.forgot-password-modal'))">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <p>Silakan hubungi administrator untuk reset password:</p>
                <div class="contact-info">
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <span>+62 711 5621 107</span>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-envelope"></i>
                        <span>admin@plnip-keramasan.co.id</span>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" onclick="closeModal(this.closest('.forgot-password-modal'))">
                    Tutup
                </button>
            </div>
        </div>
    `;
    
    return modal;
}

// Close modal function
function closeModal(modal) {
    modal.classList.remove('show');
    setTimeout(() => {
        modal.remove();
    }, 300);
}

// Add modal styles dynamically
function addModalStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .forgot-password-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        
        .forgot-password-modal.show {
            opacity: 1;
            visibility: visible;
        }
        
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(5px);
        }
        
        .modal-content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0.9);
            background: white;
            border-radius: 15px;
            min-width: 400px;
            max-width: 90vw;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            transition: transform 0.3s ease;
        }
        
        .forgot-password-modal.show .modal-content {
            transform: translate(-50%, -50%) scale(1);
        }
        
        .modal-header {
            padding: 20px 25px;
            border-bottom: 1px solid #e5e7eb;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .modal-header h3 {
            margin: 0;
            color: #1f2937;
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 18px;
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 20px;
            color: #6b7280;
            cursor: pointer;
            padding: 5px;
            border-radius: 50%;
            transition: all 0.3s ease;
        }
        
        .modal-close:hover {
            background: #f3f4f6;
            color: #374151;
        }
        
        .modal-body {
            padding: 25px;
        }
        
        .modal-body p {
            margin-bottom: 20px;
            color: #6b7280;
            line-height: 1.6;
        }
        
        .contact-info {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        
        .contact-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 15px;
            background: #f8fafc;
            border-radius: 8px;
            border-left: 4px solid #0891b2;
        }
        
        .contact-item i {
            color: #0891b2;
            width: 20px;
        }
        
        .modal-footer {
            padding: 20px 25px;
            border-top: 1px solid #e5e7eb;
            text-align: right;
        }
        
        .btn-secondary {
            background: #6b7280;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 8px;
            cursor: pointer;
            transition: background 0.3s ease;
        }
        
        .btn-secondary:hover {
            background: #4b5563;
        }
        
        .form-loading-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.95);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            border-radius: 15px;
            backdrop-filter: blur(5px);
        }
        
        .loading-spinner-small {
            font-size: 24px;
            color: #0891b2;
            margin-bottom: 15px;
            animation: pulse 1.5s ease-in-out infinite;
        }
        
        .form-loading-overlay p {
            color: #6b7280;
            font-size: 14px;
            margin: 0;
        }
        
        @keyframes formShake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
            20%, 40%, 60%, 80% { transform: translateX(10px); }
        }
        
        @keyframes alertSlideOut {
            from {
                transform: translateY(0) scale(1);
                opacity: 1;
            }
            to {
                transform: translateY(-20px) scale(0.9);
                opacity: 0;
            }
        }
        
        @media (max-width: 480px) {
            .modal-content {
                min-width: 320px;
            }
        }
    `;
    document.head.appendChild(style);
}

// Ripple effect for buttons
function addRippleEffect() {
    const buttons = document.querySelectorAll('.login-btn, .back-btn');
    
    buttons.forEach(button => {
        button.addEventListener('mousedown', function(e) {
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
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Intersection Observer for scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    // Observe elements for scroll animation
    const animateElements = document.querySelectorAll('.login-container, .form-group');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Keyboard navigation enhancement
function addKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Enter key to submit form
        if (e.key === 'Enter' && (e.target === usernameInput || e.target === passwordInput)) {
            e.preventDefault();
            loginForm.submit();
        }
            
        // Escape key to close modal
        if (e.key === 'Escape') {
            const modal = document.querySelector('.forgot-password-modal');
            if (modal) {
                closeModal(modal);
            }
        }
    });
}

// Form validation with visual feedback
function addFormValidation() {
    const inputs = [usernameInput, passwordInput];
    
    inputs.forEach(input => {
        if (input) {
            input.addEventListener('blur', function() {
                validateInput(this);
            });
            
            input.addEventListener('input', function() {
                clearValidation(this);
            });
        }
    });
}

function validateInput(input) {
    const formGroup = input.parentElement;
    const value = input.value.trim();
    
    // Hanya validasi apakah field kosong atau tidak
    if (value === '') {
        formGroup.classList.remove('valid');
        formGroup.classList.add('invalid');
    } else {
        formGroup.classList.remove('invalid');
        formGroup.classList.add('valid');
    }
}

function clearValidation(input) {
    const formGroup = input.parentElement;
    formGroup.classList.remove('valid', 'invalid');
}

// Initialize all functionality
function initializeLoginPage() {
    // Remove minimal validation from password input
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.removeAttribute('minlength');
        passwordInput.removeAttribute('pattern');
        
        // Override browser validation for password
        passwordInput.addEventListener('invalid', function(e) {
            e.preventDefault();
            // Only check if empty
            if (this.value.trim() === '') {
                this.setCustomValidity('Password harus diisi');
            } else {
                this.setCustomValidity('');
            }
        });
        
        passwordInput.addEventListener('input', function() {
            this.setCustomValidity('');
        });
    }
    
    addInputAnimations();
    addRippleEffect();
    addModalStyles();
    initScrollAnimations();
    addKeyboardNavigation();
    addFormValidation();
    
    // Add floating animation to particles
    createFloatingParticles();
    
    console.log('🔐 Login page initialized - redirect handled by PHP');
}

// Create additional floating particles
function createFloatingParticles() {
    const particleContainer = document.querySelector('.floating-particles');
    if (!particleContainer) return;
    
    // Add more particles dynamically
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (8 + Math.random() * 4) + 's';
        particleContainer.appendChild(particle);
    }
}

// Performance optimization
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

// Window resize handler
const handleResize = debounce(() => {
    // Adjust animations for mobile
    if (window.innerWidth <= 768) {
        document.body.classList.add('mobile');
    } else {
        document.body.classList.remove('mobile');
    }
}, 250);

window.addEventListener('resize', handleResize);

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeLoginPage();
    handleResize(); // Initial call
});

// Page visibility change handler
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Pause animations when tab is not visible
        document.body.classList.add('paused');
    } else {
        // Resume animations when tab becomes visible
        document.body.classList.remove('paused');
    }
});

// Add focus trap for accessibility
function addFocusTrap() {
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const modal = document.querySelector('.forgot-password-modal');
    
    if (modal) {
        const firstFocusableElement = modal.querySelectorAll(focusableElements)[0];
        const focusableContent = modal.querySelectorAll(focusableElements);
        const lastFocusableElement = focusableContent[focusableContent.length - 1];

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusableElement) {
                        lastFocusableElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusableElement) {
                        firstFocusableElement.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    }
}