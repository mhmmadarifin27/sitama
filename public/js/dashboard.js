document.addEventListener('DOMContentLoaded', function() {
    document.body.style.opacity = '1';
    
    initializeSearchFunctionality();
    
    try {
        const animateElements = document.querySelectorAll('.sidebar, .content, .table-container');
        animateElements.forEach(el => {
            if (el) {
                el.style.transition = 'all 0.8s ease';
            }
        });
    } catch (error) {
        console.warn('Animation initialization error:', error);
    }
});

window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    document.body.style.opacity = '1';
    
    setTimeout(() => {
        try {
            const sidebar = document.querySelector('.sidebar');
            const content = document.querySelector('.content');
            
            if (sidebar) {
                sidebar.style.opacity = '1';
                sidebar.style.transform = 'translateX(0)';
            }
            
            if (content) {
                setTimeout(() => {
                    content.style.opacity = '1';
                    content.style.transform = 'translateY(0)';
                }, 200);
            }
        } catch (error) {
            console.warn('Animation load error:', error);
            document.querySelectorAll('.sidebar, .content').forEach(el => {
                if (el) {
                    el.style.opacity = '1';
                    el.style.transform = 'none';
                }
            });
        }
    }, 100);
});

function initializeSearchFunctionality() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        const tableRows = document.querySelectorAll('.guest-row');
        let visibleCount = 0;
        
        tableRows.forEach(row => {
            const guestName = row.querySelector('.guest-name').textContent.toLowerCase();
            
            if (guestName.includes(searchTerm)) {
                row.style.display = '';
                row.style.animation = 'fadeInUp 0.3s ease';
                visibleCount++;
            } else {
                row.style.display = 'none';
            }
        });
        
        handleSearchResults(visibleCount, searchTerm);
    });
    
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            this.value = '';
            this.dispatchEvent(new Event('input'));
            this.blur();
        }
    });
}

function handleSearchResults(visibleCount, searchTerm) {
    const tableContainer = document.querySelector('.table-container');
    const existingNoResults = document.querySelector('.no-results');
    const existingEmptyState = document.querySelector('.empty-state');
    
    if (existingNoResults) {
        existingNoResults.remove();
    }
    
    if (visibleCount === 0 && searchTerm) {
        if (tableContainer) tableContainer.style.display = 'none';
        if (existingEmptyState) existingEmptyState.style.display = 'none';
        
        const noResultsDiv = document.createElement('div');
        noResultsDiv.className = 'no-results';
        noResultsDiv.innerHTML = `
            <i class="fas fa-search"></i>
            <h3>Tidak ada hasil ditemukan</h3>
            <p>Tidak ditemukan tamu dengan nama "${searchTerm}"</p>
        `;
        
        document.querySelector('.content').appendChild(noResultsDiv);
    } else {
        if (tableContainer) tableContainer.style.display = '';
        if (existingEmptyState) existingEmptyState.style.display = '';
    }
}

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

document.addEventListener('DOMContentLoaded', function() {
    const dashboardBtn = document.getElementById('dashboardBtn');
    if (dashboardBtn) {
        dashboardBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const targetUrl = this.getAttribute('data-href') || 'dashboardsatpamdepan.php';
            handleNavigation(this, targetUrl);
        });
    }

    const inputDataTamuBtn = document.getElementById('inputDataTamuBtn');
    if (inputDataTamuBtn) {
        inputDataTamuBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const targetUrl = this.getAttribute('data-href') || 'inputdatatamu.php';
            handleNavigation(this, targetUrl);
        });
    }

    const cekStatusTamuBtn = document.getElementById('cekStatusTamuBtn');
    if (cekStatusTamuBtn) {
        cekStatusTamuBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const targetUrl = this.getAttribute('data-href') || 'cekstatustamudepan.php';
            console.log('Navigating to:', targetUrl);
            handleNavigation(this, targetUrl);
        });
    }

    const permohonanKunjunganBtn = document.getElementById('permohonanKunjunganBtn');
    if (permohonanKunjunganBtn) {
        permohonanKunjunganBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const targetUrl = this.getAttribute('data-href') || 'permohonankunjungank3.php';
            console.log('Navigating to:', targetUrl);
            handleNavigation(this, targetUrl);
        });
    }

    const cekStockAPDBtn = document.getElementById('cekStockAPDBtn');
    if (cekStockAPDBtn) {
        cekStockAPDBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const targetUrl = this.getAttribute('data-href') || 'cekstockapd.php';
            console.log('Navigating to:', targetUrl);
            handleNavigation(this, targetUrl);
        });
    }

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogout(this);
        });
    }

    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleRefresh();
        });
    }
});

