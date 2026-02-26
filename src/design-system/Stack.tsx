import { CSSProperties, ReactNode } from 'react';

interface StackProps {
  children: ReactNode;
  direction?: 'row' | 'column';
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
  style?: CSSProperties;
  className?: string;
}

export function Stack({
  children,
  direction = 'column',
  gap = 'md',
  align,
  justify,
  wrap,
  style,
  className,
}: StackProps) {
  const gapMap: Record<string, string> = {
    xs: 'var(--space-xs)',
    sm: 'var(--space-sm)',
    md: 'var(--space-md)',
    lg: 'var(--space-lg)',
    xl: 'var(--space-xl)',
    '2xl': 'var(--space-2xl)',
    '3xl': 'var(--space-3xl)',
  };

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: direction,
        gap: gapMap[gap],
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap ? 'wrap' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
