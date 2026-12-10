let apdList = [];
let currentApdCount = 1;
let currentActiveGuests = 0;
let guestCheckInterval;

function loadApdList() {
    const formData = new FormData();
    formData.append('action', 'get_apd_list');
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            apdList = data.data;
            updateApdSelects();
        } else {
            showNotification('Error loading APD list: ' + data.message, 'error');
            apdList = [];
        }
    })
    .catch(error => {
        console.error('Error loading APD list:', error);
        showNotification('Gagal memuat daftar APD', 'error');
        apdList = [];
    });
}

function checkGuestStatus() {
    const formData = new FormData();
    formData.append('action', 'check_guest_status');
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            const newActiveGuests = data.total_active_guests;
            
            if (currentActiveGuests !== newActiveGuests && currentActiveGuests !== 0) {
                showNotification('Ada perubahan data tamu. Memperbarui tampilan...', 'info');
                setTimeout(() => {
                    location.reload();
                }, 2000);
            }
            
            currentActiveGuests = newActiveGuests;
        }
    })
    .catch(error => {
        console.error('Error checking guest status:', error);
    });
}

function startGuestStatusCheck() {
    const guestRows = document.querySelectorAll('.guest-row');
    currentActiveGuests = guestRows.length;
    
    guestCheckInterval = setInterval(checkGuestStatus, 10000);
}

function stopGuestStatusCheck() {
    if (guestCheckInterval) {
        clearInterval(guestCheckInterval);
    }
}

function updateApdSelects() {
    const selects = document.querySelectorAll('.apd-select');
    selects.forEach(select => {
        const currentValue = select.value;
        select.innerHTML = '<option value="">Pilih APD</option>';
        
        const selectedApds = [];
        selects.forEach(otherSelect => {
            if (otherSelect !== select && otherSelect.value) {
                selectedApds.push(otherSelect.value);
            }
        });
        
        apdList.forEach(apd => {
            const option = document.createElement('option');
            option.value = apd.Id_APD;
            option.textContent = `${apd.Nama_APD} (Tersedia: ${apd.Jumlah_Tersedia})`;
            option.dataset.maxQty = apd.Jumlah_Tersedia;
            
            if (selectedApds.includes(apd.Id_APD.toString())) {
                option.disabled = true;
                option.style.color = '#999';
                option.textContent += ' (Sudah dipilih)';
            }
            
            select.appendChild(option);
        });
        
        if (currentValue) {
            select.value = currentValue;
        }
    });
}

