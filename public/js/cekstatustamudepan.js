document.addEventListener('DOMContentLoaded', function() {
    document.body.style.opacity = '1';
    
    initializeSearchFunctionality();
    initializeScrollEffects();
    initializeEditModal();
    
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

function initializeScrollEffects() {
    const header = document.querySelector('.header');
    const tableContainer = document.querySelector('.table-container');
    const bgShapes = document.querySelectorAll('.bg-shape');
    
    const handleHeaderScroll = debounce(() => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (header) {
            if (scrollTop > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    }, 10);
    
    if (tableContainer) {
        const handleTableScroll = debounce(() => {
            const scrollTop = tableContainer.scrollTop;
            
            if (scrollTop > 10) {
                tableContainer.classList.add('scrolled');
            } else {
                tableContainer.classList.remove('scrolled');
            }
        }, 10);
        
        tableContainer.addEventListener('scroll', handleTableScroll);
    }
    
    bgShapes.forEach((shape, index) => {
        const animationDelay = index * 0.5;
        const animationDuration = 3 + (index * 0.5);
        
        shape.style.animation = `float ${animationDuration}s ease-in-out infinite`;
        shape.style.animationDelay = `${animationDelay}s`;
    });
    
    const handleParallax = debounce(() => {
        const scrollY = window.pageYOffset;
        
        bgShapes.forEach((shape, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrollY * speed);
            shape.style.transform = `translateY(${yPos}px)`;
        });
    }, 16);
    
    window.addEventListener('scroll', handleHeaderScroll);
    window.addEventListener('scroll', handleParallax);
}

function initializeSearchFunctionality() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        const tableRows = document.querySelectorAll('.guest-row');
        let visibleCount = 0;
        
        tableRows.forEach((row, index) => {
            const guestName = row.querySelector('.guest-name').textContent.toLowerCase();
            
            if (guestName.includes(searchTerm)) {
                row.style.display = '';
                setTimeout(() => {
                    row.style.animation = 'fadeInUp 0.3s ease';
                }, index * 50);
                visibleCount++;
            } else {
                row.style.display = 'none';
            }
        });
        
        handleSearchResults(visibleCount, searchTerm);
        
        const searchIcon = document.querySelector('.search-icon');
        if (searchIcon) {
            searchIcon.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                searchIcon.style.animation = '';
            }, 500);
        }
    });
    
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            this.value = '';
            this.dispatchEvent(new Event('input'));
            this.blur();
        }
    });
    
    searchInput.addEventListener('focus', function() {
        const searchIcon = document.querySelector('.search-icon');
        const searchContainer = document.querySelector('.search-container');
        
        if (searchIcon) {
            searchIcon.style.color = '#0284c7';
            searchIcon.style.transform = 'scale(1.1)';
        }
        
        if (searchContainer) {
            searchContainer.style.transform = 'translateY(-2px)';
        }
    });
    
    searchInput.addEventListener('blur', function() {
        const searchIcon = document.querySelector('.search-icon');
        const searchContainer = document.querySelector('.search-container');
        
        if (searchIcon) {
            searchIcon.style.color = '#64748b';
            searchIcon.style.transform = 'scale(1)';
        }
        
        if (searchContainer) {
            searchContainer.style.transform = 'translateY(0)';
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
        
        noResultsDiv.style.opacity = '0';
        noResultsDiv.style.transform = 'translateY(20px)';
        document.querySelector('.content').appendChild(noResultsDiv);
        
        setTimeout(() => {
            noResultsDiv.style.transition = 'all 0.3s ease';
            noResultsDiv.style.opacity = '1';
            noResultsDiv.style.transform = 'translateY(0)';
        }, 50);
    } else {
        if (tableContainer) tableContainer.style.display = '';
        if (existingEmptyState) existingEmptyState.style.display = '';
    }
}

function initializeEditModal() {
    const editModal = document.getElementById('editModal');
    const closeEditModal = document.getElementById('closeEditModal');
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    const saveEditBtn = document.getElementById('saveEditBtn');
    
    if (closeEditModal) {
        closeEditModal.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideEditModal();
        });
    }
    
    if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideEditModal();
        });
    }
    
    if (saveEditBtn) {
        saveEditBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            saveWaktuKeluar();
        });
    }
    
    if (editModal) {
        editModal.addEventListener('click', function(e) {
            if (e.target === editModal) {
                hideEditModal();
            }
        });
    }
}

function showEditModal(guestId) {
    const modal = document.getElementById('editModal');
    const guestNameDisplay = document.getElementById('guestNameDisplay');
    const waktuKeluarInput = document.getElementById('waktuKeluarInput');
    const editGuestId = document.getElementById('editGuestId');
    
    if (!modal) {
        showNotification('Modal tidak ditemukan', 'error');
        return;
    }
    
    const guestRow = document.querySelector(`[data-guest-id="${guestId}"]`);
    if (guestRow) {
        const guestName = guestRow.querySelector('.guest-name').textContent;
        guestNameDisplay.value = guestName;
    }
    
    const currentTime = new Date();
    const hours = String(currentTime.getHours()).padStart(2, '0');
    const minutes = String(currentTime.getMinutes()).padStart(2, '0');
    waktuKeluarInput.value = `${hours}:${minutes}`;
    
    editGuestId.value = guestId;
    
    modal.style.display = 'flex';
    modal.classList.add('show');
    
    const modalContent = modal.querySelector('.modal-content');
    if (modalContent) {
        modalContent.style.opacity = '0';
        modalContent.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            modalContent.style.transition = 'all 0.3s ease';
            modalContent.style.opacity = '1';
            modalContent.style.transform = 'translateY(0)';
        }, 50);
    }
}

