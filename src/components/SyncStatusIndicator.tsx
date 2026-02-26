import { tokens, StatusDot } from '../design-system';

type SyncStatus = 'connected' | 'syncing' | 'error';

const syncConfig: Record<SyncStatus, { label: string; color: 'success' | 'warning' | 'error' }> = {
  connected: { label: 'Connected', color: 'success' },
  syncing: { label: 'Syncing...', color: 'warning' },
  error: { label: 'Error', color: 'error' },
};

interface SyncStatusIndicatorProps {
  status: SyncStatus;
}

export function SyncStatusIndicator({ status }: SyncStatusIndicatorProps) {
  const config = syncConfig[status];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: tokens.space.xs }}>
      <StatusDot color={config.color} size={6} />
      <span style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textSecondary }}>
        {config.label}
      </span>
    </span>
  );
}
