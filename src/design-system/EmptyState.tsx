import { ReactNode } from 'react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-3xl) var(--space-xl)',
        textAlign: 'center',
        color: 'var(--color-text-tertiary)',
      }}
    >
      {icon && <div style={{ marginBottom: 'var(--space-lg)', opacity: 0.5 }}>{icon}</div>}
      <h3
        style={{
          fontSize: 'var(--font-size-lg)',
          fontWeight: 'var(--font-weight-semibold)' as 'normal',
          color: 'var(--color-text-secondary)',
          marginBottom: 'var(--space-sm)',
        }}
      >
        {title}
      </h3>
      {description && (
        <p style={{ fontSize: 'var(--font-size-sm)', maxWidth: 360, marginBottom: 'var(--space-lg)' }}>
          {description}
        </p>
      )}
      {action}
    </div>
  );
}
