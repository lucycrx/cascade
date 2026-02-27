import { Card, Stack, Badge } from '../design-system';
import { SectionHeader } from '../design-system';
import { Avatar } from '../design-system';
import { WorkstreamStatusBadge } from './WorkstreamStatusBadge';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { useAppData } from '../hooks/useAppData';
import { workstreams } from '../data/mockData';
import { workstreamColors } from '../utils/workstreamColors';

export function WorkstreamOverviewWidget() {
  const { currentUser } = useCurrentUser();
  const { timelineEvents } = useAppData();

  const needsAttention = workstreams.filter(
    (ws) => ws.status === 'at-risk' || ws.status === 'off-track',
  );
  const onTrack = workstreams.filter((ws) => ws.status === 'on-track');

  const getLatestEvent = (wsId: string) => {
    const wsEvents = timelineEvents
      .filter((e) => e.workstreamId === wsId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return wsEvents[0];
  };

  const renderWsEntry = (ws: typeof workstreams[0]) => {
    const latestEvent = getLatestEvent(ws.id);
    const isOwnWs = currentUser.workstreamId === ws.id;

    return (
      <Card
        key={ws.id}
        padding="sm"
        selected={isOwnWs}
        style={{ marginBottom: 0 }}
      >
        <Stack gap="xs">
          <Stack direction="row" gap="sm" align="center" justify="space-between">
            <Stack direction="row" gap="sm" align="center">
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 'var(--radius-full)',
                  background: workstreamColors[ws.id] ?? 'var(--color-text-tertiary)',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-semibold)' as unknown as number,
                  color: 'var(--color-text-primary)',
                }}
              >
                {ws.name}
              </span>
            </Stack>
            <Stack direction="row" gap="sm" align="center">
              <WorkstreamStatusBadge status={ws.status} />
              <Avatar name={ws.lead} size={22} />
            </Stack>
          </Stack>
          {latestEvent && (
            <span
              style={{
                fontSize: 'var(--font-size-xs)',
                color: 'var(--color-text-tertiary)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {latestEvent.title}
            </span>
          )}
        </Stack>
      </Card>
    );
  };

  return (
    <Card padding="lg">
      <SectionHeader title="Workstreams" count={workstreams.length} />
      <Stack gap="md" style={{ marginTop: 'var(--space-md)' }}>
        {needsAttention.length > 0 && (
          <div>
            <div
              style={{
                fontSize: 'var(--font-size-xs)',
                fontWeight: 'var(--font-weight-medium)' as unknown as number,
                color: 'var(--color-text-tertiary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: 'var(--space-sm)',
              }}
            >
              Needs Attention
            </div>
            <Stack gap="sm">
              {needsAttention.map(renderWsEntry)}
            </Stack>
          </div>
        )}
        {onTrack.length > 0 && (
          <div>
            <div
              style={{
                fontSize: 'var(--font-size-xs)',
                fontWeight: 'var(--font-weight-medium)' as unknown as number,
                color: 'var(--color-text-tertiary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: 'var(--space-sm)',
              }}
            >
              On Track
            </div>
            <Stack gap="sm">
              {onTrack.map(renderWsEntry)}
            </Stack>
          </div>
        )}
      </Stack>
    </Card>
  );
}
