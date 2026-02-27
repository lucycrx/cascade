import { useState } from 'react';
import { Stack, Badge } from '../design-system';
import { WorkstreamStatusBadge } from './WorkstreamStatusBadge';
import { useAppData } from '../hooks/useAppData';
import { workstreams } from '../data/mockData';
import { workstreamColors } from '../utils/workstreamColors';
import { TimelineEvent, EventType, DeliverableStatus } from '../types';
import { ChevronRight, ChevronDown } from 'lucide-react';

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

function deliverableStatusColor(status: DeliverableStatus): string {
  const map: Record<DeliverableStatus, string> = {
    'not-started': 'var(--color-border-default)',
    'in-progress': 'var(--color-interactive-primary)',
    'completed': 'var(--color-status-success)',
    'blocked': 'var(--color-status-error)',
  };
  return map[status];
}

export function GanttChart({ events }: { events: TimelineEvent[] }) {
  const { deliverables } = useAppData();
  const weeks = getWeekColumns();
  const [expandedWs, setExpandedWs] = useState<Set<string>>(new Set());
  const timelineStart = weeks[0].start.getTime();
  const timelineEnd = weeks[weeks.length - 1].end.getTime();
  const totalMs = timelineEnd - timelineStart;

  const toggleExpanded = (wsId: string) => {
    setExpandedWs((prev) => {
      const next = new Set(prev);
      if (next.has(wsId)) next.delete(wsId);
      else next.add(wsId);
      return next;
    });
  };

  return (
    <div style={{ overflowX: 'auto' }}>
      {/* Header row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `180px repeat(${weeks.length}, 1fr)`,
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
        const wsDeliverables = deliverables.filter((d) => d.workstreamId === ws.id);
        const isExpanded = expandedWs.has(ws.id);
        const ChevronIcon = isExpanded ? ChevronDown : ChevronRight;

        return (
          <div key={ws.id}>
            {/* Workstream header row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `180px repeat(${weeks.length}, 1fr)`,
                gap: '1px',
                background: 'var(--color-border-subtle)',
                marginBottom: '1px',
              }}
            >
              {/* Workstream label */}
              <div
                onClick={() => toggleExpanded(ws.id)}
                style={{
                  padding: 'var(--space-sm)',
                  background: 'var(--color-bg-primary)',
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-medium)' as unknown as number,
                  color: 'var(--color-text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-xs)',
                  cursor: 'pointer',
                  userSelect: 'none',
                }}
              >
                <ChevronIcon size={14} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0 }} />
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 'var(--radius-full)',
                    background: workstreamColors[ws.id] ?? 'var(--color-text-tertiary)',
                    flexShrink: 0,
                  }}
                />
                <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {ws.name}
                </span>
                <WorkstreamStatusBadge status={ws.status} />
              </div>

              {/* Week cells with event dots */}
              {weeks.map((week) => {
                const cellEvents = wsEvents.filter((e) => {
                  const d = new Date(e.date);
                  return d >= week.start && d <= week.end;
                });

                // Aggregated bar for collapsed state
                let barStyle: React.CSSProperties | null = null;
                if (!isExpanded && wsDeliverables.length > 0) {
                  const minStart = Math.min(...wsDeliverables.map((d) => new Date(d.startDate).getTime()));
                  const maxEnd = Math.max(...wsDeliverables.map((d) => new Date(d.endDate).getTime()));
                  const weekStart = week.start.getTime();
                  const weekEnd = week.end.getTime();
                  if (maxEnd >= weekStart && minStart <= weekEnd) {
                    const clampedStart = Math.max(minStart, weekStart);
                    const clampedEnd = Math.min(maxEnd, weekEnd);
                    const weekDuration = weekEnd - weekStart;
                    const left = ((clampedStart - weekStart) / weekDuration) * 100;
                    const width = ((clampedEnd - clampedStart) / weekDuration) * 100;
                    barStyle = {
                      position: 'absolute',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      left: `${left}%`,
                      width: `${width}%`,
                      height: 6,
                      borderRadius: 'var(--radius-sm)',
                      background: workstreamColors[ws.id] ?? 'var(--color-text-tertiary)',
                      opacity: 0.3,
                    };
                  }
                }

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
                      position: 'relative',
                    }}
                  >
                    {barStyle && <div style={barStyle} />}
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
                          zIndex: 1,
                        }}
                      />
                    ))}
                  </div>
                );
              })}
            </div>

            {/* Expanded deliverable rows */}
            {isExpanded &&
              wsDeliverables.map((del) => (
                <div
                  key={del.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: `180px repeat(${weeks.length}, 1fr)`,
                    gap: '1px',
                    background: 'var(--color-border-subtle)',
                    marginBottom: '1px',
                  }}
                >
                  {/* Deliverable label */}
                  <div
                    style={{
                      padding: 'var(--space-xs) var(--space-sm)',
                      paddingLeft: 'var(--space-xl)',
                      background: 'var(--color-bg-secondary)',
                      fontSize: 'var(--font-size-xs)',
                      color: 'var(--color-text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {del.title}
                  </div>

                  {/* Deliverable bar spanning week cells */}
                  {weeks.map((week) => {
                    const delStart = new Date(del.startDate).getTime();
                    const delEnd = new Date(del.endDate).getTime();
                    const weekStart = week.start.getTime();
                    const weekEnd = week.end.getTime();

                    // Check if deliverable overlaps this week
                    if (delEnd < weekStart || delStart > weekEnd) {
                      return (
                        <div
                          key={week.label}
                          style={{
                            background: 'var(--color-bg-secondary)',
                            minHeight: 32,
                          }}
                        />
                      );
                    }

                    const clampedStart = Math.max(delStart, weekStart);
                    const clampedEnd = Math.min(delEnd, weekEnd);
                    const weekDuration = weekEnd - weekStart;
                    const left = ((clampedStart - weekStart) / weekDuration) * 100;
                    const width = ((clampedEnd - clampedStart) / weekDuration) * 100;
                    const barColor = deliverableStatusColor(del.status);

                    return (
                      <div
                        key={week.label}
                        style={{
                          background: 'var(--color-bg-secondary)',
                          minHeight: 32,
                          position: 'relative',
                          padding: 'var(--space-xs)',
                        }}
                      >
                        {/* Background bar */}
                        <div
                          title={`${del.title} — ${del.progress}% complete${del.assignee ? ` (${del.assignee})` : ''}\n${del.startDate} → ${del.endDate}`}
                          style={{
                            position: 'absolute',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            left: `${left}%`,
                            width: `${width}%`,
                            height: 16,
                            borderRadius: 'var(--radius-sm)',
                            background: barColor,
                            opacity: 0.2,
                            overflow: 'hidden',
                          }}
                        >
                          {/* Progress fill */}
                          <div
                            style={{
                              width: `${del.progress}%`,
                              height: '100%',
                              background: barColor,
                              opacity: 1,
                              borderRadius: 'var(--radius-sm)',
                            }}
                          />
                        </div>
                        {/* Solid progress portion */}
                        <div
                          style={{
                            position: 'absolute',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            left: `${left}%`,
                            width: `${(width * del.progress) / 100}%`,
                            height: 16,
                            borderRadius: 'var(--radius-sm)',
                            background: barColor,
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              ))}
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
          flexWrap: 'wrap',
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
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', textTransform: 'capitalize' }}>
              {type}
            </span>
          </div>
        ))}
        <div style={{ width: 1, height: 14, background: 'var(--color-border-default)' }} />
        {(['not-started', 'in-progress', 'completed', 'blocked'] as DeliverableStatus[]).map((status) => (
          <div key={status} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)' }}>
            <span
              style={{
                width: 10,
                height: 6,
                borderRadius: 2,
                background: deliverableStatusColor(status),
              }}
            />
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', textTransform: 'capitalize' }}>
              {status.replace('-', ' ')}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
