let currentGuestId = null;

function initializeNavigationButtons() {
    const adminBtn = document.getElementById('adminBtn');
    if (adminBtn) {
        adminBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleNavigation(this, 'dashboardadmin.php');
        });
    }

    const satpamdepanBtn = document.getElementById('satpamDepanBtn');
    if (satpamdepanBtn) {
        satpamdepanBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleNavigation(this, 'satpamdepan.php');
        });
    }

    const satpamlobiBtn = document.getElementById('satpamLobiBtn');
    if (satpamlobiBtn) {
        satpamlobiBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleNavigation(this, 'satpamlobi.php');
        });
    }

    const unitK3Btn = document.getElementById('unitK3Btn');
    if (unitK3Btn) {
        unitK3Btn.addEventListener('click', function(e) {
            e.preventDefault();
            handleNavigation(this, 'unitk3.php');
        });
    }

    const cekStockBtn = document.getElementById('cekStockBtn');
    if (cekStockBtn) {
        cekStockBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleNavigation(this, 'cekstockapdadmin.php');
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

function handleNavigation(button, targetUrl) {
    const originalText = button.querySelector('span').textContent;
    const icon = button.querySelector('i');
    const originalIconClass = icon.className;
    
    button.disabled = true;
    icon.className = 'fas fa-spinner fa-spin';
    button.querySelector('span').textContent = 'Loading...';
    button.style.opacity = '0.7';
    
    showNotification('Mengalihkan ke halaman ' + originalText + '...', 'info');
    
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
    
    showNotification('Memperbarui data rekap tamu...', 'info');
    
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

function initializeDetailModal() {
    const modal = document.getElementById('detailModal');
    const closeModalBtn = document.getElementById('closeDetailModal');
    const closeModalFooterBtn = document.getElementById('closeDetailModalBtn');
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideDetailModal();
        });
    }
    
    if (closeModalFooterBtn) {
        closeModalFooterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideDetailModal();
        });
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                hideDetailModal();
            }
        });
    }
}

function initializeEditModal() {
    const modal = document.getElementById('editModal');
    const closeModalBtn = document.getElementById('closeEditModal');
    const closeModalFooterBtn = document.getElementById('closeEditModalBtn');
    const saveGuestBtn = document.getElementById('saveGuestBtn');
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideEditModal();
        });
    }
    
    if (closeModalFooterBtn) {
        closeModalFooterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideEditModal();
        });
    }
    
    if (saveGuestBtn) {
        saveGuestBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            saveGuest();
        });
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                hideEditModal();
            }
        });
    }
}

function viewGuestDetail(guestId) {
    if (!guestId) {
        showNotification('ID tamu tidak valid', 'error');
        return;
    }
    
    currentGuestId = guestId;
    showDetailModal();
    
    const formData = new FormData();
    formData.append('action', 'get_guest_detail');
    formData.append('guest_id', guestId);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            populateDetailModal(data.data);
        } else {
            showNotification('Error: ' + data.message, 'error');
            hideDetailModal();
        }
    })
    .catch(error => {
        console.error('Error loading guest detail:', error);
        showNotification('Gagal mengambil detail tamu', 'error');
        hideDetailModal();
    });
}

function showDetailModal() {
    const modal = document.getElementById('detailModal');
    if (!modal) {
        showNotification('Modal tidak ditemukan', 'error');
        return;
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

function hideDetailModal() {
    const modal = document.getElementById('detailModal');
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
        
        currentGuestId = null;
    }, 300);
}

