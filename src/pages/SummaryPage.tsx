import { useState } from 'react';
import { tokens, Card, Badge, ProgressBar } from '../design-system';
import { Stack } from '../design-system/Stack';
import { PageHeader } from '../components/PageHeader';
import { FilterBar, FilterConfig } from '../components/FilterBar';
import { EventTypeBadge } from '../components/EventTypeBadge';
import { WorkstreamStatusBadge } from '../components/WorkstreamStatusBadge';
import { CommentThread } from '../components/CommentThread';
import { TimeAgo } from '../components/TimeAgo';
import { TrendIndicator } from '../components/TrendIndicator';
import { workstreams, timelineEvents, goals, programMilestones } from '../data/mockData';
import { TimelineEvent, EventType, Comment } from '../types';
import { Flag } from 'lucide-react';

type ViewMode = 'feed' | 'gantt';

export function SummaryPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('feed');
  const [search, setSearch] = useState('');
  const [filterWorkstream, setFilterWorkstream] = useState('');
  const [filterType, setFilterType] = useState('');
  const [events, setEvents] = useState(timelineEvents);

  const filters: FilterConfig[] = [
    {
      id: 'workstream',
      label: 'All Workstreams',
      value: filterWorkstream,
      options: workstreams.map((ws) => ({ label: ws.name, value: ws.id })),
    },
    {
      id: 'type',
      label: 'All Types',
      value: filterType,
      options: [
        { label: 'Milestone', value: 'milestone' },
        { label: 'Blocker', value: 'blocker' },
        { label: 'Risk', value: 'risk' },
        { label: 'Decision', value: 'decision' },
      ],
    },
  ];

  const filteredEvents = events
    .filter((evt) => {
      if (filterWorkstream && evt.workstreamId !== filterWorkstream) return false;
      if (filterType && evt.type !== filterType) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          evt.title.toLowerCase().includes(q) ||
          evt.description.toLowerCase().includes(q)
        );
      }
      return true;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleFilterChange = (id: string, value: string) => {
    if (id === 'workstream') setFilterWorkstream(value);
    if (id === 'type') setFilterType(value);
  };

  const handleAddComment = (eventId: string, content: string) => {
    setEvents((prev) =>
      prev.map((evt) =>
        evt.id === eventId
          ? {
              ...evt,
              comments: [
                ...evt.comments,
                {
                  id: `c-${Date.now()}`,
                  author: 'You',
                  content,
                  timestamp: new Date().toISOString(),
                },
              ],
            }
          : evt,
      ),
    );
  };

  return (
    <div>
      <PageHeader
        title="Summary"
        description="Program overview and timeline"
        actions={
          <div
            style={{
              display: 'flex',
              background: tokens.color.bgTertiary,
              borderRadius: tokens.radius.md,
              padding: tokens.space.xxs,
            }}
          >
            {(['feed', 'gantt'] as ViewMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                style={{
                  padding: `${tokens.space.xs} ${tokens.space.md}`,
                  border: 'none',
                  borderRadius: tokens.radius.sm,
                  background: viewMode === mode ? tokens.color.bgPrimary : 'transparent',
                  boxShadow: viewMode === mode ? tokens.shadow.sm : 'none',
                  color: viewMode === mode ? tokens.color.textPrimary : tokens.color.textSecondary,
                  fontSize: tokens.fontSize.sm,
                  fontWeight: tokens.fontWeight.medium,
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                }}
              >
                {mode}
              </button>
            ))}
          </div>
        }
      />

      <FilterBar
        filters={filters}
        searchValue={search}
        onSearchChange={setSearch}
        onFilterChange={handleFilterChange}
        searchPlaceholder="Search events..."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 300px',
          gap: tokens.space.xl,
          marginTop: tokens.space.xl,
        }}
      >
        <div>
          {viewMode === 'feed' ? (
            <TimelineFeed events={filteredEvents} onAddComment={handleAddComment} />
          ) : (
            <GanttView events={filteredEvents} />
          )}
        </div>

        <Stack gap={tokens.space.lg}>
          <WorkstreamSidebar />
          <GoalsSidebar />
          <MilestonesSidebar />
        </Stack>
      </div>
    </div>
  );
}

// ── Timeline Feed ────────────────────────────────────────

