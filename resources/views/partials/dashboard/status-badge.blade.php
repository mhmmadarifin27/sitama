@php
    $normalized = strtolower((string) ($status ?? ''));
@endphp

@if($normalized === 'approved' || $normalized === 'disetujui')
    <span class="status-pill pill-success"><i class="fas fa-check"></i> Disetujui</span>
@elseif($normalized === 'rejected' || $normalized === 'ditolak')
    <span class="status-pill pill-danger"><i class="fas fa-times"></i> Ditolak</span>
@else
    <span class="status-pill pill-warning"><i class="fas fa-clock"></i> Menunggu</span>
@endif