function populateDetailModal(data) {
    const fields = {
        'detailNama': data.Nama || '-',
        'detailNIK': data.No_NIK || '-',
        'detailTempat': data.Tempat || '-',
        'detailTanggalLahir': data.formatted_birth_date || '-',
        'detailJenisKelamin': data.Jenis_Kelamin || '-',
        'detailAlamat': data.Alamat || '-',
        'detailTelepon': data.No_Telepon || '-',
        'detailInstansi': data.Instansi || '-',
        'detailTanggalKunjungan': data.formatted_date || '-',
        'detailKeterangan': data.Keterangan_kunjungan || '-',
        'detailWaktuMasuk': data.Waktu_Masuk || '-',
        'detailWaktuKeluar': data.Waktu_Keluar || '-',
        'detailJaminanMasuk': data.Jaminan_Masuk || '-',
        'detailLanyard': data.lanyard_display || '-',
        'detailLanyardStatus': data.lanyard_status_display || '-',
        'detailKonfirmasi': data.konfirmasi_display || '-',
        'detailKonfirmasiK3': data.konfirmasi_k3_display || '-',
        'detailKeteranganKonfirmasiK3': data.keterangan_konfirmasi_k3 || '-',
        'detailKonfirmasiK3By': data.konfirmasi_k3_by_name || '-',
        'detailPembimbing': data.pembimbing_nama || '-'
    };
    
    Object.keys(fields).forEach(fieldId => {
        const element = document.getElementById(fieldId);
        if (element) {
            element.textContent = fields[fieldId];
        }
    });
}

function editGuest(guestId) {
    if (!guestId) {
        showNotification('ID tamu tidak valid', 'error');
        return;
    }
    
    currentGuestId = guestId;
    showEditModal();
    
    const formData = new FormData();
    formData.append('action', 'get_guest_detail');
    formData.append('guest_id', guestId);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            populateEditModal(data.data);
        } else {
            showNotification('Error: ' + data.message, 'error');
            hideEditModal();
        }
    })
    .catch(error => {
        console.error('Error loading guest data:', error);
        showNotification('Gagal mengambil data tamu', 'error');
        hideEditModal();
    });
}

function showEditModal() {
    const modal = document.getElementById('editModal');
    if (!modal) {
        showNotification('Modal tidak ditemukan', 'error');
        return;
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
    
    setTimeout(() => {
        const editNamaInput = document.getElementById('editNama');
        if (editNamaInput) {
            editNamaInput.focus();
        }
    }, 300);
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
        
        currentGuestId = null;
        resetEditForm();
    }, 300);
}

function populateEditModal(data) {
    document.getElementById('editGuestId').value = data.Id_Tamu || '';
    document.getElementById('editNama').value = data.Nama || '';
    document.getElementById('editNIK').value = data.No_NIK || '';
    document.getElementById('editTempat').value = data.Tempat || '';
    document.getElementById('editTanggalLahir').value = data.Tanggal_Lahir || '';
    document.getElementById('editJenisKelamin').value = data.Jenis_Kelamin || '';
    document.getElementById('editAlamat').value = data.Alamat || '';
    document.getElementById('editTelepon').value = data.No_Telepon || '';
    document.getElementById('editInstansi').value = data.Instansi || '';
}

function resetEditForm() {
    const form = document.getElementById('editGuestForm');
    if (form) {
        form.reset();
    }
    
    const guestIdInput = document.getElementById('editGuestId');
    if (guestIdInput) {
        guestIdInput.value = '';
    }
}