function TimelineFeed({
  events,
  onAddComment,
}: {
  events: TimelineEvent[];
  onAddComment: (eventId: string, content: string) => void;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (events.length === 0) {
    return (
      <div style={{ padding: tokens.space.xxl, textAlign: 'center', color: tokens.color.textTertiary }}>
        No events match your filters.
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', paddingLeft: tokens.space.xl }}>
      <div
        style={{
          position: 'absolute',
          left: 11,
          top: 0,
          bottom: 0,
          width: 2,
          background: tokens.color.borderSubtle,
        }}
      />
      <Stack gap={tokens.space.lg}>
        {events.map((event) => {
          const ws = workstreams.find((w) => w.id === event.workstreamId);
          const isExpanded = expandedId === event.id;

          return (
            <div key={event.id} style={{ position: 'relative' }}>
              <div
                style={{
                  position: 'absolute',
                  left: -20,
                  top: tokens.space.lg,
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: tokens.color.interactivePrimary,
                  border: `2px solid ${tokens.color.bgPrimary}`,
                }}
              />
              <Card>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: tokens.space.sm,
                  }}
                >
                  <Stack direction="row" gap={tokens.space.sm} align="center">
                    <EventTypeBadge type={event.type} />
                    {ws && <Badge variant="default">{ws.name}</Badge>}
                  </Stack>
                  <TimeAgo timestamp={event.date} />
                </div>
                <h3
                  style={{
                    fontSize: tokens.fontSize.md,
                    fontWeight: tokens.fontWeight.semibold,
                    margin: 0,
                    marginBottom: tokens.space.xs,
                  }}
                >
                  {event.title}
                </h3>
                <p
                  style={{
                    fontSize: tokens.fontSize.sm,
                    color: tokens.color.textSecondary,
                    lineHeight: 1.5,
                    margin: 0,
                  }}
                >
                  {event.description}
                </p>

                {event.comments.length > 0 && (
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : event.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: tokens.color.interactivePrimary,
                      fontSize: tokens.fontSize.sm,
                      fontWeight: tokens.fontWeight.medium,
                      padding: 0,
                      marginTop: tokens.space.sm,
                      cursor: 'pointer',
                    }}
                  >
                    {isExpanded ? 'Hide' : `${event.comments.length}`} comment{event.comments.length !== 1 ? 's' : ''}
                  </button>
                )}

                {(isExpanded || event.comments.length === 0) && (
                  <div style={{ marginTop: tokens.space.md, borderTop: `1px solid ${tokens.color.borderSubtle}`, paddingTop: tokens.space.md }}>
                    <CommentThread
                      comments={event.comments}
                      onAddComment={(content) => onAddComment(event.id, content)}
                    />
                  </div>
                )}
              </Card>
            </div>
          );
        })}
      </Stack>
    </div>
  );
}

// ── Gantt View ───────────────────────────────────────────