function addApdItem() {
    const container = document.getElementById('apdRequestContainer');
    const newItem = document.createElement('div');
    newItem.className = 'apd-request-item';
    newItem.innerHTML = `
        <div class="k3-form-row">
            <div class="k3-form-col">
                <select name="apd_id[]" class="k3-form-select apd-select" required>
                    <option value="">Pilih APD</option>
                </select>
            </div>
            <div class="k3-form-col-small">
                <input type="number" name="apd_jumlah[]" class="k3-form-input" min="1" max="10" placeholder="Jumlah" required>
            </div>
            <div class="k3-form-col-btn">
                <button type="button" class="btn-remove-apd" onclick="removeApdItem(this)">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
    
    container.appendChild(newItem);
    currentApdCount++;
    
    updateApdSelects();
    updateRemoveButtons();
    
    newItem.style.opacity = '0';
    newItem.style.transform = 'translateY(-10px)';
    setTimeout(() => {
        newItem.style.transition = 'all 0.3s ease';
        newItem.style.opacity = '1';
        newItem.style.transform = 'translateY(0)';
    }, 50);
    
    setupApdQuantityValidation(newItem);
}

function removeApdItem(button) {
    const item = button.closest('.apd-request-item');
    const container = document.getElementById('apdRequestContainer');
    
    if (container.children.length > 1) {
        item.style.transition = 'all 0.3s ease';
        item.style.opacity = '0';
        item.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            item.remove();
            currentApdCount--;
            updateRemoveButtons();
            updateApdSelects();
        }, 300);
    } else {
        showNotification('Minimal harus ada satu APD', 'warning');
    }
}

function updateRemoveButtons() {
    const container = document.getElementById('apdRequestContainer');
    const removeButtons = container.querySelectorAll('.btn-remove-apd');
    
    removeButtons.forEach(button => {
        if (container.children.length > 1) {
            button.style.display = 'inline-flex';
        } else {
            button.style.display = 'none';
        }
    });
}

function setupApdQuantityValidation(container = document) {
    const apdSelects = container.querySelectorAll('.apd-select');
    
    apdSelects.forEach(select => {
        select.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            const quantityInput = this.closest('.k3-form-row').querySelector('input[name="apd_jumlah[]"]');
            
            if (selectedOption && selectedOption.dataset.maxQty) {
                const maxQty = parseInt(selectedOption.dataset.maxQty);
                quantityInput.max = maxQty;
                quantityInput.title = `Maksimal ${maxQty} unit tersedia`;
                
                if (quantityInput.value && parseInt(quantityInput.value) > maxQty) {
                    quantityInput.value = maxQty;
                    showNotification(`Jumlah disesuaikan dengan stok tersedia (${maxQty})`, 'warning');
                }
            }
            
            updateApdSelects();
        });
    });
    
    const quantityInputs = container.querySelectorAll('input[name="apd_jumlah[]"]');
    quantityInputs.forEach(input => {
        input.addEventListener('input', function() {
            const select = this.closest('.k3-form-row').querySelector('.apd-select');
            const selectedOption = select.options[select.selectedIndex];
            
            if (selectedOption && selectedOption.dataset.maxQty) {
                const maxQty = parseInt(selectedOption.dataset.maxQty);
                if (parseInt(this.value) > maxQty) {
                    this.value = maxQty;
                    showNotification(`Maksimal ${maxQty} unit tersedia untuk ${selectedOption.textContent.split(' (')[0]}`, 'warning');
                }
            }
        });
    });
}

function submitK3Request() {
    const modal = document.getElementById('k3RequestModal');
    const form = document.getElementById('k3RequestForm');
    const guestId = modal.dataset.guestId;
    
    if (!form || !guestId) {
        showNotification('Error: Form atau Guest ID tidak ditemukan', 'error');
        return;
    }
    
    const apdSelects = form.querySelectorAll('select[name="apd_id[]"]');
    const apdQuantities = form.querySelectorAll('input[name="apd_jumlah[]"]');
    const apdRequests = [];
    
    const selectedApdIds = [];
    
    for (let i = 0; i < apdSelects.length; i++) {
        const apdId = apdSelects[i].value;
        const quantity = parseInt(apdQuantities[i].value);
        
        if (apdId && quantity > 0) {
            if (selectedApdIds.includes(apdId)) {
                const apdName = apdSelects[i].options[apdSelects[i].selectedIndex].textContent.split(' (')[0];
                showNotification(`APD ${apdName} sudah dipilih sebelumnya. Silakan pilih APD yang berbeda.`, 'warning');
                return;
            }
            
            selectedApdIds.push(apdId);
            apdRequests.push({
                id_apd: apdId,
                jumlah: quantity
            });
        }
    }
    
    if (apdRequests.length === 0) {
        showNotification('Pilih minimal satu APD dengan jumlah yang valid', 'warning');
        return;
    }
    
    const permohonanPembimbing = form.permohonan_pembimbing.value;
    if (!permohonanPembimbing) {
        showNotification('Pilih permohonan pembimbing', 'warning');
        return;
    }
    
    const submitBtn = document.getElementById('submitK3Request');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
    
    const formData = new FormData();
    formData.append('action', 'submit_k3_request');
    formData.append('guest_id', guestId);
    formData.append('apd_requests', JSON.stringify(apdRequests));
    formData.append('permohonan_pembimbing', permohonanPembimbing);
    formData.append('keterangan', form.keterangan.value || '');
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification('Permohonan K3 berhasil dikirim', 'success');
            hideK3RequestModal();
            
            setTimeout(() => {
                location.reload();
            }, 1500);
            
        } else {
            showNotification('Error: ' + data.message, 'error');
        }
    })
    .catch(error => {
        console.error('Error submitting K3 request:', error);
        showNotification('Gagal mengirim permohonan K3', 'error');
    })
    .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    });
}

function updateLanyardStatus(guestId, status) {
    const formData = new FormData();
    formData.append('action', 'update_lanyard_status');
    formData.append('guest_id', guestId);
    formData.append('status', status);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(data.message, 'success');
            
            if (data.should_reload) {
                setTimeout(() => {
                    location.reload();
                }, 1500);
            } else {
                const guestRow = document.querySelector(`[data-guest-id="${guestId}"]`);
                if (guestRow) {
                    handleK3RequestVisibilityAfterUpdate(guestRow, status);
                }
            }
            
        } else {
            showNotification('Error updating lanyard status: ' + data.message, 'error');
            setTimeout(() => {
                location.reload();
            }, 1500);
        }
    })
    .catch(error => {
        console.error('Error updating lanyard status:', error);
        showNotification('Gagal memperbarui status lanyard', 'error');
        setTimeout(() => {
            location.reload();
        }, 1500);
    });
}

function updateK3Konfirmasi(guestId, status) {
    const formData = new FormData();
    formData.append('action', 'update_k3_konfirmasi');
    formData.append('guest_id', guestId);
    formData.append('status', status);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(data.message, 'success');
            setTimeout(() => {
                location.reload();
            }, 1500);
        } else {
            showNotification('Error updating K3 konfirmasi: ' + data.message, 'error');
            setTimeout(() => {
                location.reload();
            }, 1500);
        }
    })
    .catch(error => {
        console.error('Error updating K3 konfirmasi:', error);
        showNotification('Gagal memperbarui konfirmasi K3', 'error');
        setTimeout(() => {
            location.reload();
        }, 1500);
    });
}

function handleK3RequestVisibilityAfterUpdate(guestRow, color) {
    const k3Cell = guestRow.querySelector('.k3-request-cell');
    const tableHeader = document.querySelector('.guests-table thead tr');
    let existingK3Header = tableHeader.querySelector('.k3-header');
    
    if (color === 'yellow' || color === 'red') {
        if (!existingK3Header) {
            const k3Header = document.createElement('th');
            k3Header.className = 'k3-header show';
            k3Header.textContent = 'Status K3';
            
            const actionHeader = tableHeader.querySelector('th:last-child');
            tableHeader.insertBefore(k3Header, actionHeader);
        } else if (!existingK3Header.classList.contains('show')) {
            existingK3Header.classList.add('show');
        }
        
        if (k3Cell) {
            k3Cell.classList.add('show');
            k3Cell.innerHTML = `
                <button class="k3-request-btn" onclick="showK3RequestModal(${guestRow.dataset.guestId})">
                    <i class="fas fa-hard-hat"></i>
                    Input Permohonan
                </button>
            `;
        }
    } else if (color === 'green') {
        if (k3Cell) {
            k3Cell.classList.remove('show');
            k3Cell.innerHTML = '';
        }
        
        const visibleK3Cells = document.querySelectorAll('.k3-request-cell.show');
        if (visibleK3Cells.length === 0 && existingK3Header) {
            existingK3Header.classList.remove('show');
            setTimeout(() => {
                if (existingK3Header && existingK3Header.parentNode) {
                    existingK3Header.remove();
                }
            }, 300);
        }
    }
}

function showK3RequestModal(guestId) {
    const modal = document.getElementById('k3RequestModal');
    
    if (!modal) {
        console.error('K3 Request Modal not found');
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
    
    modal.dataset.guestId = guestId;
    
    const form = modal.querySelector('#k3RequestForm');
    if (form) {
        form.reset();
    }
    
    const container = document.getElementById('apdRequestContainer');
    container.innerHTML = `
        <div class="apd-request-item">
            <div class="k3-form-row">
                <div class="k3-form-col">
                    <select name="apd_id[]" class="k3-form-select apd-select" required>
                        <option value="">Loading APD...</option>
                    </select>
                </div>
                <div class="k3-form-col-small">
                    <input type="number" name="apd_jumlah[]" class="k3-form-input" min="1" max="10" placeholder="Jumlah" required>
                </div>
                <div class="k3-form-col-btn">
                    <button type="button" class="btn-remove-apd" onclick="removeApdItem(this)" style="display: none;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    currentApdCount = 1;
    loadApdList();
    setupApdQuantityValidation();
}