function saveGuest() {
    const nama = document.getElementById('editNama').value.trim();
    const nik = document.getElementById('editNIK').value.trim();
    const tempat = document.getElementById('editTempat').value.trim();
    const tanggalLahir = document.getElementById('editTanggalLahir').value;
    const jenisKelamin = document.getElementById('editJenisKelamin').value;
    const alamat = document.getElementById('editAlamat').value.trim();
    const telepon = document.getElementById('editTelepon').value.trim();
    const instansi = document.getElementById('editInstansi').value.trim();
    const guestId = document.getElementById('editGuestId').value;
    
    if (!nama) {
        showNotification('Nama harus diisi', 'warning');
        document.getElementById('editNama').focus();
        return;
    }
    
    if (!nik) {
        showNotification('No. NIK harus diisi', 'warning');
        document.getElementById('editNIK').focus();
        return;
    }
    
    if (!tempat) {
        showNotification('Tempat lahir harus diisi', 'warning');
        document.getElementById('editTempat').focus();
        return;
    }
    
    if (!tanggalLahir) {
        showNotification('Tanggal lahir harus diisi', 'warning');
        document.getElementById('editTanggalLahir').focus();
        return;
    }
    
    if (!jenisKelamin) {
        showNotification('Jenis kelamin harus dipilih', 'warning');
        document.getElementById('editJenisKelamin').focus();
        return;
    }
    
    if (!alamat) {
        showNotification('Alamat harus diisi', 'warning');
        document.getElementById('editAlamat').focus();
        return;
    }
    
    if (!telepon) {
        showNotification('No. telepon harus diisi', 'warning');
        document.getElementById('editTelepon').focus();
        return;
    }
    
    if (!instansi) {
        showNotification('Instansi harus diisi', 'warning');
        document.getElementById('editInstansi').focus();
        return;
    }
    
    const saveBtn = document.getElementById('saveGuestBtn');
    const originalText = saveBtn.textContent;
    
    saveBtn.disabled = true;
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menyimpan...';
    saveBtn.style.opacity = '0.7';
    
    const formData = new FormData();
    formData.append('action', 'update_guest');
    formData.append('guest_id', guestId);
    formData.append('nama', nama);
    formData.append('no_nik', nik);
    formData.append('tempat', tempat);
    formData.append('tanggal_lahir', tanggalLahir);
    formData.append('jenis_kelamin', jenisKelamin);
    formData.append('alamat', alamat);
    formData.append('no_telepon', telepon);
    formData.append('instansi', instansi);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(data.message, 'success');
            hideEditModal();
            
            setTimeout(() => {
                location.reload();
            }, 1000);
        } else {
            showNotification('Error: ' + data.message, 'error');
            
            saveBtn.disabled = false;
            saveBtn.textContent = originalText;
            saveBtn.style.opacity = '1';
        }
    })
    .catch(error => {
        console.error('Error saving guest:', error);
        showNotification('Gagal menyimpan data tamu', 'error');
        
        saveBtn.disabled = false;
        saveBtn.textContent = originalText;
        saveBtn.style.opacity = '1';
    });
}

function deleteGuest(guestId, guestName) {
    if (!guestId) {
        showNotification('ID tamu tidak valid', 'error');
        return;
    }
    
    if (!confirm('Apakah Anda yakin ingin menghapus data tamu "' + guestName + '"?')) {
        return;
    }
    
    showNotification('Menghapus data tamu...', 'info');
    
    const formData = new FormData();
    formData.append('action', 'delete_guest');
    formData.append('guest_id', guestId);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(data.message, 'success');
            
            const guestRow = document.querySelector('[data-guest-id="' + guestId + '"]');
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
            } else {
                setTimeout(() => {
                    location.reload();
                }, 1000);
            }
        } else {
            showNotification('Error: ' + data.message, 'error');
        }
    })
    .catch(error => {
        console.error('Error deleting guest:', error);
        showNotification('Gagal menghapus data tamu', 'error');
    });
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
            const guestPhone = row.querySelector('.guest-phone').textContent.toLowerCase();
            const guestInstansi = row.querySelector('.guest-instansi').textContent.toLowerCase();
            
            if (guestName.includes(searchTerm) || guestPhone.includes(searchTerm) || guestInstansi.includes(searchTerm)) {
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
        noResultsDiv.innerHTML = '<i class="fas fa-search"></i>' +
            '<h3>Tidak ada hasil ditemukan</h3>' +
            '<p>Tidak ditemukan tamu dengan kata kunci "' + searchTerm + '"</p>';
        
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

function initializeFilterFunctionality() {
    const filterSelect = document.getElementById('filterSelect');
    if (!filterSelect) return;
    
    filterSelect.addEventListener('change', function() {
        const selectedFilter = this.value;
        const currentUrl = new URL(window.location.href);
        
        if (selectedFilter === 'all') {
            currentUrl.searchParams.delete('filter');
        } else {
            currentUrl.searchParams.set('filter', selectedFilter);
        }
        
        showNotification('Menerapkan filter: ' + this.options[this.selectedIndex].text, 'info');
        
        setTimeout(() => {
            window.location.href = currentUrl.toString();
        }, 500);
    });
}

function initializeExportFunctionality() {
    const exportBtn = document.getElementById('exportBtn');
    const exportDropdown = document.getElementById('exportDropdown');
    
    if (exportBtn && exportDropdown) {
        exportBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleExportDropdown();
        });
        
        document.addEventListener('click', function(e) {
            if (!exportBtn.contains(e.target) && !exportDropdown.contains(e.target)) {
                hideExportDropdown();
            }
        });
        
        const exportOptions = document.querySelectorAll('.export-option');
        exportOptions.forEach(option => {
            option.addEventListener('click', function(e) {
                e.preventDefault();
                const format = this.getAttribute('data-format');
                handleExport(format);
                hideExportDropdown();
            });
        });
    }
}

