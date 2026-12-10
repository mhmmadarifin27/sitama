<div class="stat-card stat-{{ $variant ?? 'blue' }}">
    <div class="stat-card-top">
        <span class="stat-label">{{ $label }}</span>
        <div class="stat-icon">
            <i class="fas {{ $icon }}"></i>
        </div>
    </div>
    <div class="stat-value">{{ $value }}</div>
    @if(!empty($hint))
        <div class="stat-hint">{{ $hint }}</div>
    @endif
</div>