function GanttView({ events }: { events: TimelineEvent[] }) {
  const now = new Date();
  const weeksBack = 8;
  const weeks: Date[] = [];
  for (let i = weeksBack; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i * 7);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - d.getDay());
    weeks.push(d);
  }

  const startDate = weeks[0];
  const endDate = new Date(weeks[weeks.length - 1]);
  endDate.setDate(endDate.getDate() + 7);
  const totalMs = endDate.getTime() - startDate.getTime();

  const typeColors: Record<EventType, string> = {
    milestone: 'var(--color-status-success)',
    blocker: 'var(--color-status-error)',
    risk: 'var(--color-status-warning)',
    decision: 'var(--color-interactive-primary)',
  };

  return (
    <Card padding={tokens.space.lg}>
      <div style={{ overflowX: 'auto' }}>
        <div style={{ minWidth: 600 }}>
          {/* Week headers */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `120px 1fr`,
              borderBottom: `1px solid ${tokens.color.borderSubtle}`,
              paddingBottom: tokens.space.sm,
              marginBottom: tokens.space.sm,
            }}
          >
            <div style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textTertiary, fontWeight: tokens.fontWeight.medium }}>
              Workstream
            </div>
            <div style={{ display: 'flex', position: 'relative' }}>
              {weeks.map((week, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    fontSize: tokens.fontSize.xs,
                    color: tokens.color.textTertiary,
                    textAlign: 'center',
                  }}
                >
                  {week.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </div>
              ))}
            </div>
          </div>

          {/* Rows */}
          {workstreams.map((ws) => {
            const wsEvents = events.filter((e) => e.workstreamId === ws.id);
            return (
              <div
                key={ws.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: `120px 1fr`,
                  alignItems: 'center',
                  padding: `${tokens.space.sm} 0`,
                  borderBottom: `1px solid ${tokens.color.borderSubtle}`,
                  minHeight: 36,
                }}
              >
                <div style={{ fontSize: tokens.fontSize.sm, fontWeight: tokens.fontWeight.medium, color: tokens.color.textPrimary }}>
                  {ws.name}
                </div>
                <div style={{ position: 'relative', height: 20 }}>
                  {wsEvents.map((evt) => {
                    const evtDate = new Date(evt.date).getTime();
                    if (evtDate < startDate.getTime() || evtDate > endDate.getTime()) return null;
                    const leftPct = ((evtDate - startDate.getTime()) / totalMs) * 100;
                    return (
                      <div
                        key={evt.id}
                        title={`${evt.title} (${evt.type})`}
                        style={{
                          position: 'absolute',
                          left: `${leftPct}%`,
                          top: 2,
                          width: 16,
                          height: 16,
                          borderRadius: evt.type === 'milestone' ? '50%' : tokens.radius.sm,
                          background: typeColors[evt.type],
                          transform: 'translateX(-50%)',
                          cursor: 'pointer',
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Legend */}
          <div style={{ display: 'flex', gap: tokens.space.lg, marginTop: tokens.space.md, paddingTop: tokens.space.sm }}>
            {(Object.entries(typeColors) as [EventType, string][]).map(([type, color]) => (
              <div key={type} style={{ display: 'flex', alignItems: 'center', gap: tokens.space.xs }}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: type === 'milestone' ? '50%' : 2,
                    background: color,
                  }}
                />
                <span style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textSecondary, textTransform: 'capitalize' }}>
                  {type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

// ── Sidebars ─────────────────────────────────────────────

function WorkstreamSidebar() {
  return (
    <Card>
      <h3
        style={{
          fontSize: tokens.fontSize.sm,
          fontWeight: tokens.fontWeight.semibold,
          color: tokens.color.textSecondary,
          marginBottom: tokens.space.md,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        Workstreams
      </h3>
      <Stack gap={tokens.space.sm}>
        {workstreams.map((ws) => (
          <div
            key={ws.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: `${tokens.space.sm} ${tokens.space.md}`,
              borderRadius: tokens.radius.md,
              background: tokens.color.bgSecondary,
            }}
          >
            <span style={{ fontSize: tokens.fontSize.sm, fontWeight: tokens.fontWeight.medium }}>
              {ws.name}
            </span>
            <WorkstreamStatusBadge status={ws.status} />
          </div>
        ))}
      </Stack>
    </Card>
  );
}

function GoalsSidebar() {
  return (
    <Card>
      <h3
        style={{
          fontSize: tokens.fontSize.sm,
          fontWeight: tokens.fontWeight.semibold,
          color: tokens.color.textSecondary,
          marginBottom: tokens.space.md,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        Goals
      </h3>
      <Stack gap={tokens.space.md}>
        {goals.slice(0, 5).map((goal) => (
          <div key={goal.id}>
            <div style={{ display: 'flex', alignItems: 'center', gap: tokens.space.xs, marginBottom: tokens.space.xs }}>
              <TrendIndicator trend={goal.trend} size={12} />
              <span style={{ fontSize: tokens.fontSize.sm, flex: 1 }}>{goal.name}</span>
              <span style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textTertiary }}>
                {goal.current}/{goal.target} {goal.unit}
              </span>
            </div>
            <ProgressBar
              value={goal.current}
              max={goal.target}
              showPercent={false}
              color={
                goal.current >= goal.target
                  ? tokens.color.statusSuccess
                  : goal.current >= goal.target * 0.5
                    ? tokens.color.interactivePrimary
                    : tokens.color.statusWarning
              }
            />
          </div>
        ))}
      </Stack>
    </Card>
  );
}

function MilestonesSidebar() {
  const statusColors: Record<string, string> = {
    completed: tokens.color.statusSuccess,
    upcoming: tokens.color.interactivePrimary,
    missed: tokens.color.statusError,
  };

  return (
    <Card>
      <h3
        style={{
          fontSize: tokens.fontSize.sm,
          fontWeight: tokens.fontWeight.semibold,
          color: tokens.color.textSecondary,
          marginBottom: tokens.space.md,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        Program Milestones
      </h3>
      <Stack gap={tokens.space.sm}>
        {programMilestones.map((m) => (
          <div
            key={m.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: tokens.space.sm,
              padding: `${tokens.space.sm} 0`,
            }}
          >
            <Flag size={14} style={{ color: statusColors[m.status], flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: tokens.fontSize.sm, fontWeight: tokens.fontWeight.medium }}>
                {m.title}
              </div>
              <div style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textTertiary }}>
                {new Date(m.targetDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
            </div>
            <Badge variant={m.status === 'completed' ? 'success' : m.status === 'missed' ? 'error' : 'default'}>
              {m.status}
            </Badge>
          </div>
        ))}
      </Stack>
    </Card>
  );
}
