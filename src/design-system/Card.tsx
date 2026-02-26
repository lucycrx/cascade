import { CSSProperties, ReactNode } from 'react';
import { tokens } from './tokens';

interface CardProps {
  padding?: string;
  style?: CSSProperties;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

export function Card({
  padding = tokens.space.lg,
  style,
  className,
  onClick,
  children,
}: CardProps) {
  return (
    <div
      className={className}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } } : undefined}
      style={{
        background: tokens.color.bgPrimary,
        border: `1px solid ${tokens.color.borderSubtle}`,
        borderRadius: tokens.radius.md,
        padding,
        boxShadow: tokens.shadow.sm,
        cursor: onClick ? 'pointer' : undefined,
        transition: onClick ? `box-shadow ${tokens.transition.fast}` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