function toggleExportDropdown() {
    const exportDropdown = document.getElementById('exportDropdown');
    if (exportDropdown.classList.contains('show')) {
        hideExportDropdown();
    } else {
        showExportDropdown();
    }
}

function showExportDropdown() {
    const exportDropdown = document.getElementById('exportDropdown');
    exportDropdown.classList.add('show');
    exportDropdown.style.opacity = '1';
    exportDropdown.style.visibility = 'visible';
    exportDropdown.style.transform = 'translateY(0)';
    exportDropdown.style.pointerEvents = 'auto';
}

function hideExportDropdown() {
    const exportDropdown = document.getElementById('exportDropdown');
    exportDropdown.classList.remove('show');
    exportDropdown.style.opacity = '0';
    exportDropdown.style.visibility = 'hidden';
    exportDropdown.style.transform = 'translateY(-10px)';
    exportDropdown.style.pointerEvents = 'none';
}

function handleExport(format) {
    const filterSelect = document.getElementById('filterSelect');
    const currentFilter = filterSelect ? filterSelect.value : 'all';
    
    const exportBtn = document.getElementById('exportBtn');
    const originalText = exportBtn.innerHTML;
    
    exportBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Mengexport...</span>';
    exportBtn.disabled = true;
    exportBtn.style.opacity = '0.7';
    
    showNotification('Memproses export data ke format ' + format.toUpperCase() + '...', 'info');
    
    const formData = new FormData();
    formData.append('action', 'export_data');
    formData.append('filter', currentFilter);
    formData.append('format', format);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            if (format === 'pdf') {
                generatePDF(data.data, data.filter);
            } else if (format === 'excel') {
                generateExcel(data.data, data.filter);
            }
            
            showNotification('Export berhasil!', 'success');
        } else {
            showNotification('Error: ' + data.message, 'error');
        }
        
        exportBtn.innerHTML = originalText;
        exportBtn.disabled = false;
        exportBtn.style.opacity = '1';
    })
    .catch(error => {
        console.error('Error exporting data:', error);
        showNotification('Gagal mengexport data', 'error');
        
        exportBtn.innerHTML = originalText;
        exportBtn.disabled = false;
        exportBtn.style.opacity = '1';
    });
}

