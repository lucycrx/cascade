import { CSSProperties, ReactNode } from 'react';

type Direction = 'row' | 'column';
type Align = 'start' | 'center' | 'end' | 'stretch';
type Justify = 'start' | 'center' | 'end' | 'between' | 'around';

const justifyMap: Record<Justify, string> = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  between: 'space-between',
  around: 'space-around',
};

interface StackProps {
  direction?: Direction;
  gap?: string;
  align?: Align;
  justify?: Justify;
  wrap?: boolean;
  style?: CSSProperties;
  className?: string;
  children: ReactNode;
}

export function Stack({
  direction = 'column',
  gap = 'var(--space-md)',
  align,
  justify,
  wrap,
  style,
  className,
  children,
}: StackProps) {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: direction,
        gap,
        alignItems: align,
        justifyContent: justify ? justifyMap[justify] : undefined,
        flexWrap: wrap ? 'wrap' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
