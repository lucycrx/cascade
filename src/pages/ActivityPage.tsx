import { useState } from 'react';
import { Card, Badge, Stack } from '../design-system';
import { PageHeader } from '../components/PageHeader';
import { FilterBar } from '../components/FilterBar';
import { EventTypeBadge } from '../components/EventTypeBadge';
import { CommentThread } from '../components/CommentThread';
import { TimeAgo } from '../components/TimeAgo';
import { GanttChart } from '../components/GanttChart';
import { workstreams } from '../data/mockData';
import { TimelineEvent, EventType } from '../types';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { useAppData } from '../hooks/useAppData';

function eventTypeColor(type: EventType): string {
  const map: Record<EventType, string> = {
    milestone: 'var(--color-status-success)',
    blocker: 'var(--color-status-error)',
    risk: 'var(--color-status-warning)',
    decision: 'var(--color-interactive-primary)',
  };
  return map[type];
}

function getWorkstreamName(id: string): string {
  return workstreams.find((ws) => ws.id === id)?.name ?? id;
}

function TimelineFeed({
  events,
  onAddComment,
}: {
  events: TimelineEvent[];
  onAddComment: (eventId: string, content: string) => void;
}) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div style={{ position: 'relative', paddingLeft: 'var(--space-xl)' }}>
      <div
        style={{
          position: 'absolute',
          left: 11,
          top: 0,
          bottom: 0,
          width: 2,
          background: 'var(--color-border-subtle)',
        }}
      />
      <Stack gap="lg">
        {events.map((event) => {
          const expanded = expandedIds.has(event.id);
          const commentCount = event.comments.length;
          return (
            <div key={event.id} style={{ position: 'relative' }}>
              <div
                style={{
                  position: 'absolute',
                  left: 'calc(-1 * var(--space-xl) + 5px)',
                  top: 'var(--space-md)',
                  width: 12,
                  height: 12,
                  borderRadius: 'var(--radius-full)',
                  background: eventTypeColor(event.type),
                  border: '2px solid var(--color-bg-primary)',
                  zIndex: 1,
                }}
              />
              <Card padding="md" hoverable>
                <Stack gap="sm">
                  <Stack direction="row" gap="sm" align="center" wrap>
                    <EventTypeBadge type={event.type} />
                    <Badge variant="default" size="sm">
                      {getWorkstreamName(event.workstreamId)}
                    </Badge>
                    <div style={{ flex: 1 }} />
                    <TimeAgo date={event.date} />
                  </Stack>
                  <h4
                    style={{
                      fontSize: 'var(--font-size-md)',
                      fontWeight: 'var(--font-weight-semibold)' as unknown as number,
                      color: 'var(--color-text-primary)',
                      margin: 0,
                    }}
                  >
                    {event.title}
                  </h4>
                  <p
                    style={{
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--color-text-secondary)',
                      margin: 0,
                      lineHeight: 1.5,
                    }}
                  >
                    {event.description}
                  </p>
                  <div>
                    <button
                      onClick={() => toggleExpanded(event.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--color-interactive-primary)',
                        fontWeight: 'var(--font-weight-medium)' as unknown as number,
                      }}
                    >
                      {expanded
                        ? 'Hide comments'
                        : commentCount > 0
                          ? `Show ${commentCount} comment${commentCount > 1 ? 's' : ''}`
                          : 'Add comment'}
                    </button>
                    {expanded && (
                      <div style={{ marginTop: 'var(--space-sm)' }}>
                        <CommentThread
                          comments={event.comments}
                          onAddComment={(content) => onAddComment(event.id, content)}
                        />
                      </div>
                    )}
                  </div>
                </Stack>
              </Card>
            </div>
          );
        })}
      </Stack>
    </div>
  );
}

export function ActivityPage() {
  const [view, setView] = useState<'feed' | 'gantt'>('feed');
  const { currentUser } = useCurrentUser();
  const { timelineEvents, addEventComment } = useAppData();
  const [searchValue, setSearchValue] = useState('');
  const [workstreamFilter, setWorkstreamFilter] = useState('');
  const [eventTypeFilter, setEventTypeFilter] = useState('');

  const filteredEvents = timelineEvents.filter((event) => {
    if (workstreamFilter && event.workstreamId !== workstreamFilter) return false;
    if (eventTypeFilter && event.type !== eventTypeFilter) return false;
    if (searchValue) {
      const query = searchValue.toLowerCase();
      return (
        event.title.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const sortedEvents = [...filteredEvents].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const handleAddComment = (eventId: string, content: string) => {
    addEventComment(eventId, content, currentUser.name);
  };

  const viewToggle = (
    <div
      style={{
        display: 'flex',
        background: 'var(--color-bg-tertiary)',
        borderRadius: 'var(--radius-md)',
        padding: 2,
      }}
    >
      <button
        onClick={() => setView('feed')}
        style={{
          padding: 'var(--space-xs) var(--space-md)',
          borderRadius: 'var(--radius-sm)',
          border: 'none',
          fontSize: 'var(--font-size-sm)',
          fontWeight: 'var(--font-weight-medium)' as unknown as number,
          cursor: 'pointer',
          background: view === 'feed' ? 'var(--color-bg-primary)' : 'transparent',
          color: view === 'feed' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
          transition: 'background 150ms ease, color 150ms ease',
        }}
      >
        Feed
      </button>
      <button
        onClick={() => setView('gantt')}
        style={{
          padding: 'var(--space-xs) var(--space-md)',
          borderRadius: 'var(--radius-sm)',
          border: 'none',
          fontSize: 'var(--font-size-sm)',
          fontWeight: 'var(--font-weight-medium)' as unknown as number,
          cursor: 'pointer',
          background: view === 'gantt' ? 'var(--color-bg-primary)' : 'transparent',
          color: view === 'gantt' ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
          transition: 'background 150ms ease, color 150ms ease',
        }}
      >
        Gantt
      </button>
    </div>
  );

  return (
    <Stack gap="lg" style={{ height: '100%' }}>
      <PageHeader
        title="Activity"
        description="Timeline of events, workstream activity, and program Gantt chart."
        actions={viewToggle}
      />
      <FilterBar
        search={searchValue}
        onSearchChange={setSearchValue}
        workstreamFilter={workstreamFilter}
        onWorkstreamChange={setWorkstreamFilter}
        typeFilter={eventTypeFilter}
        onTypeChange={setEventTypeFilter}
      />
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
        {view === 'feed' ? (
          <TimelineFeed events={sortedEvents} onAddComment={handleAddComment} />
        ) : (
          <GanttChart events={sortedEvents} />
        )}
      </div>
    </Stack>
  );
}