function generatePDF(data, filter) {
    const filterText = getFilterText(filter);
    
    let htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>Laporan Rekap Data Tamu</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .header h1 { color: #0284c7; margin-bottom: 10px; }
            .header p { margin: 5px 0; color: #666; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #0284c7; color: white; font-weight: bold; }
            tr:nth-child(even) { background-color: #f9f9f9; }
            .total { margin-top: 20px; font-weight: bold; color: #0284c7; }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>LAPORAN REKAP DATA TAMU</h1>
            <h2>PLN INDONESIA POWER</h2>
            <p><strong>Filter:</strong> ${filterText}</p>
            <p><strong>Tanggal Cetak:</strong> ${new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <p><strong>Waktu:</strong> ${new Date().toLocaleTimeString('id-ID')}</p>
        </div>
        
        <table>
            <thead>
                <tr>
                    <th>No</th>
                    <th>Nama Lengkap</th>
                    <th>NIK</th>
                    <th>Jenis Kelamin</th>
                    <th>No Telepon</th>
                    <th>Instansi</th>
                    <th>Alamat</th>
                    <th>Tanggal Kunjungan</th>
                    <th>Waktu Masuk</th>
                    <th>Waktu Keluar</th>
                    <th>Keterangan</th>
                </tr>
            </thead>
            <tbody>`;
    
    data.forEach((guest, index) => {
        htmlContent += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${guest.Nama || '-'}</td>
                    <td>${guest.No_NIK || '-'}</td>
                    <td>${guest.Jenis_Kelamin || '-'}</td>
                    <td>${guest.No_Telepon || '-'}</td>
                    <td>${guest.Instansi || '-'}</td>
                    <td>${guest.Alamat || '-'}</td>
                    <td>${guest.Tanggal_Kunjungan || '-'}</td>
                    <td>${guest.Waktu_Masuk || '-'}</td>
                    <td>${guest.Waktu_Keluar || '-'}</td>
                    <td>${guest.Keterangan_kunjungan || '-'}</td>
                </tr>`;
    });
    
    htmlContent += `
            </tbody>
        </table>
        
        <div class="total">
            <p>Total Data: ${data.length} tamu</p>
        </div>
        
        <script>
            window.onload = function() {
                window.print();
            };
        </script>
    </body>
    </html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const printWindow = window.open(url, '_blank');
    
    printWindow.onload = function() {
        setTimeout(() => {
            printWindow.print();
            printWindow.close();
            window.URL.revokeObjectURL(url);
        }, 500);
    };
}

function generateExcel(data, filter) {
    const filterText = getFilterText(filter);
    const timestamp = new Date().toLocaleDateString('id-ID');
    const timeNow = new Date().toLocaleTimeString('id-ID');
    
    let csvContent = '\uFEFF';
    csvContent += `LAPORAN REKAP DATA TAMU PLN INDONESIA POWER\n`;
    csvContent += `Filter: ${filterText}\n`;
    csvContent += `Tanggal: ${timestamp}\n`;
    csvContent += `Waktu: ${timeNow}\n`;
    csvContent += `Total Data: ${data.length} tamu\n\n`;
    
    const headers = [
        'No',
        'Nama Lengkap', 
        'NIK',
        'Jenis Kelamin',
        'No Telepon',
        'Instansi',
        'Alamat',
        'Tanggal Kunjungan',
        'Waktu Masuk',
        'Waktu Keluar',
        'Keterangan'
    ];
    
    csvContent += headers.join(',') + '\n';
    
    data.forEach((guest, index) => {
        const row = [
            index + 1,
            `"${(guest.Nama || '').replace(/"/g, '""')}"`,
            `"${(guest.No_NIK || '').replace(/"/g, '""')}"`,
            `"${(guest.Jenis_Kelamin || '').replace(/"/g, '""')}"`,
            `"${(guest.No_Telepon || '').replace(/"/g, '""')}"`,
            `"${(guest.Instansi || '').replace(/"/g, '""')}"`,
            `"${(guest.Alamat || '').replace(/"/g, '""')}"`,
            `"${(guest.Tanggal_Kunjungan || '').replace(/"/g, '""')}"`,
            `"${(guest.Waktu_Masuk || '').replace(/"/g, '""')}"`,
            `"${(guest.Waktu_Keluar || '').replace(/"/g, '""')}"`,
            `"${(guest.Keterangan_kunjungan || '').replace(/"/g, '""')}"`
        ];
        csvContent += row.join(',') + '\n';
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.style.display = 'none';
    link.href = url;
    link.download = `Rekap_Data_Tamu_${filter}_${new Date().toISOString().split('T')[0]}.csv`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    showNotification('File Excel berhasil didownload!', 'success');
}

function getFilterText(filter) {
    switch(filter) {
        case 'week': return 'Minggu Ini';
        case 'month': return 'Bulan Ini';
        case 'year': return 'Tahun Ini';
        default: return 'Semua Data';
    }
}

function initializeInteractiveButtons() {
    const interactiveButtons = document.querySelectorAll('.btn.interactive');
    interactiveButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = 'width: ' + size + 'px; height: ' + size + 'px; left: ' + x + 'px; top: ' + y + 'px; position: absolute; background: rgba(2, 132, 199, 0.3); border-radius: 50%; transform: scale(0); animation: ripple 0.6s ease-out; pointer-events: none; z-index: 1;';
            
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
}

