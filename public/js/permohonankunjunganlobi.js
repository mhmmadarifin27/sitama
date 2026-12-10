document.addEventListener('DOMContentLoaded', function() {
    document.body.style.opacity = '1';
    initializeSearchFunctionality();
    initializeScrollEffects();
    initializeDropdownMenu();
    initializeNavigationButtons();
    initializeButtonListeners();
    initializeModalListeners();
    initializeTableAnimations();
    initializeKeyboardShortcuts();
    startAutoRefresh();
});

window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    document.body.style.opacity = '1';
});

function initializeNavigationButtons() {
    initializeDropdownFunctionality();
    initializeNavButtonInteractions();
}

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

function initializeDropdownMenu() {
    const informasiBtn = document.getElementById('informasiBtn');
    const informasiDropdown = document.getElementById('informasiDropdown');

    if (!informasiBtn || !informasiDropdown) return;

    let dropdownTimer;
    let isDropdownOpen = false;

    function showDropdown() {
        clearTimeout(dropdownTimer);
        isDropdownOpen = true;
        informasiBtn.classList.add('active');
        informasiDropdown.style.opacity = '1';
        informasiDropdown.style.visibility = 'visible';
        informasiDropdown.style.transform = 'translateX(-50%) translateY(0)';
        informasiDropdown.style.pointerEvents = 'auto';
    }

    function hideDropdown() {
        isDropdownOpen = false;
        dropdownTimer = setTimeout(() => {
            if (!isDropdownOpen) {
                informasiBtn.classList.remove('active');
                informasiDropdown.style.opacity = '0';
                informasiDropdown.style.visibility = 'hidden';
                informasiDropdown.style.transform = 'translateX(-50%) translateY(-10px)';
                informasiDropdown.style.pointerEvents = 'none';
            }
        }, 150);
    }

    informasiBtn.addEventListener('mouseenter', showDropdown);
    informasiBtn.addEventListener('mouseleave', hideDropdown);
    informasiDropdown.addEventListener('mouseenter', () => {
        clearTimeout(dropdownTimer);
        isDropdownOpen = true;
    });
    informasiDropdown.addEventListener('mouseleave', hideDropdown);

    informasiBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        if (isDropdownOpen) {
            hideDropdown();
        } else {
            showDropdown();
        }
    });

    document.addEventListener('click', function(event) {
        if (!informasiBtn.contains(event.target) && !informasiDropdown.contains(event.target)) {
            hideDropdown();
        }
    });

    const dropdownItems = document.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const href = this.getAttribute('href');
            hideDropdown();
            
            setTimeout(() => {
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
            }, 200);
        });
    });
}

function initializeScrollEffects() {
    const header = document.querySelector('.header');
    const tableContainer = document.querySelector('.table-container');
    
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
    
    window.addEventListener('scroll', handleHeaderScroll);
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
    });
    
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            this.value = '';
            this.dispatchEvent(new Event('input'));
            this.blur();
        }
    });
}

function initializeButtonListeners() {
    const dashboardBtn = document.getElementById('dashboardBtn');
    if (dashboardBtn) {
        dashboardBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleNavigation(this, 'dashboardsatpamlobi.php');
        });
    }

    const statusTamuBtn = document.getElementById('statusTamuBtn');
    if (statusTamuBtn) {
        statusTamuBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleNavigation(this, 'cekstatustamulobi.php');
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
}

function initializeModalListeners() {
    const modal = document.getElementById('guestModal');
    const closeModalBtn = document.getElementById('closeModal');
    const closeModalFooterBtn = document.getElementById('closeModalBtn');
    
    const deleteModal = document.getElementById('deleteModal');
    const closeDeleteModalBtn = document.getElementById('closeDeleteModal');
    const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideModal();
        });
    }
    
    if (closeModalFooterBtn) {
        closeModalFooterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideModal();
        });
    }
    
    if (closeDeleteModalBtn) {
        closeDeleteModalBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideDeleteModal();
        });
    }
    
    if (cancelDeleteBtn) {
        cancelDeleteBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideDeleteModal();
        });
    }
    
    if (confirmDeleteBtn) {
        confirmDeleteBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            confirmDelete();
        });
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                hideModal();
            }
        });
    }
    
    if (deleteModal) {
        deleteModal.addEventListener('click', function(e) {
            if (e.target === deleteModal) {
                hideDeleteModal();
            }
        });
    }
}

