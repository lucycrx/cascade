import { CSSProperties, ReactNode } from 'react';

interface SectionHeaderProps {
  title: string;
  action?: ReactNode;
  count?: number;
  style?: CSSProperties;
}

export function SectionHeader({ title, action, count, style }: SectionHeaderProps) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 'var(--space-md)',
        ...style,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-sm)' }}>
        <h3
          style={{
            fontSize: 'var(--font-size-lg)',
            fontWeight: 'var(--font-weight-semibold)' as unknown as number,
            color: 'var(--color-text-primary)',
            margin: 0,
          }}
        >
          {title}
        </h3>
        {count !== undefined && (
          <span
            style={{
              fontSize: 'var(--font-size-xs)',
              color: 'var(--color-text-tertiary)',
            }}
          >
            {count}
          </span>
        )}
      </div>
      {action}
    </div>
  );
}