function initializeTableInteractions() {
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

    const detailButtons = document.querySelectorAll('.detail-btn');
    const editButtons = document.querySelectorAll('.edit-btn');
    const deleteButtons = document.querySelectorAll('.delete-btn');
    
    detailButtons.forEach(button => {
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
    
    deleteButtons.forEach(button => {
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
}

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
        
        shape.style.animation = 'float ' + animationDuration + 's ease-in-out infinite';
        shape.style.animationDelay = animationDelay + 's';
    });
    
    const handleParallax = debounce(() => {
        const scrollY = window.pageYOffset;
        
        bgShapes.forEach((shape, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrollY * speed);
            shape.style.transform = 'translateY(' + yPos + 'px)';
        });
    }, 16);
    
    window.addEventListener('scroll', handleHeaderScroll);
    window.addEventListener('scroll', handleParallax);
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
        
        hideExportDropdown();
        
        const detailModal = document.getElementById('detailModal');
        if (detailModal && detailModal.classList.contains('show')) {
            hideDetailModal();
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

function showNotification(message, type) {
    type = type || 'info';
    
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = 'notification notification-' + type;
    
    let iconClass = 'fa-info-circle';
    if (type === 'success') iconClass = 'fa-check-circle';
    if (type === 'error') iconClass = 'fa-exclamation-circle';
    if (type === 'warning') iconClass = 'fa-exclamation-triangle';
    
    notification.innerHTML = '<div class="notification-content">' +
        '<i class="fas ' + iconClass + '"></i>' +
        '<span>' + message + '</span>' +
        '<button class="notification-close" onclick="this.parentElement.parentElement.remove()">' +
        '<i class="fas fa-times"></i>' +
        '</button>' +
        '</div>';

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

function debounce(func, wait) {
    let timeout;
    return function executedFunction() {
        const args = Array.prototype.slice.call(arguments);
        const later = function() {
            clearTimeout(timeout);
            func.apply(null, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

window.addEventListener('resize', debounce(function() {
    const menu = document.querySelector('.menu');
    if (window.innerWidth > 768) {
        if (menu) menu.classList.remove('active');
    }
    
    const tableContainer = document.querySelector('.table-container');
    const table = document.querySelector('.guests-table');
    
    if (tableContainer && table) {
        if (window.innerWidth < 768) {
            tableContainer.style.overflowX = 'auto';
            table.style.minWidth = '800px';
        } else {
            tableContainer.style.overflowX = 'visible';
            table.style.minWidth = 'auto';
        }
    }
}, 250));

let autoRefreshInterval;

function startAutoRefresh() {
    autoRefreshInterval = setInterval(function() {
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

function cleanupEventListeners() {
    stopAutoRefresh();
}

window.addEventListener('beforeunload', cleanupEventListeners);

window.viewGuestDetail = viewGuestDetail;
window.editGuest = editGuest;
window.deleteGuest = deleteGuest;

document.addEventListener('DOMContentLoaded', function() {
    document.body.style.opacity = '1';
    initializeSearchFunctionality();
    initializeFilterFunctionality();
    initializeExportFunctionality();
    initializeScrollEffects();
    initializeNavigationButtons();
    initializeDetailModal();
    initializeEditModal();
    initializeInteractiveButtons();
    initializeTableInteractions();
    startAutoRefresh();
    
    try {
        const animateElements = document.querySelectorAll('.sidebar, .content, .table-container');
        animateElements.forEach(function(el) {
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
            const elements = document.querySelectorAll('.sidebar, .content');
            elements.forEach(function(el) {
                if (el) {
                    el.style.opacity = '1';
                    el.style.transform = 'none';
                }
            });
        }
    }, 100);
});

console.log('PLN Indonesia Power - SITAMA Rekap Data Tamu');
console.log('Rekap Data Tamu Management Dashboard - Ready!');
console.log('All functionality loaded successfully!');