function hideK3RequestModal() {
    const modal = document.getElementById('k3RequestModal');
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
    }, 300);
}

function showK3DetailModal(guestId) {
    const modal = document.getElementById('k3DetailModal');
    
    if (!modal) {
        console.error('K3 Detail Modal not found');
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
    
    setK3DetailLoading(true);
    
    const formData = new FormData();
    formData.append('action', 'get_k3_request_detail');
    formData.append('guest_id', guestId);
    
    fetch(window.location.href, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            populateK3Details(data.data);
        } else {
            showNotification('Error: ' + data.message, 'error');
            hideK3DetailModal();
        }
        setK3DetailLoading(false);
    })
    .catch(error => {
        console.error('Error fetching K3 details:', error);
        showNotification('Gagal mengambil detail K3', 'error');
        setK3DetailLoading(false);
        hideK3DetailModal();
    });
}

function setK3DetailLoading(loading) {
    const fields = [
        'k3DetailNama', 'k3DetailTanggal', 'k3DetailLanyard', 
        'k3DetailPembimbing', 'k3DetailStatus', 'k3DetailKeterangan', 'k3DetailKonfirmasiBy'
    ];
    
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            if (loading) {
                field.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
                field.style.color = '#9ca3af';
                field.style.fontStyle = 'italic';
            }
        }
    });
    
    const apdListContainer = document.getElementById('k3DetailApdList');
    if (apdListContainer) {
        if (loading) {
            apdListContainer.innerHTML = '<div style="text-align: center; color: #9ca3af; font-style: italic;"><i class="fas fa-spinner fa-spin"></i> Loading APD...</div>';
        }
    }
}

