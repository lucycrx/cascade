import { CSSProperties, ReactNode, useState } from 'react';

export interface Column<T> {
  key: string;
  header: string;
  width?: string;
  render: (item: T) => ReactNode;
  align?: 'left' | 'center' | 'right';
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  rowKey: (item: T) => string;
  onRowClick?: (item: T) => void;
  compact?: boolean;
  emptyMessage?: string;
  style?: CSSProperties;
}

export function Table<T>({
  columns,
  data,
  rowKey,
  onRowClick,
  compact,
  emptyMessage = 'No items',
  style,
}: TableProps<T>) {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const gridTemplateColumns = columns
    .map((col) => col.width ?? '1fr')
    .join(' ');

  const cellPadding = compact ? '8px 12px' : '12px 16px';

  return (
    <div
      style={{
        border: '1px solid var(--color-border-subtle)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Header row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns,
          background: 'var(--color-bg-secondary)',
        }}
      >
        {columns.map((col) => (
          <div
            key={col.key}
            style={{
              padding: cellPadding,
              fontSize: 'var(--font-size-xs)',
              fontWeight: 'var(--font-weight-semibold)' as unknown as number,
              color: 'var(--color-text-tertiary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              textAlign: col.align ?? 'left',
            }}
          >
            {col.header}
          </div>
        ))}
      </div>

      {/* Data rows */}
      {data.length === 0 ? (
        <div
          style={{
            padding: 'var(--space-xl)',
            textAlign: 'center',
            color: 'var(--color-text-tertiary)',
            fontSize: 'var(--font-size-sm)',
          }}
        >
          {emptyMessage}
        </div>
      ) : (
        data.map((item) => {
          const key = rowKey(item);
          const isHovered = hoveredRow === key;
          return (
            <div
              key={key}
              role={onRowClick ? 'button' : undefined}
              tabIndex={onRowClick ? 0 : undefined}
              onClick={onRowClick ? () => onRowClick(item) : undefined}
              onKeyDown={
                onRowClick
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onRowClick(item);
                      }
                    }
                  : undefined
              }
              onMouseEnter={() => setHoveredRow(key)}
              onMouseLeave={() => setHoveredRow(null)}
              style={{
                display: 'grid',
                gridTemplateColumns,
                borderTop: '1px solid var(--color-border-subtle)',
                background: isHovered ? 'var(--color-bg-secondary)' : 'var(--color-bg-primary)',
                cursor: onRowClick ? 'pointer' : undefined,
                transition: 'background var(--transition-fast)',
              }}
            >
              {columns.map((col) => (
                <div
                  key={col.key}
                  style={{
                    padding: cellPadding,
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: col.align === 'right' ? 'flex-end' : col.align === 'center' ? 'center' : 'flex-start',
                  }}
                >
                  {col.render(item)}
                </div>
              ))}
            </div>
          );
        })
      )}
    </div>
  );
}