function initializeTableAnimations() {
    const tableRows = document.querySelectorAll('.guest-row');
    
    tableRows.forEach((row, index) => {
        row.style.opacity = '0';
        row.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            row.style.transition = 'all 0.5s ease';
            row.style.opacity = '1';
            row.style.transform = 'translateY(0)';
        }, 100 * (index + 1));
        
        row.addEventListener('click', function(e) {
            if (!e.target.closest('.action-btn') && !e.target.closest('.detail-btn') && !e.target.closest('.action-cell') && !e.target.closest('.detail-cell')) {
                const guestId = this.dataset.guestId;
                if (guestId) {
                    showGuestDetail(guestId);
                }
            }
        });
        
        row.setAttribute('tabindex', '0');
        row.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const guestId = this.dataset.guestId;
                if (guestId) {
                    showGuestDetail(guestId);
                }
            }
        });
        
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 6px 25px rgba(0,0,0,0.12)';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
        });
    });

    const deleteButtons = document.querySelectorAll('.delete-btn');
    const detailButtons = document.querySelectorAll('.detail-btn');
    
    deleteButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.1) rotate(-5deg)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        });
    });
    
    detailButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.1) rotate(5deg)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        });
    });
}

function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const informasiDropdown = document.getElementById('informasiDropdown');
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
            
            const deleteModal = document.getElementById('deleteModal');
            if (deleteModal && deleteModal.classList.contains('show')) {
                hideDeleteModal();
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
    
    showNotification('Memperbarui data permohonan kunjungan...', 'info');
    
    setTimeout(() => {
        location.reload();
    }, 1500);
}

function confirmGuest(guestId) {
    const confirmBtn = document.getElementById('confirmGuestBtn');
    if (!confirmBtn) {
        showNotification('Tombol konfirmasi tidak ditemukan', 'error');
        return;
    }
    
    const originalText = confirmBtn.textContent;
    
    confirmBtn.disabled = true;
    confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengkonfirmasi...';
    confirmBtn.style.opacity = '0.7';
    
    const formData = new FormData();
    formData.append('action', 'confirm_guest');
    formData.append('guest_id', guestId);
    
    console.log('Sending confirmation for guest ID:', guestId);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        console.log('Response status:', response.status);
        if (!response.ok) {
            throw new Error('Network response was not ok: ' + response.status);
        }
        return response.json();
    })
    .then(data => {
        console.log('Response data:', data);
        
        if (data.success) {
            showNotification(data.message, 'success');
            
            confirmBtn.style.display = 'none';
            
            const detailKonfirmasi = document.getElementById('detailKonfirmasi');
            if (detailKonfirmasi) {
                let konfirmasiText = 'Sudah Dikonfirmasi';
                if (data.confirmed_by) {
                    konfirmasiText += ` (oleh: ${data.confirmed_by})`;
                }
                detailKonfirmasi.textContent = konfirmasiText;
            }
            
            setTimeout(() => {
                hideModal();
                
                const guestRow = document.querySelector(`[data-guest-id="${guestId}"]`);
                if (guestRow) {
                    guestRow.style.transition = 'all 0.5s ease';
                    guestRow.style.transform = 'translateX(100%)';
                    guestRow.style.opacity = '0';
                    
                    setTimeout(() => {
                        guestRow.remove();
                        
                        const remainingRows = document.querySelectorAll('.guest-row');
                        if (remainingRows.length === 0) {
                            setTimeout(() => {
                                location.reload();
                            }, 500);
                        }
                    }, 500);
                }
            }, 2000);
            
        } else {
            showNotification('Error: ' + data.message, 'error');
            console.error('Confirmation failed:', data.message);
            
            confirmBtn.disabled = false;
            confirmBtn.innerHTML = originalText;
            confirmBtn.style.opacity = '1';
        }
    })
    .catch(error => {
        console.error('Error confirming guest:', error);
        showNotification('Gagal mengkonfirmasi tamu. Silakan coba lagi.', 'error');
        
        confirmBtn.disabled = false;
        confirmBtn.innerHTML = originalText;
        confirmBtn.style.opacity = '1';
    });
}

