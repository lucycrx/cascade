import { CSSProperties, ReactNode } from 'react';
import { tokens } from './tokens';

type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';

interface BadgeProps {
  variant?: BadgeVariant;
  style?: CSSProperties;
  children: ReactNode;
}

const variantStyles: Record<BadgeVariant, CSSProperties> = {
  default: {
    background: tokens.color.bgTertiary,
    color: tokens.color.textSecondary,
  },
  primary: {
    background: tokens.color.bgSelected,
    color: tokens.color.interactivePrimary,
  },
  success: {
    background: tokens.color.statusSuccessBg,
    color: tokens.color.statusSuccess,
  },
  warning: {
    background: tokens.color.statusWarningBg,
    color: '#946C00',
  },
  error: {
    background: tokens.color.statusErrorBg,
    color: tokens.color.statusError,
  },
};

export function Badge({ variant = 'default', style, children }: BadgeProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: `${tokens.space.xxs} ${tokens.space.sm}`,
        borderRadius: tokens.radius.full,
        fontSize: tokens.fontSize.xs,
        fontWeight: tokens.fontWeight.semibold,
        lineHeight: 1,
        whiteSpace: 'nowrap',
        ...variantStyles[variant],
        ...style,
      }}
    >
      {children}
    </span>
  );
}