function hideEditModal() {
    const modal = document.getElementById('editModal');
    if (!modal) return;
    
    const modalContent = modal.querySelector('.modal-content');
    
    if (modalContent) {
        modalContent.style.transition = 'all 0.3s ease';
        modalContent.style.transform = 'translateY(30px)';
        modalContent.style.opacity = '0';
    }
    
    setTimeout(() => {
        modal.classList.remove('show');
        modal.style.display = 'none';
        
        if (modalContent) {
            modalContent.style.transform = '';
            modalContent.style.opacity = '';
            modalContent.style.transition = '';
        }
        
        document.getElementById('waktuKeluarInput').value = '';
        document.getElementById('guestNameDisplay').value = '';
        document.getElementById('editGuestId').value = '';
    }, 300);
}

function saveWaktuKeluar() {
    const guestId = document.getElementById('editGuestId').value;
    const waktuKeluar = document.getElementById('waktuKeluarInput').value;
    
    if (!guestId || !waktuKeluar) {
        showNotification('Data tidak lengkap', 'error');
        return;
    }
    
    const saveBtn = document.getElementById('saveEditBtn');
    const originalText = saveBtn.textContent;
    
    saveBtn.disabled = true;
    saveBtn.textContent = 'Menyimpan...';
    
    const formData = new FormData();
    formData.append('action', 'update_waktu_keluar');
    formData.append('guest_id', guestId);
    formData.append('waktu_keluar', waktuKeluar);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification('Waktu keluar berhasil disimpan', 'success');
            hideEditModal();
            
            const guestRow = document.querySelector(`[data-guest-id="${guestId}"]`);
            if (guestRow) {
                const actionCell = guestRow.querySelector('.action-cell');
                if (actionCell) {
                    actionCell.innerHTML = `
                        <button class="complete-btn" onclick="completeGuest(${guestId})">
                            <i class="fas fa-check"></i>
                        </button>
                    `;
                }
            }
        } else {
            showNotification('Error: ' + data.message, 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Gagal menyimpan data', 'error');
    })
    .finally(() => {
        saveBtn.disabled = false;
        saveBtn.textContent = originalText;
    });
}