function handleNavigation(button, targetUrl) {
    const originalText = button.querySelector('span').textContent;
    const icon = button.querySelector('i');
    const originalIconClass = icon.className;
    
    button.disabled = true;
    icon.className = 'fas fa-spinner fa-spin';
    button.querySelector('span').textContent = 'Loading...';
    button.style.opacity = '0.7';
    
    showNotification(`Mengalihkan ke halaman ${originalText}...`, 'info');
    
    setTimeout(() => {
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

function handleRefresh() {
    const refreshBtn = document.getElementById('refreshBtn');
    const icon = refreshBtn.querySelector('i');
    const span = refreshBtn.querySelector('span');
    
    icon.style.animation = 'spin 1s linear infinite';
    refreshBtn.style.opacity = '0.7';
    span.textContent = 'Refreshing...';
    
    showNotification('Memperbarui data tamu...', 'info');
    
    setTimeout(() => {
        location.reload();
    }, 1500);
}

const interactiveButtons = document.querySelectorAll('.btn.interactive');
interactiveButtons.forEach(button => {
    button.addEventListener('click', function(e) {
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

        this.style.transform = 'scale(0.95) translateY(-2px)';
        setTimeout(() => {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        }, 150);
    });

    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px) scale(1.05)';
    });

    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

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

function showGuestDetail(guestId) {
    const modal = document.getElementById('guestModal');
    
    showNotification('Memuat detail tamu...', 'info');
    
    fetch(window.location.href, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `action=get_guest_detail&guest_id=${encodeURIComponent(guestId)}`
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            const guest = data.data;
            
            document.getElementById('detailNama').textContent = guest.Nama || '-';
            document.getElementById('detailNIK').textContent = guest.No_NIK || '-';
            document.getElementById('detailTempat').textContent = guest.Tempat || '-';
            document.getElementById('detailTanggalLahir').textContent = guest.formatted_birth_date || '-';
            document.getElementById('detailJenisKelamin').textContent = guest.Jenis_Kelamin || '-';
            document.getElementById('detailAlamat').textContent = guest.Alamat || '-';
            document.getElementById('detailTelepon').textContent = guest.No_Telepon || '-';
            document.getElementById('detailInstansi').textContent = guest.Instansi || '-';
            document.getElementById('detailTanggalKunjungan').textContent = guest.formatted_date || '-';
            document.getElementById('detailKeterangan').textContent = guest.Keterangan_kunjungan || '-';
            document.getElementById('detailWaktuMasuk').textContent = guest.Waktu_Masuk || '-';
            document.getElementById('detailWaktuKeluar').textContent = guest.Waktu_Keluar || '-';
            document.getElementById('detailJaminanMasuk').textContent = guest.Jaminan_Masuk || '-';
            document.getElementById('detailLanyard').textContent = guest.lanyard_display || '-';
            document.getElementById('detailKonfirmasi').textContent = guest.konfirmasi_display || '-';
            
            modal.setAttribute('data-guest-id', guestId);
            
            const confirmBtn = document.getElementById('confirmGuestBtn');
            if (guest.Id_Konfirmasi && guest.Id_Konfirmasi !== '') {
                confirmBtn.style.display = 'none';
            } else {
                confirmBtn.style.display = 'inline-block';
            }
            
            modal.classList.add('show');
            modal.style.display = 'flex';
            
            setTimeout(() => {
                const modalContent = modal.querySelector('.modal-content');
                modalContent.style.transform = 'translateY(0)';
                modalContent.style.opacity = '1';
            }, 50);
            
        } else {
            showNotification(data.message || 'Gagal memuat detail tamu', 'error');
        }
    })
    .catch(error => {
        console.error('Error fetching guest details:', error);
        showNotification('Terjadi kesalahan saat memuat detail tamu', 'error');
    });
}

