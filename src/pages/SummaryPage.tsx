import { useState } from 'react';
import { Card, Badge, ProgressBar, Stack, SectionHeader } from '../design-system';
import { PageHeader } from '../components/PageHeader';
import { FilterBar } from '../components/FilterBar';
import { EventTypeBadge } from '../components/EventTypeBadge';
import { WorkstreamStatusBadge } from '../components/WorkstreamStatusBadge';
import { CommentThread } from '../components/CommentThread';
import { TimeAgo } from '../components/TimeAgo';
import { TrendIndicator } from '../components/TrendIndicator';
import { workstreams, goals, programMilestones } from '../data/mockData';
import { TimelineEvent, EventType } from '../types';
import { Flag } from 'lucide-react';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { useAppData } from '../hooks/useAppData';

// ===== Color map for workstreams =====
const workstreamColors: Record<string, string> = {
  'ws-platform': '#4f46e5',
  'ws-mobile': '#0891b2',
  'ws-data': '#16a34a',
  'ws-design': '#d97706',
};

function getWorkstreamName(id: string): string {
  return workstreams.find((ws) => ws.id === id)?.name ?? id;
}

// ===== Milestone status badge variant =====
function milestoneVariant(status: string): 'success' | 'warning' | 'error' {
  if (status === 'completed') return 'success';
  if (status === 'missed') return 'error';
  return 'warning';
}

// ===== Gantt helpers =====
function getWeekColumns(): { label: string; start: Date; end: Date }[] {
  const weeks: { label: string; start: Date; end: Date }[] = [];
  const anchor = new Date('2026-01-12T00:00:00Z');
  for (let i = 0; i < 8; i++) {
    const start = new Date(anchor.getTime() + i * 7 * 86400000);
    const end = new Date(start.getTime() + 6 * 86400000);
    const label = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    weeks.push({ label, start, end });
  }
  return weeks;
}

function eventTypeColor(type: EventType): string {
  const map: Record<EventType, string> = {
    milestone: 'var(--color-status-success)',
    blocker: 'var(--color-status-error)',
    risk: 'var(--color-status-warning)',
    decision: 'var(--color-interactive-primary)',
  };
  return map[type];
}

// ===== WorkstreamSidebar =====
function WorkstreamSidebar() {
  return (
    <div>
      <SectionHeader title="Workstreams" count={workstreams.length} />
      <div
        style={{
          border: '1px solid var(--color-border-subtle)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
        }}
      >
        {workstreams.map((ws, i) => (
          <div
            key={ws.id}
            style={{
              padding: 'var(--space-sm) var(--space-md)',
              borderTop: i > 0 ? '1px solid var(--color-border-subtle)' : undefined,
              background: 'var(--color-bg-primary)',
            }}
          >
            <Stack gap="xs">
              <Stack direction="row" gap="sm" align="center" justify="space-between">
                <span
                  style={{
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 'var(--font-weight-semibold)' as unknown as number,
                    color: 'var(--color-text-primary)',
                  }}
                >
                  {ws.name}
                </span>
                <WorkstreamStatusBadge status={ws.status} />
              </Stack>
              <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                Lead: {ws.lead}
              </span>
            </Stack>
          </div>
        ))}
      </div>
    </div>
  );
}

