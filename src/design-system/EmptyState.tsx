import { ReactNode } from 'react';
import { tokens } from './tokens';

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
        padding: tokens.space.xxxl,
        textAlign: 'center',
        color: tokens.color.textTertiary,
      }}
    >
      {icon && <div style={{ marginBottom: tokens.space.lg, opacity: 0.5 }}>{icon}</div>}
      <h3
        style={{
          fontSize: tokens.fontSize.lg,
          fontWeight: tokens.fontWeight.semibold,
          color: tokens.color.textSecondary,
          margin: 0,
        }}
      >
        {title}
      </h3>
      {description && (
        <p
          style={{
            fontSize: tokens.fontSize.sm,
            marginTop: tokens.space.sm,
            maxWidth: 360,
          }}
        >
          {description}
        </p>
      )}
      {action && <div style={{ marginTop: tokens.space.lg }}>{action}</div>}
    </div>
  );
}