function populateK3Details(data) {
    const setFieldValue = (id, value) => {
        const field = document.getElementById(id);
        if (field) {
            field.textContent = value || '-';
            field.style.color = '';
            field.style.fontStyle = '';
        }
    };
    
    setFieldValue('k3DetailNama', data.kunjungan?.Nama);
    setFieldValue('k3DetailTanggal', data.kunjungan?.formatted_date);
    
    const lanyardColor = data.kunjungan?.Warna_Lanyard || 'Hijau';
    let lanyardText = '';
    switch(lanyardColor.toLowerCase()) {
        case 'hijau':
            lanyardText = 'Bebas Terbatas (Hijau)';
            break;
        case 'kuning':
            lanyardText = 'Terlarang (Kuning)';
            break;
        case 'merah':
            lanyardText = 'Tertutup (Merah)';
            break;
        default:
            lanyardText = 'Bebas Terbatas (Hijau)';
    }
    setFieldValue('k3DetailLanyard', lanyardText);
    
    setFieldValue('k3DetailPembimbing', data.permohonan_pembimbing || 'Tidak');
    setFieldValue('k3DetailKeterangan', data.keterangan_k3 || '-');
    
    let statusText = 'Belum Dikonfirmasi';
    if (data.k3_konfirmasi?.Status_Konfirmasi_K3) {
        switch(data.k3_konfirmasi.Status_Konfirmasi_K3.toLowerCase()) {
            case 'approved':
                statusText = 'Disetujui';
                break;
            case 'rejected':
                statusText = 'Ditolak';
                break;
            default:
                statusText = 'Belum Dikonfirmasi';
        }
    }
    setFieldValue('k3DetailStatus', statusText);
    
    setFieldValue('k3DetailKonfirmasiBy', data.k3_konfirmasi?.Konfirmasi_By || '-');
    
    const apdListContainer = document.getElementById('k3DetailApdList');
    if (apdListContainer) {
        if (data.apd_requests && data.apd_requests.length > 0) {
            let apdHtml = '';
            data.apd_requests.forEach(apd => {
                apdHtml += `
                    <div class="apd-list-item">
                        <span class="apd-name">${apd.Nama_APD}</span>
                        <span class="apd-quantity">${apd.Jumlah_Dipinjam} unit</span>
                    </div>
                `;
            });
            apdListContainer.innerHTML = apdHtml;
        } else {
            apdListContainer.innerHTML = '<div style="text-align: center; color: #64748b; font-style: italic;">Tidak ada peminjaman APD</div>';
        }
    }
}

