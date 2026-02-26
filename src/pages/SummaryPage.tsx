import { useState, useMemo } from 'react';
import { Card, Stack, Badge, ProgressBar } from '../design-system';
import { Button } from '../design-system';
import { PageHeader } from '../components/PageHeader';
import { FilterBar } from '../components/FilterBar';
import { EventTypeBadge } from '../components/EventTypeBadge';
import { WorkstreamStatusBadge } from '../components/WorkstreamStatusBadge';
import { TrendIndicator } from '../components/TrendIndicator';
import { TimeAgo } from '../components/TimeAgo';
import { CommentThread } from '../components/CommentThread';
import { StatusDot } from '../design-system';
import { Flag } from 'lucide-react';
import {
  workstreams,
  timelineEvents,
  goals,
  programMilestones,
} from '../data/mockData';
import { TimelineEvent } from '../types';

type ViewMode = 'feed' | 'gantt';

export default function SummaryPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('feed');
  const [search, setSearch] = useState('');
  const [workstreamFilter, setWorkstreamFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);
  const [eventComments, setEventComments] = useState(() => {
    const map: Record<string, TimelineEvent['comments']> = {};
    timelineEvents.forEach((e) => { map[e.id] = [...e.comments]; });
    return map;
  });

  const filteredEvents = useMemo(() => {
    return timelineEvents
      .filter((ev) => {
        if (workstreamFilter && ev.workstreamId !== workstreamFilter) return false;
        if (typeFilter && ev.type !== typeFilter) return false;
        if (search) {
          const s = search.toLowerCase();
          return ev.title.toLowerCase().includes(s) || ev.description.toLowerCase().includes(s);
        }
        return true;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [search, workstreamFilter, typeFilter]);

  const addComment = (eventId: string, content: string) => {
    setEventComments((prev) => ({
      ...prev,
      [eventId]: [
        ...(prev[eventId] || []),
        { id: `c-${Date.now()}`, author: 'You', content, timestamp: new Date().toISOString() },
      ],
    }));
  };

  // Gantt: group by workstream, columns = weeks
  const ganttWeeks = useMemo(() => {
    const weeks: string[] = [];
    const start = new Date('2026-01-12');
    for (let i = 0; i < 8; i++) {
      const d = new Date(start);
      d.setDate(d.getDate() + i * 7);
      weeks.push(d.toISOString().slice(0, 10));
    }
    return weeks;
  }, []);

  const getWeekIndex = (date: string) => {
    const d = new Date(date);
    for (let i = ganttWeeks.length - 1; i >= 0; i--) {
      if (d >= new Date(ganttWeeks[i])) return i;
    }
    return 0;
  };

  return (
    <div>
      <PageHeader
        title="Project Atlas"
        description="Internal developer tooling revamp"
        actions={
          <Stack direction="row" gap="xs">
            <Button
              variant={viewMode === 'feed' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setViewMode('feed')}
            >
              Feed
            </Button>
            <Button
              variant={viewMode === 'gantt' ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setViewMode('gantt')}
            >
              Gantt
            </Button>
          </Stack>
        }
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        workstreamFilter={workstreamFilter}
        onWorkstreamChange={setWorkstreamFilter}
        typeFilter={typeFilter}
        onTypeChange={setTypeFilter}
      />

      <div style={{ display: 'flex', gap: 'var(--space-xl)' }}>
        {/* Main content area */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {viewMode === 'feed' ? (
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

              {/* Program milestones */}
              {programMilestones
                .filter((pm) => !workstreamFilter && !typeFilter)
                .sort((a, b) => new Date(b.targetDate).getTime() - new Date(a.targetDate).getTime())
                .map((pm) => {
                  const isPast = new Date(pm.targetDate) < new Date('2026-02-25');
                  if (isPast && filteredEvents.length > 0 && new Date(pm.targetDate) < new Date(filteredEvents[0].date)) return null;
                  return (
                    <div key={pm.id} style={{ position: 'relative', marginBottom: 'var(--space-lg)' }}>
                      <div
                        style={{
                          position: 'absolute',
                          left: -21,
                          top: 14,
                          width: 22,
                          height: 22,
                          borderRadius: 'var(--radius-full)',
                          background: pm.status === 'completed' ? 'var(--color-status-success)' : 'var(--color-interactive-primary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Flag size={12} color="#fff" />
                      </div>
                      <Card padding="md" style={{ borderLeft: '3px solid var(--color-interactive-primary)' }}>
                        <Stack direction="row" align="center" gap="sm">
                          <Badge variant={pm.status === 'completed' ? 'success' : 'info'} size="sm">
                            {pm.status === 'completed' ? 'Completed' : 'Upcoming'}
                          </Badge>
                          <span style={{ fontWeight: 600, fontSize: 'var(--font-size-md)' }}>
                            {pm.title}
                          </span>
                          <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginLeft: 'auto' }}>
                            {new Date(pm.targetDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                        </Stack>
                      </Card>
                    </div>
                  );
                })}

              {/* Timeline events */}
              {filteredEvents.map((ev) => {
                const ws = workstreams.find((w) => w.id === ev.workstreamId);
                const isExpanded = expandedEvent === ev.id;
                return (
                  <div key={ev.id} style={{ position: 'relative', marginBottom: 'var(--space-lg)' }}>
                    <div
                      style={{
                        position: 'absolute',
                        left: -17,
                        top: 18,
                        width: 10,
                        height: 10,
                        borderRadius: 'var(--radius-full)',
                        background: 'var(--color-bg-primary)',
                        border: '2px solid var(--color-border-default)',
                      }}
                    />
                    <Card
                      padding="md"
                      hoverable
                      onClick={() => setExpandedEvent(isExpanded ? null : ev.id)}
                    >
                      <Stack gap="sm">
                        <Stack direction="row" align="center" gap="sm" wrap>
                          <EventTypeBadge type={ev.type} />
                          {ws && <Badge variant="default" size="sm">{ws.name}</Badge>}
                          <TimeAgo date={ev.date} />
                        </Stack>
                        <h3 style={{ fontSize: 'var(--font-size-md)', fontWeight: 600, margin: 0 }}>
                          {ev.title}
                        </h3>
                        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
                          {ev.description}
                        </p>
                        {isExpanded && (eventComments[ev.id]?.length > 0 || true) && (
                          <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: 'var(--space-md)', marginTop: 'var(--space-sm)' }}>
                            <CommentThread
                              comments={eventComments[ev.id] || []}
                              onAddComment={(content) => addComment(ev.id, content)}
                            />
                          </div>
                        )}
                      </Stack>
                    </Card>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Gantt view */
            <Card padding="lg">
              <div style={{ overflowX: 'auto' }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: `120px repeat(${ganttWeeks.length}, 1fr)`,
                  gap: 1,
                  minWidth: 600,
                }}>
                  {/* Header row */}
                  <div style={{ padding: 'var(--space-sm)', fontWeight: 600, fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                    Workstream
                  </div>
                  {ganttWeeks.map((w) => (
                    <div key={w} style={{
                      padding: 'var(--space-sm)',
                      fontSize: 'var(--font-size-xs)',
                      color: 'var(--color-text-tertiary)',
                      textAlign: 'center',
                      borderBottom: '1px solid var(--color-border-subtle)',
                    }}>
                      {new Date(w).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                  ))}

                  {/* Workstream rows */}
                  {workstreams
                    .filter((ws) => !workstreamFilter || ws.id === workstreamFilter)
                    .map((ws) => {
                      const wsEvents = filteredEvents.filter((e) => e.workstreamId === ws.id);
                      return (
                        <div key={ws.id} style={{ display: 'contents' }}>
                          <div style={{
                            padding: 'var(--space-sm)',
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 500,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--space-xs)',
                            borderBottom: '1px solid var(--color-border-subtle)',
                          }}>
                            <StatusDot status={ws.status} size={6} />
                            {ws.name}
                          </div>
                          {ganttWeeks.map((week, colIdx) => {
                            const eventsInWeek = wsEvents.filter((e) => getWeekIndex(e.date) === colIdx);
                            return (
                              <div key={week} style={{
                                padding: 'var(--space-xs)',
                                borderBottom: '1px solid var(--color-border-subtle)',
                                borderLeft: '1px solid var(--color-border-subtle)',
                                minHeight: 36,
                                display: 'flex',
                                gap: 2,
                                flexWrap: 'wrap',
                                alignItems: 'center',
                              }}>
                                {eventsInWeek.map((e) => (
                                  <div
                                    key={e.id}
                                    title={e.title}
                                    style={{
                                      width: 8,
                                      height: 8,
                                      borderRadius: 'var(--radius-full)',
                                      background: e.type === 'milestone' ? 'var(--color-status-success)'
                                        : e.type === 'blocker' ? 'var(--color-status-error)'
                                        : e.type === 'risk' ? 'var(--color-status-warning)'
                                        : 'var(--color-interactive-primary)',
                                    }}
                                  />
                                ))}
                              </div>
                            );
                          })}
                        </div>
                      );
                    })}
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Right sidebar */}
        <div style={{ width: 280, flexShrink: 0 }}>
          {/* Workstreams section */}
          <h3 style={{
            fontSize: 'var(--font-size-sm)',
            fontWeight: 600,
            color: 'var(--color-text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: 'var(--space-md)',
          }}>
            Workstreams
          </h3>
          <Stack gap="sm" style={{ marginBottom: 'var(--space-xl)' }}>
            {workstreams.map((ws) => (
              <Card key={ws.id} padding="sm">
                <Stack direction="row" align="center" justify="space-between">
                  <div>
                    <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500 }}>{ws.name}</div>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>{ws.lead}</div>
                  </div>
                  <WorkstreamStatusBadge status={ws.status} />
                </Stack>
              </Card>
            ))}
          </Stack>

          {/* Goals section */}
          <h3 style={{
            fontSize: 'var(--font-size-sm)',
            fontWeight: 600,
            color: 'var(--color-text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: 'var(--space-md)',
          }}>
            Goals
          </h3>
          <Stack gap="md">
            {goals.map((goal) => (
              <div key={goal.id}>
                <Stack direction="row" align="center" justify="space-between" style={{ marginBottom: 'var(--space-xs)' }}>
                  <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500 }}>{goal.name}</span>
                  <Stack direction="row" align="center" gap="xs">
                    <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                      {goal.current}{goal.unit === '%' ? '%' : ` ${goal.unit}`}
                    </span>
                    <TrendIndicator trend={goal.trend} size={12} />
                  </Stack>
                </Stack>
                <ProgressBar value={goal.current} max={goal.target} size="sm" />
              </div>
            ))}
          </Stack>
        </div>
      </div>
    </div>
  );
}
