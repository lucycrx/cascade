import { tokens } from './tokens';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showPercent?: boolean;
  color?: string;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  showPercent = true,
  color = tokens.color.interactivePrimary,
}: ProgressBarProps) {
  const percent = Math.min(100, Math.round((value / max) * 100));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.space.xs }}>
      {(label || showPercent) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {label && (
            <span style={{ fontSize: tokens.fontSize.sm, color: tokens.color.textPrimary }}>
              {label}
            </span>
          )}
          {showPercent && (
            <span style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textSecondary }}>
              {percent}%
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
        style={{
          width: '100%',
          height: 6,
          borderRadius: tokens.radius.full,
          background: tokens.color.bgTertiary,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${percent}%`,
            height: '100%',
            borderRadius: tokens.radius.full,
            background: color,
            transition: `width ${tokens.transition.normal}`,
          }}
        />
      </div>
    </div>
  );
}
