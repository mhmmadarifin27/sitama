let currentK3Id = null;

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

    const cekStockBtn = document.getElementById('cekStockBtn');
    if (cekStockBtn) {
        cekStockBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleNavigation(this, 'cekstockapdadmin.php');
        });
    }

    const rekapdataBtn = document.getElementById('rekapDataTamuBtn');
    if (rekapdataBtn) {
        rekapdataBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleNavigation(this, 'rekapdatatamu.php');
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
    
    showNotification('Memperbarui data Unit K3...', 'info');
    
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

function initializeK3Modal() {
    const modal = document.getElementById('k3Modal');
    const closeModalBtn = document.getElementById('closeModal');
    const closeModalFooterBtn = document.getElementById('closeModalBtn');
    const saveK3Btn = document.getElementById('saveK3Btn');
    const addK3Btn = document.getElementById('addK3Btn');
    
    if (addK3Btn) {
        addK3Btn.addEventListener('click', function(e) {
            e.preventDefault();
            openK3Modal();
        });
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideK3Modal();
        });
    }
    
    if (closeModalFooterBtn) {
        closeModalFooterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideK3Modal();
        });
    }
    
    if (saveK3Btn) {
        saveK3Btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            saveK3();
        });
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                hideK3Modal();
            }
        });
    }
}

function openK3Modal(mode, k3Id) {
    mode = mode || 'add';
    k3Id = k3Id || null;
    
    const modal = document.getElementById('k3Modal');
    const modalTitle = document.getElementById('modalTitle');
    
    if (!modal) {
        showNotification('Modal tidak ditemukan', 'error');
        return;
    }
    
    currentK3Id = k3Id;
    
    if (mode === 'edit') {
        modalTitle.textContent = 'Edit Anggota Unit K3';
        loadK3Data(k3Id);
    } else {
        modalTitle.textContent = 'Tambah Anggota Unit K3 Baru';
        resetK3Form();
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
        const namaK3Input = document.getElementById('namaK3');
        if (namaK3Input) {
            namaK3Input.focus();
        }
    }, 300);
}

function hideK3Modal() {
    const modal = document.getElementById('k3Modal');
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
        
        currentK3Id = null;
        resetK3Form();
    }, 300);
}

function resetK3Form() {
    const form = document.getElementById('k3Form');
    if (form) {
        form.reset();
    }
    
    const k3IdInput = document.getElementById('k3Id');
    if (k3IdInput) {
        k3IdInput.value = '';
    }
}

function loadK3Data(k3Id) {
    if (!k3Id) return;
    
    setK3FormLoading(true);
    
    const formData = new FormData();
    formData.append('action', 'get_k3');
    formData.append('id_user', k3Id);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            populateK3Form(data.data);
        } else {
            showNotification('Error: ' + data.message, 'error');
            hideK3Modal();
        }
        setK3FormLoading(false);
    })
    .catch(error => {
        console.error('Error loading K3 data:', error);
        showNotification('Gagal mengambil data anggota K3', 'error');
        setK3FormLoading(false);
        hideK3Modal();
    });
}

function setK3FormLoading(loading) {
    const inputs = ['namaK3', 'usernameK3', 'passwordK3'];
    
    inputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.disabled = loading;
            if (loading) {
                input.style.opacity = '0.6';
                if (input.tagName === 'INPUT') {
                    input.placeholder = 'Loading...';
                }
            } else {
                input.style.opacity = '1';
                if (input.tagName === 'INPUT') {
                    if (input.id === 'namaK3') {
                        input.placeholder = 'Masukkan nama...';
                    } else if (input.id === 'usernameK3') {
                        input.placeholder = 'Masukkan username...';
                    } else if (input.id === 'passwordK3') {
                        input.placeholder = 'Masukkan password...';
                    }
                }
            }
        }
    });
}

function populateK3Form(data) {
    const k3IdInput = document.getElementById('k3Id');
    const namaK3Input = document.getElementById('namaK3');
    const usernameK3Input = document.getElementById('usernameK3');
    const passwordK3Input = document.getElementById('passwordK3');
    
    if (k3IdInput) k3IdInput.value = data.Id_User || '';
    if (namaK3Input) namaK3Input.value = data.Nama || '';
    if (usernameK3Input) usernameK3Input.value = data.Username || '';
    if (passwordK3Input) passwordK3Input.value = data.Password || '';
}