function showGuestDetail(guestId) {
    const modal = document.getElementById('guestModal');
    const confirmBtn = document.getElementById('confirmGuestBtn');
    
    if (!modal) {
        console.error('Modal not found');
        showNotification('Modal tidak ditemukan', 'error');
        return;
    }
    
    console.log('Showing detail for guest ID:', guestId);
    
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
    
    setModalLoading(true);
    
    const formData = new FormData();
    formData.append('action', 'get_guest_detail');
    formData.append('guest_id', guestId);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok: ' + response.status);
        }
        return response.json();
    })
    .then(data => {
        console.log('Guest detail response:', data);
        
        if (data.success) {
            populateGuestDetails(data.data);
            
            if (confirmBtn) {
                const isConfirmed = data.data.konfirmasi_display === 'Sudah Dikonfirmasi' || 
                                  (data.data.Konfirmasi_Lobi === 'Ya' && data.data.Status_Konfirmasi === 'Approved');
                
                if (isConfirmed) {
                    confirmBtn.style.display = 'none';
                } else {
                    confirmBtn.style.display = 'block';
                    confirmBtn.onclick = () => confirmGuest(guestId);
                }
            }
        } else {
            showNotification('Error: ' + data.message, 'error');
            hideModal();
        }
        setModalLoading(false);
    })
    .catch(error => {
        console.error('Error fetching guest details:', error);
        showNotification('Gagal mengambil detail tamu', 'error');
        setModalLoading(false);
        hideModal();
    });
}

function populateGuestDetails(data) {
    console.log('Populating guest details:', data);
    
    const setFieldValue = (id, value) => {
        const field = document.getElementById(id);
        if (field) {
            field.textContent = value || '-';
            field.style.color = '';
            field.style.fontStyle = '';
        }
    };
    
    setFieldValue('detailNama', data.Nama);
    setFieldValue('detailNIK', data.No_NIK);
    setFieldValue('detailTempat', data.Tempat);
    setFieldValue('detailTanggalLahir', data.formatted_birth_date);
    setFieldValue('detailJenisKelamin', data.Jenis_Kelamin === 'L' ? 'Laki-laki' : 'Perempuan');
    setFieldValue('detailAlamat', data.Alamat);
    setFieldValue('detailTelepon', data.No_Telepon);
    setFieldValue('detailInstansi', data.Instansi);
    setFieldValue('detailTanggalKunjungan', data.formatted_date);
    setFieldValue('detailKeterangan', data.Keterangan_kunjungan);
    setFieldValue('detailWaktuMasuk', data.Waktu_Masuk);
    setFieldValue('detailWaktuKeluar', data.Waktu_Keluar || 'Belum ditentukan');
    setFieldValue('detailJaminanMasuk', data.Jaminan_Masuk);
    setFieldValue('detailLanyard', data.lanyard_display);
    setFieldValue('detailInputBy', data.input_by_name || 'Unknown');
    
    let konfirmasiText = data.konfirmasi_display;
    if (data.konfirmasi_by_name && data.konfirmasi_display === 'Sudah Dikonfirmasi') {
        konfirmasiText += ` (oleh: ${data.konfirmasi_by_name})`;
    }
    setFieldValue('detailKonfirmasi', konfirmasiText);
}

