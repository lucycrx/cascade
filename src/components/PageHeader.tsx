import { ReactNode } from 'react';
import { tokens } from '../design-system';

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: tokens.space.xl,
      }}
    >
      <div>
        <h1
          style={{
            fontSize: tokens.fontSize.xxl,
            fontWeight: tokens.fontWeight.bold,
            color: tokens.color.textPrimary,
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          {title}
        </h1>
        {description && (
          <p
            style={{
              fontSize: tokens.fontSize.sm,
              color: tokens.color.textSecondary,
              marginTop: tokens.space.xs,
            }}
          >
            {description}
          </p>
        )}
      </div>
      {actions && <div style={{ display: 'flex', gap: tokens.space.sm }}>{actions}</div>}
    </div>
  );
}
