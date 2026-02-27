import { Card, Stack, Badge } from '../design-system';
import { SectionHeader } from '../design-system';
import { programMilestones } from '../data/mockData';

export function MilestonesWidget() {
  const sorted = [...programMilestones].sort(
    (a, b) => new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime(),
  );

  const now = new Date('2026-02-26');
  const earliest = new Date(sorted[0].targetDate);
  const latest = new Date(sorted[sorted.length - 1].targetDate);
  const totalRange = latest.getTime() - earliest.getTime();

  const nextUpcoming = sorted.find((m) => m.status === 'upcoming');
  const daysUntilNext = nextUpcoming
    ? Math.ceil((new Date(nextUpcoming.targetDate).getTime() - now.getTime()) / 86400000)
    : null;

  function milestoneVariant(status: string): 'success' | 'error' | 'info' {
    if (status === 'completed') return 'success';
    if (status === 'missed') return 'error';
    return 'info';
  }

  return (
    <Card padding="lg">
      <SectionHeader title="Milestones" count={programMilestones.length} />

      {/* Horizontal timeline */}
      <div
        style={{
          position: 'relative',
          height: 80,
          marginTop: 'var(--space-lg)',
          marginBottom: 'var(--space-md)',
        }}
      >
        {/* Timeline line */}
        <div
          style={{
            position: 'absolute',
            top: 20,
            left: 0,
            right: 0,
            height: 2,
            background: 'var(--color-border-default)',
          }}
        />

        {/* Milestone dots */}
        {sorted.map((ms) => {
          const pos = totalRange > 0
            ? ((new Date(ms.targetDate).getTime() - earliest.getTime()) / totalRange) * 100
            : 50;
          const isNext = nextUpcoming?.id === ms.id;
          return (
            <div
              key={ms.id}
              style={{
                position: 'absolute',
                left: `${Math.min(95, Math.max(5, pos))}%`,
                top: 0,
                transform: 'translateX(-50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  width: isNext ? 16 : 12,
                  height: isNext ? 16 : 12,
                  borderRadius: 'var(--radius-full)',
                  background:
                    ms.status === 'completed'
                      ? 'var(--color-status-success)'
                      : ms.status === 'missed'
                        ? 'var(--color-status-error)'
                        : 'var(--color-interactive-primary)',
                  border: isNext ? '3px solid var(--color-bg-primary)' : undefined,
                  boxShadow: isNext ? '0 0 0 2px var(--color-interactive-primary)' : undefined,
                  marginTop: isNext ? 10 : 14,
                }}
              />
              <span
                style={{
                  fontSize: 'var(--font-size-xs)',
                  color: isNext ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)',
                  fontWeight: isNext ? 600 : 400,
                  marginTop: 'var(--space-xs)',
                  whiteSpace: 'nowrap',
                  maxWidth: 80,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  textAlign: 'center',
                }}
              >
                {ms.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* Next milestone callout */}
      {nextUpcoming && daysUntilNext != null && (
        <Stack direction="row" gap="sm" align="center">
          <Badge variant="info" size="sm">{daysUntilNext} days</Badge>
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            until {nextUpcoming.title}
          </span>
        </Stack>
      )}

      {/* Legend */}
      <Stack direction="row" gap="md" style={{ marginTop: 'var(--space-md)' }}>
        {sorted.map((ms) => (
          <Badge key={ms.id} variant={milestoneVariant(ms.status)} size="sm">
            {ms.status.charAt(0).toUpperCase() + ms.status.slice(1)}
          </Badge>
        ))}
      </Stack>
    </Card>
  );
}