function hideK3DetailModal() {
    const modal = document.getElementById('k3DetailModal');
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
    }, 300);
}

function initializeNavigationButtons() {
    const dashboardBtn = document.getElementById('dashboardBtn');
    if (dashboardBtn) {
        dashboardBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleNavigation(this, 'dashboardsatpamlobi.php');
        });
    }

    const permohonanKunjunganBtn = document.getElementById('permohonanKunjunganBtn');
    if (permohonanKunjunganBtn) {
        permohonanKunjunganBtn.addEventListener('click', function(e) {
            e.preventDefault();
            handleNavigation(this, 'permohonankunjunganlobi.php');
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

function showGuestDetail(guestId) {
    const modal = document.getElementById('guestModal');
    
    if (!modal) {
        console.error('Modal not found');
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
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        if (data.success) {
            populateGuestDetails(data.data);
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

function setModalLoading(loading) {
    const detailFields = [
        'detailNama', 'detailNIK', 'detailTempat', 'detailTanggalLahir',
        'detailJenisKelamin', 'detailAlamat', 'detailTelepon', 'detailInstansi',
        'detailTanggalKunjungan', 'detailKeterangan', 'detailWaktuMasuk',
        'detailWaktuKeluar', 'detailJaminanMasuk', 'detailLanyard', 'detailLanyardStatus', 
        'detailKonfirmasi', 'detailKonfirmasiBy', 'detailKonfirmasiK3', 'detailKonfirmasiK3By'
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

function populateGuestDetails(data) {
    console.log('Guest detail data:', data);
    console.log('Keterangan K3 data:', data.keterangan_konfirmasi_k3);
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
    setFieldValue('detailJenisKelamin', data.Jenis_Kelamin);
    setFieldValue('detailAlamat', data.Alamat);
    setFieldValue('detailTelepon', data.No_Telepon);
    setFieldValue('detailInstansi', data.Instansi);
    setFieldValue('detailTanggalKunjungan', data.formatted_date);
    setFieldValue('detailKeterangan', data.Keterangan_kunjungan);
    setFieldValue('detailWaktuMasuk', data.Waktu_Masuk);
    setFieldValue('detailWaktuKeluar', data.Waktu_Keluar);
    setFieldValue('detailJaminanMasuk', data.Jaminan_Masuk);
    setFieldValue('detailLanyard', data.lanyard_display);
    setFieldValue('detailLanyardStatus', data.lanyard_status_display);
    setFieldValue('detailKonfirmasi', data.konfirmasi_display);
    setFieldValue('detailKonfirmasiBy', data.konfirmasi_by_name || '-');
    setFieldValue('detailKonfirmasiK3', data.konfirmasi_k3_display);
    setFieldValue('detailPembimbing', data.pembimbing_nama || '-');
    setFieldValue('detailKeteranganKonfirmasiK3', data.keterangan_konfirmasi_k3 || '-');
    setFieldValue('detailKonfirmasiK3By', data.konfirmasi_k3_by_name || '-');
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
    }, 300);
}

function initializeModalEvents() {
    const modal = document.getElementById('guestModal');
    const closeModalBtn = document.getElementById('closeModal');
    const closeModalFooterBtn = document.getElementById('closeModalBtn');
    
    const k3Modal = document.getElementById('k3RequestModal');
    const closeK3ModalBtn = document.getElementById('closeK3Modal');
    const closeK3ModalFooterBtn = document.getElementById('closeK3ModalBtn');
    const submitK3RequestBtn = document.getElementById('submitK3Request');
    
    const k3DetailModal = document.getElementById('k3DetailModal');
    const closeK3DetailModalBtn = document.getElementById('closeK3DetailModal');
    const closeK3DetailModalFooterBtn = document.getElementById('closeK3DetailModalBtn');
    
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
    
    if (closeK3ModalBtn) {
        closeK3ModalBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideK3RequestModal();
        });
    }
    
    if (closeK3ModalFooterBtn) {
        closeK3ModalFooterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideK3RequestModal();
        });
    }
    
    if (submitK3RequestBtn) {
        submitK3RequestBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            submitK3Request();
        });
    }
    
    if (closeK3DetailModalBtn) {
        closeK3DetailModalBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideK3DetailModal();
        });
    }
    
    if (closeK3DetailModalFooterBtn) {
        closeK3DetailModalFooterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            hideK3DetailModal();
        });
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                hideModal();
            }
        });
    }
    
    if (k3Modal) {
        k3Modal.addEventListener('click', function(e) {
            if (e.target === k3Modal) {
                hideK3RequestModal();
            }
        });
    }
    
    if (k3DetailModal) {
        k3DetailModal.addEventListener('click', function(e) {
            if (e.target === k3DetailModal) {
                hideK3DetailModal();
            }
        });
    }
    
    const addApdBtn = document.getElementById('addApdBtn');
    if (addApdBtn) {
        addApdBtn.addEventListener('click', function(e) {
            e.preventDefault();
            addApdItem();
        });
    }
    
    initializeInteractiveButtons();
    initializeTableInteractions();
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
        
        row.addEventListener('click', function(e) {
            if (!e.target.closest('.detail-btn') && 
                !e.target.closest('.lanyard-dropdown') && 
                !e.target.closest('.k3-request-btn') &&
                !e.target.closest('.k3-status-btn') &&
                !e.target.closest('.k3-konfirmasi-dropdown')) {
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

    const detailButtons = document.querySelectorAll('.detail-btn');
    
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

    const k3RequestButtons = document.querySelectorAll('.k3-request-btn');
    
    k3RequestButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05) rotate(-1deg)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        });
        
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-2px) scale(1.05)';
            }, 150);
        });
    });
    
    const k3StatusButtons = document.querySelectorAll('.k3-status-btn');
    
    k3StatusButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-2px) scale(1.05)';
            }, 150);
        });
    });
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.lanyard-dropdown.active').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
        
        document.querySelectorAll('.k3-konfirmasi-dropdown.active').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
        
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
        
        const k3Modal = document.getElementById('k3RequestModal');
        if (k3Modal && k3Modal.classList.contains('show')) {
            hideK3RequestModal();
        }
        
        const k3DetailModal = document.getElementById('k3DetailModal');
        if (k3DetailModal && k3DetailModal.classList.contains('show')) {
            hideK3DetailModal();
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
            table.style.minWidth = '800px';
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
        stopGuestStatusCheck();
    } else {
        startAutoRefresh();
        startGuestStatusCheck();
    }
});