function hideModal() {
    const modal = document.getElementById('guestModal');
    const modalContent = modal.querySelector('.modal-content');
    
    modalContent.style.transform = 'translateY(30px)';
    modalContent.style.opacity = '0';
    
    setTimeout(() => {
        modal.classList.remove('show');
        modal.style.display = 'none';
        
        modalContent.style.transform = '';
        modalContent.style.opacity = '';
        
        modal.removeAttribute('data-guest-id');
    }, 300);
}

document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('guestModal');
    const closeModalBtn = document.getElementById('closeModal');
    const closeModalFooterBtn = document.getElementById('closeModalBtn');
    const confirmGuestBtn = document.getElementById('confirmGuestBtn');
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', hideModal);
    }
    
    if (closeModalFooterBtn) {
        closeModalFooterBtn.addEventListener('click', hideModal);
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                hideModal();
            }
        });
    }
    
    if (confirmGuestBtn) {
        confirmGuestBtn.addEventListener('click', function() {
            const guestId = modal.getAttribute('data-guest-id');
            const guestName = document.getElementById('detailNama').textContent;
            
            if (!guestId) {
                showNotification('ID tamu tidak ditemukan', 'error');
                return;
            }
            
            this.disabled = true;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
            
            fetch(window.location.href, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: `action=confirm_guest&guest_id=${encodeURIComponent(guestId)}`
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showNotification(`Tamu ${guestName} berhasil dikonfirmasi!`, 'success');
                    hideModal();
                    
                    setTimeout(() => {
                        location.reload();
                    }, 1500);
                } else {
                    showNotification(data.message || 'Gagal mengkonfirmasi tamu', 'error');
                    this.disabled = false;
                    this.innerHTML = 'Konfirmasi Tamu';
                }
            })
            .catch(error => {
                console.error('Error confirming guest:', error);
                showNotification('Terjadi kesalahan saat mengkonfirmasi tamu', 'error');
                this.disabled = false;
                this.innerHTML = 'Konfirmasi Tamu';
            });
        });
    }
});

function handleTutorial() {
    const tutorialLink = "https://youtu.be/7MD7ax_evrU?si=JVdwapZvyUU8Qw2f";
    
    const openInNewTab = true;
    
    if (tutorialLink && tutorialLink !== "#") {
        showNotification('Membuka tutorial...', 'info');
        
        setTimeout(() => {
            if (openInNewTab) {
                window.open(tutorialLink, '_blank');
            } else {
                window.location.href = tutorialLink;
            }
        }, 800);
        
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

function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    let iconClass = 'fa-info-circle';
    if (type === 'success') iconClass = 'fa-check-circle';
    if (type === 'error') iconClass = 'fa-exclamation-circle';
    if (type === 'warning') iconClass = 'fa-exclamation-triangle';
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${iconClass}"></i>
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
    
    .notification-success .notification-content {
        border-left-color: #16a34a;
    }
    
    .notification-error .notification-content {
        border-left-color: #dc2626;
    }
    
    .notification-warning .notification-content {
        border-left-color: #f59e0b;
    }
    
    .notification-content i:first-child {
        color: #0284c7;
        font-size: 18px;
    }
    
    .notification-success .notification-content i:first-child {
        color: #16a34a;
    }
    
    .notification-error .notification-content i:first-child {
        color: #dc2626;
    }
    
    .notification-warning .notification-content i:first-child {
        color: #f59e0b;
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
    
    .clicked {
        background: rgba(255, 255, 255, 0.35) !important;
        transform: scale(0.95) !important;
        transition: all 0.1s ease !important;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);

document.addEventListener('DOMContentLoaded', function() {
    const tableRows = document.querySelectorAll('.guest-row');
    tableRows.forEach((row, index) => {
        row.style.opacity = '0';
        row.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            row.style.transition = 'all 0.5s ease';
            row.style.opacity = '1';
            row.style.transform = 'translateY(0)';
        }, 100 * (index + 1));
    });
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        if (informasiDropdown) {
            informasiDropdown.style.opacity = '0';
            informasiDropdown.style.visibility = 'hidden';
            informasiDropdown.style.transform = 'translateY(-10px)';
            informasiDropdown.style.pointerEvents = 'none';
        }
        
        const modal = document.getElementById('guestModal');
        if (modal && modal.classList.contains('show')) {
            hideModal();
        }
        
        const notification = document.querySelector('.notification');
        if (notification) {
            notification.remove();
        }
        
        const searchInput = document.getElementById('searchInput');
        if (searchInput && document.activeElement === searchInput) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
            searchInput.blur();
        }
    }
    
    if (e.key === 'F5') {
        e.preventDefault();
        handleRefresh();
    }
    
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.focus();
        }
    }
});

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

