import { Card, Stack } from '../design-system';
import { SectionHeader } from '../design-system';
import { DataSourceIcon } from './DataSourceIcon';
import { SyncStatusIndicator } from './SyncStatusIndicator';
import { TimeAgo } from './TimeAgo';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { dataSources, workstreamConfigs, workstreams } from '../data/mockData';

export function DataSourceHealthWidget() {
  const { currentUser } = useCurrentUser();

  // Filter sources based on role
  let relevantSources = dataSources;
  if (currentUser.role === 'workstream-lead' && currentUser.workstreamId) {
    const wsConfig = workstreamConfigs.find((c) => c.workstreamId === currentUser.workstreamId);
    if (wsConfig) {
      const wsSourceIds = new Set(wsConfig.dataSources.map((ds) => ds.id));
      relevantSources = dataSources.filter((ds) => wsSourceIds.has(ds.id));
    }
  }

  // Group by status: errors first, syncing, then connected
  const errors = relevantSources.filter((ds) => ds.status === 'error');
  const syncing = relevantSources.filter((ds) => ds.status === 'syncing');
  const connected = relevantSources.filter((ds) => ds.status === 'connected');
  const grouped = [...errors, ...syncing, ...connected];

  return (
    <Card padding="lg">
      <SectionHeader title="Data Sources" count={relevantSources.length} />
      <Stack gap="sm" style={{ marginTop: 'var(--space-md)' }}>
        {grouped.map((ds) => (
          <div
            key={ds.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-md)',
              padding: 'var(--space-sm)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border-subtle)',
              background: ds.status === 'error' ? 'var(--color-status-error-bg)' : undefined,
            }}
          >
            <DataSourceIcon type={ds.type} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-medium)' as unknown as number,
                  color: 'var(--color-text-primary)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {ds.name}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-md)',
                  marginTop: 2,
                }}
              >
                <SyncStatusIndicator status={ds.status} />
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                  <TimeAgo date={ds.lastSync} />
                </span>
              </div>
            </div>
          </div>
        ))}
        {grouped.length === 0 && (
          <div
            style={{
              padding: 'var(--space-lg)',
              textAlign: 'center',
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-tertiary)',
            }}
          >
            No data sources configured.
          </div>
        )}
      </Stack>
    </Card>
  );
}
