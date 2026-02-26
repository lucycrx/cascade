interface ProgressBarProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md';
  color?: string;
}

export function ProgressBar({ value, max = 100, size = 'md', color }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const heightMap = { sm: 4, md: 8 };

  let barColor = color || 'var(--color-interactive-primary)';
  if (!color) {
    if (pct >= 75) barColor = 'var(--color-status-success)';
    else if (pct >= 40) barColor = 'var(--color-status-warning)';
    else barColor = 'var(--color-status-error)';
  }

  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      style={{
        width: '100%',
        height: heightMap[size],
        borderRadius: 'var(--radius-full)',
        background: 'var(--color-bg-tertiary)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          borderRadius: 'var(--radius-full)',
          background: barColor,
          transition: 'width var(--transition-normal)',
        }}
      />
    </div>
  );
}
