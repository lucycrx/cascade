import { tokens } from './tokens';

type StatusColor = 'success' | 'warning' | 'error' | 'default';

interface StatusDotProps {
  color: StatusColor;
  size?: number;
  label?: string;
}

const colorMap: Record<StatusColor, string> = {
  success: tokens.color.statusSuccess,
  warning: tokens.color.statusWarning,
  error: tokens.color.statusError,
  default: tokens.color.textTertiary,
};

export function StatusDot({ color, size = 8, label }: StatusDotProps) {
  return (
    <span
      style={{ display: 'inline-flex', alignItems: 'center', gap: tokens.space.xs }}
      role={label ? 'status' : undefined}
      aria-label={label}
    >
      <span
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          background: colorMap[color],
          flexShrink: 0,
        }}
      />
      {label && (
        <span style={{ fontSize: tokens.fontSize.sm, color: tokens.color.textSecondary }}>
          {label}
        </span>
      )}
    </span>
  );
}