function cleanupEventListeners() {
    window.removeEventListener('scroll', arguments.callee);
    window.removeEventListener('resize', arguments.callee);
    stopAutoRefresh();
    stopGuestStatusCheck();
}

window.addEventListener('beforeunload', cleanupEventListeners);

function initializeLanyardDropdowns() {
    const lanyardDropdowns = document.querySelectorAll('.lanyard-dropdown');
    
    lanyardDropdowns.forEach(dropdown => {
        const statusElement = dropdown.querySelector('.lanyard-status');
        const optionsElement = dropdown.querySelector('.lanyard-options');
        const options = dropdown.querySelectorAll('.lanyard-option');
        const guestRow = dropdown.closest('.guest-row');
        
        statusElement.addEventListener('click', function(e) {
            e.stopPropagation();
            
            document.querySelectorAll('.lanyard-dropdown.active').forEach(other => {
                if (other !== dropdown) {
                    other.classList.remove('active');
                }
            });
            
            dropdown.classList.toggle('active');
        });
        
        options.forEach(option => {
            option.addEventListener('click', function(e) {
                e.stopPropagation();
                
                const color = this.dataset.color;
                const text = this.dataset.text;
                const oldColor = statusElement.className.match(/\b(green|yellow|red)\b/)?.[0];
                
                statusElement.className = `lanyard-status ${color}`;
                statusElement.innerHTML = `<span>${text}</span>`;
                
                dropdown.classList.remove('active');
                
                const colorText = color === 'green' ? 'Hijau' : color === 'yellow' ? 'Kuning' : 'Merah';
                showNotification(`Mengubah status lanyard ke ${text} (${colorText})...`, 'info');
                
                updateLanyardStatus(guestRow.dataset.guestId, color);
            });
        });
    });
    
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.lanyard-dropdown')) {
            document.querySelectorAll('.lanyard-dropdown.active').forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
}