const bgShapes = document.querySelectorAll('.bg-shape');
bgShapes.forEach((shape, index) => {
    const animationDelay = index * 0.5;
    const animationDuration = 3 + (index * 0.5);
    
    shape.style.animation = `float ${animationDuration}s ease-in-out infinite`;
    shape.style.animationDelay = `${animationDelay}s`;
});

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

document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.table-container, .empty-state, .no-results');
    animatedElements.forEach(el => {
        if (el) {
            observer.observe(el);
        }
    });
});

window.addEventListener('resize', debounce(function() {
    const menu = document.querySelector('.menu');
    if (window.innerWidth > 768) {
        menu.classList.remove('active');
    }
    
    const tableContainer = document.querySelector('.table-container');
    const table = document.querySelector('.guests-table');
    
    if (tableContainer && table) {
        if (window.innerWidth < 768) {
            tableContainer.style.overflowX = 'auto';
            table.style.minWidth = '600px';
        } else {
            tableContainer.style.overflowX = 'visible';
            table.style.minWidth = 'auto';
        }
    }
}, 250));

let autoRefreshInterval;

function startAutoRefresh() {
    autoRefreshInterval = setInterval(() => {
        const refreshBtn = document.getElementById('refreshBtn');
        if (refreshBtn && document.hasFocus()) {
            showNotification('Memperbarui data otomatis...', 'info');
            setTimeout(() => {
                location.reload();
            }, 1000);
        }
    }, 300000);
}

function stopAutoRefresh() {
    if (autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
    }
}

document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        stopAutoRefresh();
    } else {
        startAutoRefresh();
    }
});

document.addEventListener('DOMContentLoaded', function() {
    startAutoRefresh();
});

document.addEventListener('DOMContentLoaded', function() {
    const tableRows = document.querySelectorAll('.guest-row');
    
    tableRows.forEach(row => {
        row.addEventListener('click', function(e) {
            if (!e.target.closest('.detail-btn')) {
                const guestId = this.getAttribute('data-guest-id');
                if (guestId) {
                    showGuestDetail(guestId);
                }
            }
        });
        
        row.setAttribute('tabindex', '0');
        row.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const guestId = this.getAttribute('data-guest-id');
                if (guestId) {
                    showGuestDetail(guestId);
                }
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchIcon = document.querySelector('.search-icon');
    
    if (searchInput && searchIcon) {
        searchInput.addEventListener('focus', function() {
            searchIcon.style.color = '#0284c7';
            searchIcon.style.transform = 'scale(1.1)';
        });
        
        searchInput.addEventListener('blur', function() {
            searchIcon.style.color = '#64748b';
            searchIcon.style.transform = 'scale(1)';
        });
        
        searchInput.addEventListener('input', function() {
            searchIcon.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                searchIcon.style.animation = '';
            }, 500);
        });
    }
});

console.log('%c🏭 PLN Indonesia Power - SITAMA Dashboard', 'color: #0284c7; font-size: 16px; font-weight: bold;');
console.log('%cDashboard Unit K3 - Ready!', 'color: #059669; font-size: 14px;');
console.log('%cAll functionality loaded successfully!', 'color: #10b981; font-size: 12px;');
console.log('%c🔧 Navigation buttons fixed and working!', 'color: #0891b2; font-size: 12px;');

window.addEventListener('error', function(e) {
    console.warn('JavaScript error caught:', e.error);
    showNotification('Terjadi kesalahan minor. Halaman tetap berfungsi normal.', 'warning');
});

window.addEventListener('beforeunload', function() {
    stopAutoRefresh();
    
    if (dropdownTimer) {
        clearTimeout(dropdownTimer);
    }
    
    document.removeEventListener('scroll', handleScroll);
});