function saveK3() {
    const namaK3 = document.getElementById('namaK3').value.trim();
    const usernameK3 = document.getElementById('usernameK3').value.trim();
    const passwordK3 = document.getElementById('passwordK3').value.trim();
    const k3Id = document.getElementById('k3Id').value;
    
    if (!namaK3) {
        showNotification('Nama harus diisi', 'warning');
        document.getElementById('namaK3').focus();
        return;
    }
    
    if (!usernameK3) {
        showNotification('Username harus diisi', 'warning');
        document.getElementById('usernameK3').focus();
        return;
    }
    
    if (!passwordK3) {
        showNotification('Password harus diisi', 'warning');
        document.getElementById('passwordK3').focus();
        return;
    }
    
    const saveBtn = document.getElementById('saveK3Btn');
    const originalText = saveBtn.textContent;
    
    saveBtn.disabled = true;
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menyimpan...';
    saveBtn.style.opacity = '0.7';
    
    const formData = new FormData();
    formData.append('action', k3Id ? 'update_k3' : 'add_k3');
    formData.append('nama', namaK3);
    formData.append('username', usernameK3);
    formData.append('password', passwordK3);
    if (k3Id) {
        formData.append('id_user', k3Id);
    }
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(data.message, 'success');
            hideK3Modal();
            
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
        console.error('Error saving K3:', error);
        showNotification('Gagal menyimpan data anggota K3', 'error');
        
        saveBtn.disabled = false;
        saveBtn.textContent = originalText;
        saveBtn.style.opacity = '1';
    });
}

function editK3(k3Id) {
    if (!k3Id) {
        showNotification('ID anggota K3 tidak valid', 'error');
        return;
    }
    
    openK3Modal('edit', k3Id);
}

function deleteK3(k3Id, namaK3) {
    if (!k3Id) {
        showNotification('ID anggota K3 tidak valid', 'error');
        return;
    }
    
    if (!confirm('Apakah Anda yakin ingin menghapus anggota K3 "' + namaK3 + '"?')) {
        return;
    }
    
    showNotification('Menghapus data anggota K3...', 'info');
    
    const formData = new FormData();
    formData.append('action', 'delete_k3');
    formData.append('id_user', k3Id);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(data.message, 'success');
            
            const k3Row = document.querySelector('[data-k3-id="' + k3Id + '"]');
            if (k3Row) {
                k3Row.style.transition = 'all 0.5s ease';
                k3Row.style.transform = 'translateX(100%)';
                k3Row.style.opacity = '0';
                
                setTimeout(() => {
                    k3Row.remove();
                    
                    const remainingRows = document.querySelectorAll('.apd-row');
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
        console.error('Error deleting K3:', error);
        showNotification('Gagal menghapus data anggota K3', 'error');
    });
}

function initializeSearchFunctionality() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        const tableRows = document.querySelectorAll('.apd-row');
        let visibleCount = 0;
        
        tableRows.forEach((row, index) => {
            const k3Name = row.querySelector('.apd-name').textContent.toLowerCase();
            
            if (k3Name.includes(searchTerm)) {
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
            '<p>Tidak ditemukan anggota K3 dengan nama "' + searchTerm + '"</p>';
        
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
    const tableRows = document.querySelectorAll('.apd-row');
    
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

    const editButtons = document.querySelectorAll('.edit-btn');
    const deleteButtons = document.querySelectorAll('.delete-btn');
    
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
        
        const modal = document.getElementById('k3Modal');
        if (modal && modal.classList.contains('show')) {
            hideK3Modal();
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
    const table = document.querySelector('.apd-table');
    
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

window.editK3 = editK3;
window.deleteK3 = deleteK3;

document.addEventListener('DOMContentLoaded', function() {
    document.body.style.opacity = '1';
    initializeSearchFunctionality();
    initializeScrollEffects();
    initializeNavigationButtons();
    initializeK3Modal();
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

console.log('PLN Indonesia Power - SITAMA Unit K3 Management');
console.log('Unit K3 Management Dashboard - Ready!');
console.log('All functionality loaded successfully!');