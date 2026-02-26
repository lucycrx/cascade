import { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md';
}

export function Badge({ children, variant = 'default', size = 'md' }: BadgeProps) {
  const variantStyles: Record<string, React.CSSProperties> = {
    default: {
      background: 'var(--color-bg-tertiary)',
      color: 'var(--color-text-secondary)',
    },
    success: {
      background: 'var(--color-status-success-bg)',
      color: 'var(--color-status-success)',
    },
    warning: {
      background: 'var(--color-status-warning-bg)',
      color: '#946800',
    },
    error: {
      background: 'var(--color-status-error-bg)',
      color: 'var(--color-status-error)',
    },
    info: {
      background: 'var(--color-bg-selected)',
      color: 'var(--color-interactive-primary)',
    },
  };

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--space-xs)',
        padding: size === 'sm' ? '2px var(--space-sm)' : 'var(--space-xs) var(--space-md)',
        borderRadius: 'var(--radius-full)',
        fontSize: size === 'sm' ? 'var(--font-size-xs)' : 'var(--font-size-sm)',
        fontWeight: 'var(--font-weight-medium)' as 'normal',
        whiteSpace: 'nowrap',
        ...variantStyles[variant],
      }}
    >
      {children}
    </span>
  );
}
