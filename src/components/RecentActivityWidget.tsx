import { Card, Stack, Badge } from '../design-system';
import { SectionHeader } from '../design-system';
import { EventTypeBadge } from './EventTypeBadge';
import { TimeAgo } from './TimeAgo';
import { useAppData } from '../hooks/useAppData';
import { workstreams } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

function getWorkstreamName(id: string): string {
  return workstreams.find((ws) => ws.id === id)?.name ?? id;
}

export function RecentActivityWidget() {
  const { timelineEvents } = useAppData();
  const navigate = useNavigate();

  const recentEvents = [...timelineEvents]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <Card padding="lg">
      <SectionHeader title="Recent Activity" count={timelineEvents.length} />
      <Stack gap="sm" style={{ marginTop: 'var(--space-md)' }}>
        {recentEvents.map((event) => (
          <div
            key={event.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-sm)',
              padding: 'var(--space-xs) 0',
            }}
          >
            <EventTypeBadge type={event.type} />
            <span
              style={{
                flex: 1,
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-primary)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {event.title}
            </span>
            <Badge variant="default" size="sm">{getWorkstreamName(event.workstreamId)}</Badge>
            <TimeAgo date={event.date} />
          </div>
        ))}
      </Stack>
      <button
        onClick={() => navigate('/program/atlas/activity')}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: 'var(--font-size-sm)',
          color: 'var(--color-interactive-primary)',
          fontWeight: 'var(--font-weight-medium)' as unknown as number,
          padding: 0,
          marginTop: 'var(--space-md)',
        }}
      >
        View All Activity →
      </button>
    </Card>
  );
}