function initializeK3KonfirmasiDropdowns() {
    const k3Dropdowns = document.querySelectorAll('.k3-konfirmasi-dropdown');
    
    k3Dropdowns.forEach(dropdown => {
        const statusElement = dropdown.querySelector('.k3-konfirmasi-status');
        const optionsElement = dropdown.querySelector('.k3-konfirmasi-options');
        const options = dropdown.querySelectorAll('.k3-konfirmasi-option');
        const guestRow = dropdown.closest('.guest-row');
        
        statusElement.addEventListener('click', function(e) {
            e.stopPropagation();
            
            document.querySelectorAll('.k3-konfirmasi-dropdown.active').forEach(other => {
                if (other !== dropdown) {
                    other.classList.remove('active');
                }
            });
            
            dropdown.classList.toggle('active');
        });
        
        options.forEach(option => {
            option.addEventListener('click', function(e) {
                e.stopPropagation();
                
                const status = this.dataset.status;
                const text = this.dataset.text;
                const oldStatus = statusElement.className.match(/\b(pending|approved|rejected)\b/)?.[0];
                
                statusElement.className = `k3-konfirmasi-status ${status}`;
                statusElement.innerHTML = `<span>${text}</span>`;
                
                dropdown.classList.remove('active');
                
                showNotification(`Mengubah konfirmasi K3 ke ${text}...`, 'info');
                
                updateK3Konfirmasi(guestRow.dataset.guestId, status);
            });
        });
    });
    
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.k3-konfirmasi-dropdown')) {
            document.querySelectorAll('.k3-konfirmasi-dropdown.active').forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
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

window.showK3RequestModal = showK3RequestModal;
window.showK3DetailModal = showK3DetailModal;
window.showGuestDetail = showGuestDetail;
window.removeApdItem = removeApdItem;

document.addEventListener('DOMContentLoaded', function() {
    document.body.style.opacity = '1';
    initializeSearchFunctionality();
    initializeScrollEffects();
    initializeLanyardDropdowns();
    initializeNavigationButtons();
    initializeModalEvents();
    startGuestStatusCheck();
    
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

const pageLoadStart = performance.now();

window.addEventListener('load', function() {
    const pageLoadEnd = performance.now();
    const loadTime = pageLoadEnd - pageLoadStart;
    
    console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
    
    if (loadTime > 3000) {
        setTimeout(() => {
            showNotification('Halaman memuat lebih lambat dari biasanya. Periksa koneksi internet Anda.', 'warning');
        }, 1000);
    }
});

console.log('PLN Indonesia Power - SITAMA Status Tamu Lobi');
console.log('Status Tamu Lobi Dashboard - Ready!');
console.log('All functionality loaded successfully!');

if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('Development Mode Active');
    console.log('Keyboard shortcuts available:');
    console.log('  • ESC: Close modals/dropdowns');
    console.log('  • F5: Refresh data');
    console.log('  • Ctrl+F: Focus search');
}