function setModalLoading(loading) {
    const detailFields = [
        'detailNama', 'detailNIK', 'detailTempat', 'detailTanggalLahir',
        'detailJenisKelamin', 'detailAlamat', 'detailTelepon', 'detailInstansi',
        'detailTanggalKunjungan', 'detailKeterangan', 'detailWaktuMasuk',
        'detailWaktuKeluar', 'detailJaminanMasuk', 'detailLanyard', 'detailInputBy', 'detailKonfirmasi'
    ];
    
    detailFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            if (loading) {
                field.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
                field.style.color = '#9ca3af';
                field.style.fontStyle = 'italic';
            } else if (!field.textContent || field.textContent.includes('Loading')) {
                field.textContent = '-';
                field.style.color = '';
                field.style.fontStyle = '';
            }
        }
    });
}

function hideModal() {
    const modal = document.getElementById('guestModal');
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
        
        const confirmBtn = document.getElementById('confirmGuestBtn');
        if (confirmBtn) {
            confirmBtn.style.display = 'block';
            confirmBtn.disabled = false;
            confirmBtn.innerHTML = 'Konfirmasi Tamu';
            confirmBtn.style.opacity = '1';
        }
    }, 300);
}

let currentDeleteGuestId = null;

function deleteGuest(guestId) {
    currentDeleteGuestId = guestId;
    
    const guestRow = document.querySelector(`[data-guest-id="${guestId}"]`);
    const guestName = guestRow ? guestRow.querySelector('.guest-name').textContent : 'Unknown';
    
    showDeleteModal(guestName);
}

function showDeleteModal(guestName) {
    const modal = document.getElementById('deleteModal');
    const guestNameSpan = document.getElementById('deleteGuestName');
    
    if (!modal) {
        console.error('Delete modal not found');
        showNotification('Modal konfirmasi hapus tidak ditemukan', 'error');
        return;
    }
    
    if (guestNameSpan) {
        guestNameSpan.textContent = guestName;
    }
    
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

function hideDeleteModal() {
    const modal = document.getElementById('deleteModal');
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
        
        currentDeleteGuestId = null;
    }, 300);
}

function confirmDelete() {
    if (!currentDeleteGuestId) {
        showNotification('ID tamu tidak ditemukan', 'error');
        return;
    }
    
    const confirmBtn = document.getElementById('confirmDeleteBtn');
    const originalText = confirmBtn.textContent;
    
    confirmBtn.disabled = true;
    confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menghapus...';
    confirmBtn.style.opacity = '0.7';
    
    const formData = new FormData();
    formData.append('action', 'delete_guest');
    formData.append('guest_id', currentDeleteGuestId);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(data.message, 'success');
            hideDeleteModal();
            
            const guestRow = document.querySelector(`[data-guest-id="${currentDeleteGuestId}"]`);
            if (guestRow) {
                guestRow.style.transition = 'all 0.3s ease';
                guestRow.style.transform = 'translateX(-100%)';
                guestRow.style.opacity = '0';
                
                setTimeout(() => {
                    guestRow.remove();
                    
                    const remainingRows = document.querySelectorAll('.guest-row');
                    if (remainingRows.length === 0) {
                        location.reload();
                    }
                }, 300);
            } else {
                setTimeout(() => {
                    location.reload();
                }, 1000);
            }
        } else {
            showNotification('Error: ' + data.message, 'error');
        }
        
        confirmBtn.disabled = false;
        confirmBtn.textContent = originalText;
        confirmBtn.style.opacity = '1';
    })
    .catch(error => {
        console.error('Error deleting guest:', error);
        showNotification('Gagal menghapus data tamu', 'error');
        
        confirmBtn.disabled = false;
        confirmBtn.textContent = originalText;
        confirmBtn.style.opacity = '1';
    });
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