// ===== GoalsSidebar =====
function GoalsSidebar() {
  return (
    <div>
      <SectionHeader title="Goals" count={goals.length} />
      <div
        style={{
          border: '1px solid var(--color-border-subtle)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
        }}
      >
        {goals.map((goal, i) => {
          const pct = Math.min(100, (goal.current / goal.target) * 100);
          return (
            <div
              key={goal.id}
              style={{
                padding: 'var(--space-sm) var(--space-md)',
                borderTop: i > 0 ? '1px solid var(--color-border-subtle)' : undefined,
                background: 'var(--color-bg-primary)',
              }}
            >
              <Stack gap="xs">
                <Stack direction="row" gap="sm" align="center" justify="space-between">
                  <span
                    style={{
                      fontSize: 'var(--font-size-sm)',
                      fontWeight: 'var(--font-weight-medium)' as unknown as number,
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    {goal.name}
                  </span>
                  <TrendIndicator trend={goal.trend} size={14} />
                </Stack>
                <ProgressBar value={goal.current} max={goal.target} size="sm" />
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                  {goal.current}{goal.unit === '%' ? '%' : ` ${goal.unit}`} / {goal.target}
                  {goal.unit === '%' ? '%' : ` ${goal.unit}`} ({Math.round(pct)}%)
                </span>
              </Stack>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ===== MilestonesSidebar =====
function MilestonesSidebar() {
  return (
    <div>
      <SectionHeader title="Program Milestones" count={programMilestones.length} />
      <div
        style={{
          border: '1px solid var(--color-border-subtle)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
        }}
      >
        {programMilestones.map((ms, i) => (
          <div
            key={ms.id}
            style={{
              padding: 'var(--space-sm) var(--space-md)',
              borderTop: i > 0 ? '1px solid var(--color-border-subtle)' : undefined,
              background: 'var(--color-bg-primary)',
            }}
          >
            <Stack direction="row" gap="sm" align="center">
              <Flag
                size={16}
                style={{
                  color:
                    ms.status === 'completed'
                      ? 'var(--color-status-success)'
                      : ms.status === 'missed'
                        ? 'var(--color-status-error)'
                        : 'var(--color-status-warning)',
                  flexShrink: 0,
                }}
              />
              <Stack gap="xs" style={{ flex: 1 }}>
                <Stack direction="row" gap="sm" align="center" justify="space-between">
                  <span
                    style={{
                      fontSize: 'var(--font-size-sm)',
                      fontWeight: 'var(--font-weight-medium)' as unknown as number,
                      color: 'var(--color-text-primary)',
                    }}
                  >
                    {ms.title}
                  </span>
                  <Badge variant={milestoneVariant(ms.status)} size="sm">
                    {ms.status.charAt(0).toUpperCase() + ms.status.slice(1)}
                  </Badge>
                </Stack>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                  Target:{' '}
                  {new Date(ms.targetDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </Stack>
            </Stack>
          </div>
        ))}
      </div>
    </div>
  );
}

// ===== GanttView =====
function GanttView({ events }: { events: TimelineEvent[] }) {
  const weeks = getWeekColumns();

  return (
    <div style={{ overflowX: 'auto' }}>
      {/* Header row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `140px repeat(${weeks.length}, 1fr)`,
          gap: '1px',
          background: 'var(--color-border-subtle)',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          marginBottom: 'var(--space-xs)',
        }}
      >
        <div
          style={{
            padding: 'var(--space-sm)',
            background: 'var(--color-bg-secondary)',
            fontSize: 'var(--font-size-xs)',
            fontWeight: 'var(--font-weight-semibold)' as unknown as number,
            color: 'var(--color-text-secondary)',
          }}
        >
          Workstream
        </div>
        {weeks.map((week) => (
          <div
            key={week.label}
            style={{
              padding: 'var(--space-sm)',
              background: 'var(--color-bg-secondary)',
              fontSize: 'var(--font-size-xs)',
              fontWeight: 'var(--font-weight-medium)' as unknown as number,
              color: 'var(--color-text-secondary)',
              textAlign: 'center',
            }}
          >
            {week.label}
          </div>
        ))}
      </div>

      {/* Workstream rows */}
      {workstreams.map((ws) => {
        const wsEvents = events.filter((e) => e.workstreamId === ws.id);
        return (
          <div
            key={ws.id}
            style={{
              display: 'grid',
              gridTemplateColumns: `140px repeat(${weeks.length}, 1fr)`,
              gap: '1px',
              background: 'var(--color-border-subtle)',
              marginBottom: '1px',
            }}
          >
            {/* Workstream label */}
            <div
              style={{
                padding: 'var(--space-sm)',
                background: 'var(--color-bg-primary)',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-medium)' as unknown as number,
                color: 'var(--color-text-primary)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-xs)',
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 'var(--radius-full)',
                  background: workstreamColors[ws.id] ?? 'var(--color-text-tertiary)',
                  flexShrink: 0,
                }}
              />
              {ws.name}
            </div>

            {/* Week cells */}
            {weeks.map((week) => {
              const cellEvents = wsEvents.filter((e) => {
                const d = new Date(e.date);
                return d >= week.start && d <= week.end;
              });
              return (
                <div
                  key={week.label}
                  style={{
                    padding: 'var(--space-xs)',
                    background: 'var(--color-bg-primary)',
                    minHeight: 40,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 'var(--space-xs)',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {cellEvents.map((ev) => (
                    <div
                      key={ev.id}
                      title={ev.title}
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: 'var(--radius-full)',
                        background: eventTypeColor(ev.type),
                        cursor: 'default',
                        flexShrink: 0,
                      }}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        );
      })}

      {/* Legend */}
      <div
        style={{
          display: 'flex',
          gap: 'var(--space-lg)',
          marginTop: 'var(--space-md)',
          padding: 'var(--space-sm) 0',
        }}
      >
        {(['milestone', 'decision', 'risk', 'blocker'] as EventType[]).map((type) => (
          <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 'var(--radius-full)',
                background: eventTypeColor(type),
              }}
            />
            <span
              style={{
                fontSize: 'var(--font-size-xs)',
                color: 'var(--color-text-secondary)',
                textTransform: 'capitalize',
              }}
            >
              {type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ===== TimelineFeed =====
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
      {/* Vertical timeline line */}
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
              {/* Dot on timeline */}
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
                  {/* Top row: badges and time */}
                  <Stack direction="row" gap="sm" align="center" wrap>
                    <EventTypeBadge type={event.type} />
                    <Badge variant="default" size="sm">
                      {getWorkstreamName(event.workstreamId)}
                    </Badge>
                    <div style={{ flex: 1 }} />
                    <TimeAgo date={event.date} />
                  </Stack>

                  {/* Title */}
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

                  {/* Description */}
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

                  {/* Expandable comments section */}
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

// ===== Main component =====
export function SummaryPage() {
  const [view, setView] = useState<'feed' | 'gantt'>('feed');
  const { currentUser } = useCurrentUser();
  const { timelineEvents, addEventComment } = useAppData();
  const [searchValue, setSearchValue] = useState('');
  const [workstreamFilter, setWorkstreamFilter] = useState('');
  const [eventTypeFilter, setEventTypeFilter] = useState('');

  // Apply filters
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

  // Sort events by date descending
  const sortedEvents = [...filteredEvents].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  // Add comment handler
  const handleAddComment = (eventId: string, content: string) => {
    addEventComment(eventId, content, currentUser.name);
  };

  // View toggle buttons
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
      {/* Header with view toggle */}
      <PageHeader
        title="Program Summary"
        description="Timeline of events, workstream status, and program health at a glance."
        actions={viewToggle}
      />

      {/* Filter bar */}
      <FilterBar
        search={searchValue}
        onSearchChange={setSearchValue}
        workstreamFilter={workstreamFilter}
        onWorkstreamChange={setWorkstreamFilter}
        typeFilter={eventTypeFilter}
        onTypeChange={setEventTypeFilter}
      />

      {/* Main grid: timeline + sidebar */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 300px',
          gap: 'var(--space-xl)',
          flex: 1,
          minHeight: 0,
        }}
      >
        {/* Center: Timeline or Gantt */}
        <div style={{ minWidth: 0, overflowY: 'auto' }}>
          {view === 'feed' ? (
            <TimelineFeed events={sortedEvents} onAddComment={handleAddComment} />
          ) : (
            <GanttView events={sortedEvents} />
          )}
        </div>

        {/* Sidebar */}
        <div
          style={{
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-lg)',
          }}
        >
          <WorkstreamSidebar />
          <GoalsSidebar />
          <MilestonesSidebar />
        </div>
      </div>
    </Stack>
  );
}
