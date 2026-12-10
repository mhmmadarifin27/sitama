document.addEventListener('DOMContentLoaded', function() {
    document.body.style.opacity = '1';
    
    const today = new Date().toISOString().split('T')[0];
    const tanggalKunjungan = document.getElementById('tanggal_kunjungan');
    if (tanggalKunjungan) {
        tanggalKunjungan.value = today;
        tanggalKunjungan.min = today;
    }
    
    const now = new Date();
    const currentTime = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    const waktuMasuk = document.getElementById('waktu_masuk');
    if (waktuMasuk) {
        waktuMasuk.value = currentTime;
    }
    
    const tanggalLahir = document.getElementById('tanggal_lahir');
    if (tanggalLahir) {
        tanggalLahir.max = today;
    }
});

window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    document.body.style.opacity = '1';
});

function initializeDropdownFunctionality() {
    const informasiBtn = document.getElementById('informasiBtn');
    const informasiDropdown = document.getElementById('informasiDropdown');

    if (informasiBtn && informasiDropdown) {
        let dropdownTimer;
        let isHovering = false;

        function resetDropdownState() {
            informasiBtn.style.transform = '';
            informasiBtn.style.background = '';
            informasiBtn.style.boxShadow = '';
            informasiBtn.classList.remove('clicked', 'force-hover');
            informasiDropdown.classList.remove('force-show');
        }

        function showDropdown() {
            clearTimeout(dropdownTimer);
            isHovering = true;
            informasiBtn.classList.add('force-hover');
            informasiDropdown.classList.add('force-show');
            informasiDropdown.style.opacity = '1';
            informasiDropdown.style.visibility = 'visible';
            informasiDropdown.style.transform = 'translateY(0)';
            informasiDropdown.style.pointerEvents = 'auto';
        }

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

        informasiBtn.addEventListener('mouseenter', function() {
            resetDropdownState();
            showDropdown();
        });

        informasiBtn.addEventListener('mouseleave', function() {
            hideDropdown();
        });

        informasiDropdown.addEventListener('mouseenter', function() {
            clearTimeout(dropdownTimer);
            isHovering = true;
            showDropdown();
        });

        informasiDropdown.addEventListener('mouseleave', function() {
            hideDropdown();
        });

        document.addEventListener('click', function(event) {
            if (!informasiBtn.contains(event.target) && !informasiDropdown.contains(event.target)) {
                isHovering = false;
                clearTimeout(dropdownTimer);
                hideDropdown();
            }
        });

        const dropdownItems = document.querySelectorAll('.dropdown-item');
        dropdownItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                const href = this.getAttribute('href');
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
                }
            });
        });

        setInterval(() => {
            if (!isHovering) {
                resetDropdownState();
            }
        }, 5000);
    }
}

function initializeNavButtonInteractions() {
    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach(button => {
        if (!button.classList.contains('informasi-btn')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                this.classList.add('clicked');
                
                setTimeout(() => {
                    this.classList.remove('clicked');
                }, 300);
                
                if (this.classList.contains('tutorial-btn')) {
                    handleTutorial();
                } else if (this.classList.contains('contact-btn')) {
                    showNotification('Hubungi kami di: +62 711 5621 107', 'info');
                }
            });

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
}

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

document.addEventListener('DOMContentLoaded', function() {
    initializeDropdownFunctionality();
    initializeNavButtonInteractions();

    const dashboardBtn = document.getElementById('dashboardBtn');
    if (dashboardBtn) {
        dashboardBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleDashboardNavigation(this);
        });
    }

    const cekStatusTamuBtn = document.getElementById('cekStatusTamuBtn');
    if (cekStatusTamuBtn) {
        cekStatusTamuBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleCekStatusTamu(this);
        });
    }

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogout(this);
        });
    }
});

const inputTamuForm = document.getElementById('inputTamuForm');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');

function validateForm() {
    const requiredFields = document.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = '#ef4444';
            isValid = false;
        } else {
            field.style.borderColor = '#10b981';
        }
    });

    const nik = document.getElementById('nik');
    if (nik && nik.value) {
        if (!/^\d{16}$/.test(nik.value)) {
            nik.style.borderColor = '#ef4444';
            showNotification('NIK harus berupa 16 digit angka', 'error');
            isValid = false;
        }
    }

    const phone = document.getElementById('no_telepon');
    if (phone && phone.value) {
        if (!/^[0-9+\-\s()]+$/.test(phone.value)) {
            phone.style.borderColor = '#ef4444';
            showNotification('Format nomor telepon tidak valid', 'error');
            isValid = false;
        }
    }

    const nomorLanyard = document.getElementById('nomor_lanyard');
    if (nomorLanyard && nomorLanyard.value) {
        if (!/^\d+$/.test(nomorLanyard.value.trim())) {
            nomorLanyard.style.borderColor = '#ef4444';
            showNotification('Nomor lanyard harus berupa angka', 'error');
            isValid = false;
        }
    }

    return isValid;
}

