import { CSSProperties, ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  padding?: 'sm' | 'md' | 'lg';
  hoverable?: boolean;
  selected?: boolean;
  style?: CSSProperties;
  className?: string;
  onClick?: () => void;
}

export function Card({
  children,
  padding = 'lg',
  hoverable,
  selected,
  style,
  className,
  onClick,
}: CardProps) {
  const paddingMap: Record<string, string> = {
    sm: 'var(--space-md)',
    md: 'var(--space-lg)',
    lg: 'var(--space-xl)',
  };

  return (
    <div
      className={className}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } } : undefined}
      style={{
        background: selected ? 'var(--color-bg-selected)' : 'var(--color-bg-primary)',
        border: `1px solid ${selected ? 'var(--color-interactive-primary)' : 'var(--color-border-default)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: paddingMap[padding],
        transition: 'box-shadow var(--transition-fast), border-color var(--transition-fast)',
        cursor: onClick ? 'pointer' : undefined,
        ...(hoverable ? { boxShadow: 'var(--shadow-sm)' } : {}),
        ...style,
      }}
    >
      {children}
    </div>
  );
}