function completeGuest(guestId) {
    if (confirm('Apakah Anda yakin ingin menyelesaikan kunjungan tamu ini? Data akan dihapus dari tampilan.')) {
        const guestRow = document.querySelector(`[data-guest-id="${guestId}"]`);
        if (guestRow) {
            guestRow.style.transition = 'all 0.5s ease';
            guestRow.style.opacity = '0';
            guestRow.style.transform = 'translateX(-100%)';
            
            setTimeout(() => {
                guestRow.remove();
                showNotification('Kunjungan tamu telah diselesaikan', 'success');
                
                const remainingRows = document.querySelectorAll('.guest-row');
                if (remainingRows.length === 0) {
                    const tableContainer = document.querySelector('.table-container');
                    if (tableContainer) {
                        tableContainer.style.display = 'none';
                    }
                    
                    const emptyStateDiv = document.createElement('div');
                    emptyStateDiv.className = 'empty-state';
                    emptyStateDiv.innerHTML = `
                        <i class="fas fa-users-slash"></i>
                        <h3>Belum Ada Data Tamu</h3>
                        <p>Data tamu akan muncul setelah ada tamu yang mendaftar dan melakukan kunjungan</p>
                    `;
                    
                    document.querySelector('.content').appendChild(emptyStateDiv);
                }
            }, 500);
        }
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
            handleNavigation(this, 'dashboardsatpamdepan.php');
        });
    }

    const inputDataTamuBtn = document.getElementById('inputDataTamuBtn');
    if (inputDataTamuBtn) {
        inputDataTamuBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleNavigation(this, 'inputdatatamu.php');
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

function handleTutorial() {
    const tutorialLink = "https://youtu.be/7MD7ax_evrU?si=JVdwapZvyUU8Qw2f";
    const openInNewTab = true;
    
    if (tutorialLink && tutorialLink !== "#" && tutorialLink !== "") {
        if (openInNewTab) {
            window.open(tutorialLink, '_blank');
        } else {
            window.location.href = tutorialLink;
        }
        showNotification('Membuka tutorial...', 'info');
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
        
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 6px 25px rgba(0,0,0,0.12)';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const editButtons = document.querySelectorAll('.edit-btn');
    const completeButtons = document.querySelectorAll('.complete-btn');
    
    editButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.1) rotate(5deg)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        });
        
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'translateY(-2px) scale(1.1)';
            }, 150);
        });
    });
    
    completeButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.1) rotate(-5deg)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        });
        
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'translateY(-2px) scale(1.1)';
            }, 150);
        });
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
        
        const editModal = document.getElementById('editModal');
        if (editModal && editModal.classList.contains('show')) {
            hideEditModal();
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

window.addEventListener('error', function(e) {
    console.warn('JavaScript error caught:', e.error);
    showNotification('Terjadi kesalahan minor. Halaman tetap berfungsi normal.', 'warning');
});

window.addEventListener('online', function() {
    showNotification('Koneksi internet tersambung kembali', 'success');
});

window.addEventListener('offline', function() {
    showNotification('Koneksi internet terputus. Beberapa fitur mungkin tidak berfungsi.', 'warning');
});

function showLoadingState(element, text = 'Loading...') {
    if (!element) return;
    
    const originalContent = element.innerHTML;
    element.setAttribute('data-original-content', originalContent);
    element.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${text}`;
    element.disabled = true;
    element.style.opacity = '0.7';
    
    return () => {
        element.innerHTML = originalContent;
        element.disabled = false;
        element.style.opacity = '1';
        element.removeAttribute('data-original-content');
    };
}

function scrollToTable() {
    const tableContainer = document.querySelector('.table-container');
    if (tableContainer) {
        tableContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }
}

function validateSearchInput(input) {
    const value = input.value.trim();
    const minLength = 2;
    
    if (value.length > 0 && value.length < minLength) {
        input.style.borderColor = '#fbbf24';
        showNotification(`Minimal ${minLength} karakter untuk pencarian`, 'warning');
        return false;
    } else if (value.length >= minLength || value.length === 0) {
        input.style.borderColor = '#10b981';
        return true;
    }
    
    return true;
}

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(function() {
            validateSearchInput(this);
        }, 300));
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.setAttribute('aria-label', 'Cari nama tamu');
        searchInput.setAttribute('role', 'searchbox');
    }
    
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
        refreshBtn.setAttribute('aria-label', 'Refresh data tamu');
    }
    
    const editButtons = document.querySelectorAll('.edit-btn');
    editButtons.forEach((btn, index) => {
        btn.setAttribute('aria-label', `Edit waktu keluar tamu ${index + 1}`);
    });
    
    const completeButtons = document.querySelectorAll('.complete-btn');
    completeButtons.forEach((btn, index) => {
        btn.setAttribute('aria-label', `Selesaikan kunjungan tamu ${index + 1}`);
    });
    
    const focusableElements = document.querySelectorAll('button, input, select, textarea, a, [tabindex]');
    focusableElements.forEach(el => {
        el.addEventListener('focus', function() {
            this.style.outline = '2px solid #0284c7';
            this.style.outlineOffset = '2px';
        });
        
        el.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
});

function cleanupEventListeners() {
    window.removeEventListener('scroll', handleHeaderScroll);
    window.removeEventListener('scroll', handleParallax);
    window.removeEventListener('resize', arguments.callee);
    
    stopAutoRefresh();
    
    if (dropdownTimer) {
        clearTimeout(dropdownTimer);
    }
}

window.addEventListener('beforeunload', cleanupEventListeners);

const pageLoadStart = performance.now();

window.addEventListener('load', function() {
    const pageLoadEnd = performance.now();
    const loadTime = pageLoadEnd - pageLoadStart;
    
    console.log(`Page loaded in ${loadTime.toFixed(2)}ms`, 'color: #10b981; font-weight: bold;');
    
    if (loadTime > 3000) {
        setTimeout(() => {
            showNotification('Halaman memuat lebih lambat dari biasanya. Periksa koneksi internet Anda.', 'warning');
        }, 1000);
    }
});

console.log('%cPLN Indonesia Power - SITAMA Status Tamu', 'color: #0284c7; font-size: 16px; font-weight: bold;');
console.log('%cStatus Tamu Dashboard with Edit Functionality - Ready!', 'color: #059669; font-size: 14px;');
console.log('%cAll functionality loaded successfully!', 'color: #10b981; font-size: 12px;');
console.log('%cEnhanced search functionality enabled', 'color: #0891b2; font-size: 12px;');
console.log('%cEdit waktu keluar functionality', 'color: #10b981; font-size: 12px;');
console.log('%cComplete guest functionality', 'color: #8b5cf6; font-size: 12px;');
console.log('%cAccessibility features enabled', 'color: #f59e0b; font-size: 12px;');
console.log('%cAuto-refresh every 5 minutes', 'color: #06b6d4; font-size: 12px;');

if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('%cDevelopment Mode Active', 'color: #f59e0b; font-size: 12px;');
    console.log('%cKeyboard shortcuts available:', 'color: #6b7280; font-size: 11px;');
    console.log('%c  • ESC: Close modals/dropdowns', 'color: #6b7280; font-size: 10px;');
    console.log('%c  • F5: Refresh data', 'color: #6b7280; font-size: 10px;');
    console.log('%c  • Ctrl+F: Focus search', 'color: #6b7280; font-size: 10px;');
}