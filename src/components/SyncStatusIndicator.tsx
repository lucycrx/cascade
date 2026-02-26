interface SyncStatusIndicatorProps {
  status: 'connected' | 'syncing' | 'error';
}

const config: Record<string, { label: string; color: string }> = {
  connected: { label: 'Connected', color: 'var(--color-status-success)' },
  syncing: { label: 'Syncing...', color: 'var(--color-status-warning)' },
  error: { label: 'Error', color: 'var(--color-status-error)' },
};

export function SyncStatusIndicator({ status }: SyncStatusIndicatorProps) {
  const { label, color } = config[status];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-xs)', fontSize: 'var(--font-size-xs)' }}>
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: 'var(--radius-full)',
          background: color,
          display: 'inline-block',
        }}
      />
      <span style={{ color: 'var(--color-text-secondary)' }}>{label}</span>
    </span>
  );
}