if (inputTamuForm) {
    inputTamuForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!validateForm()) {
            showNotification('Mohon lengkapi semua field yang wajib diisi', 'error');
            return;
        }

        if (submitBtn) {
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menyimpan...';
            submitBtn.disabled = true;
            
            showNotification('Sedang menyimpan data tamu...', 'info');
        }

        const formData = new FormData(inputTamuForm);

        fetch(window.location.href, {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showNotification(data.message + ' (Lanyard: ' + data.nomor_lanyard + ')', 'success');
                
                inputTamuForm.reset();
                
                const today = new Date().toISOString().split('T')[0];
                const tanggalKunjungan = document.getElementById('tanggal_kunjungan');
                if (tanggalKunjungan) {
                    tanggalKunjungan.value = today;
                }
                
                const now = new Date();
                const currentTime = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
                const waktuMasuk = document.getElementById('waktu_masuk');
                if (waktuMasuk) {
                    waktuMasuk.value = currentTime;
                }
                
                const allFields = document.querySelectorAll('input, select, textarea');
                allFields.forEach(field => {
                    field.style.borderColor = '#e5e7eb';
                });
                
            } else {
                showNotification(data.message, 'error');
            }
        })
        .catch(error => {
            console.error('Fetch error:', error);
            showNotification('Terjadi kesalahan saat menyimpan data. Silakan coba lagi.', 'error');
        })
        .finally(() => {
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-save"></i> Simpan Data Tamu';
                submitBtn.disabled = false;
            }
        });
    });
}

if (resetBtn) {
    resetBtn.addEventListener('click', function() {
        if (confirm('Apakah Anda yakin ingin menghapus semua data yang sudah diinput?')) {
            inputTamuForm.reset();
            
            const today = new Date().toISOString().split('T')[0];
            const tanggalKunjungan = document.getElementById('tanggal_kunjungan');
            if (tanggalKunjungan) {
                tanggalKunjungan.value = today;
            }
            
            const now = new Date();
            const currentTime = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
            const waktuMasuk = document.getElementById('waktu_masuk');
            if (waktuMasuk) {
                waktuMasuk.value = currentTime;
            }
            
            const allFields = document.querySelectorAll('input, select, textarea');
            allFields.forEach(field => {
                field.style.borderColor = '#e5e7eb';
            });
            
            showNotification('Form berhasil direset', 'success');
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const nikInput = document.getElementById('nik');
    if (nikInput) {
        nikInput.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '').substring(0, 16);
        });
    }

    const phoneInput = document.getElementById('no_telepon');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.startsWith('0')) {
                value = '+62' + value.substring(1);
            }
            this.value = value;
        });
    }

    const namaInput = document.getElementById('nama');
    if (namaInput) {
        namaInput.addEventListener('input', function() {
            this.value = this.value.replace(/\b\w/g, l => l.toUpperCase());
        });
    }

    const nomorLanyardInput = document.getElementById('nomor_lanyard');
    if (nomorLanyardInput) {
        nomorLanyardInput.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '');
        });
    }
});

function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'info' ? 'fa-info-circle' : type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    setTimeout(() => {
        if (notification.parentElement) {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

function handleDashboardNavigation(button) {
    const originalText = button.querySelector('span').textContent;
    const icon = button.querySelector('i');
    const originalIconClass = icon.className;
    
    button.disabled = true;
    icon.className = 'fas fa-spinner fa-spin';
    button.querySelector('span').textContent = 'Loading...';
    button.style.opacity = '0.7';
    
    showNotification('Kembali ke dashboard...', 'info');
    
    setTimeout(() => {
        const targetUrl = button.getAttribute('data-href') || 'dashboardsatpamdepan.php';
        document.body.style.transition = 'opacity 0.3s ease';
        document.body.style.opacity = '0';
        
        setTimeout(() => {
            window.location.href = targetUrl;
        }, 300);
    }, 800);
}

function handleCekStatusTamu(button) {
    const originalText = button.querySelector('span').textContent;
    const icon = button.querySelector('i');
    const originalIconClass = icon.className;
    
    button.disabled = true;
    icon.className = 'fas fa-spinner fa-spin';
    button.querySelector('span').textContent = 'Loading...';
    button.style.opacity = '0.7';
    
    showNotification('Mengalihkan ke halaman Cek Status Tamu...', 'info');
    
    setTimeout(() => {
        const targetUrl = button.getAttribute('data-href') || 'cekstatustamudepan.php';
        document.body.style.transition = 'opacity 0.3s ease';
        document.body.style.opacity = '0';
        
        setTimeout(() => {
            window.location.href = targetUrl;
        }, 300);
    }, 800);
}

function handleLogout(button) {
    if (confirm('Apakah Anda yakin ingin logout?')) {
        const originalText = button.querySelector('span').textContent;
        const icon = button.querySelector('i');
        
        button.disabled = true;
        icon.className = 'fas fa-spinner fa-spin';
        button.querySelector('span').textContent = 'Logging out...';
        button.style.opacity = '0.7';
        
        showNotification('Sedang logout...', 'info');
        
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '0';
        
        setTimeout(() => {
            fetch('logout.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                }
            }).then(() => {
                window.location.href = 'index.html';
            }).catch(() => {
                window.location.href = 'index.html';
            });
        }, 500);
    }
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const informasiDropdown = document.getElementById('informasiDropdown');
        if (informasiDropdown) {
            informasiDropdown.style.opacity = '0';
            informasiDropdown.style.visibility = 'hidden';
            informasiDropdown.style.transform = 'translateY(-10px)';
            informasiDropdown.style.pointerEvents = 'none';
        }
        
        const notification = document.querySelector('.notification');
        if (notification) {
            notification.remove();
        }
    }
});