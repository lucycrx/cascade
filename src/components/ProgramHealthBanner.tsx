import { Card, Stack, StatusDot, Badge } from '../design-system';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { useAppData } from '../hooks/useAppData';
import { workstreams, programMilestones, programConfig } from '../data/mockData';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function ProgramHealthBanner() {
  const { currentUser } = useCurrentUser();
  const { timelineEvents, decisions, updates } = useAppData();

  const firstName = currentUser.name.split(' ')[0];

  // Stat 1: Workstream Health
  const onTrackCount = workstreams.filter((ws) => ws.status === 'on-track').length;

  // Stat 2: Next Milestone
  const now = new Date('2026-02-26');
  const upcomingMilestones = programMilestones
    .filter((m) => m.status === 'upcoming')
    .sort((a, b) => new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime());
  const nextMilestone = upcomingMilestones[0];
  const daysUntilMilestone = nextMilestone
    ? Math.ceil((new Date(nextMilestone.targetDate).getTime() - now.getTime()) / 86400000)
    : null;

  // Stat 3: Active Blockers/Risks
  const activeBlockersRisks = timelineEvents.filter(
    (e) => e.type === 'blocker' || e.type === 'risk',
  ).length;

  // Stat 4: Open Decisions
  const openDecisions = decisions.filter((d) => d.status !== 'decided').length;

  // Role-specific subtext
  let subtext = '';
  if (currentUser.role === 'program-lead') {
    const pendingReviews = updates.filter(
      (u) => u.status === 'draft' || u.status === 'review',
    ).length;
    subtext = `${pendingReviews} update${pendingReviews !== 1 ? 's' : ''} awaiting review`;
  } else if (currentUser.role === 'workstream-lead' && currentUser.workstreamId) {
    const ws = workstreams.find((w) => w.id === currentUser.workstreamId);
    if (ws) {
      const statusLabel = ws.status === 'on-track' ? 'on track' : ws.status === 'at-risk' ? 'at risk' : 'off track';
      subtext = `${ws.name} is ${statusLabel}`;
    }
  }

  const stats = [
    {
      label: 'Workstream Health',
      value: `${onTrackCount} of ${workstreams.length} on track`,
      extra: (
        <Stack direction="row" gap="xs" align="center">
          {workstreams.map((ws) => (
            <StatusDot key={ws.id} status={ws.status} size={8} />
          ))}
        </Stack>
      ),
    },
    {
      label: 'Next Milestone',
      value: nextMilestone ? nextMilestone.title : 'None',
      extra: daysUntilMilestone != null ? (
        <Badge variant="info" size="sm">{daysUntilMilestone} days</Badge>
      ) : null,
    },
    {
      label: 'Blockers & Risks',
      value: String(activeBlockersRisks),
      extra: activeBlockersRisks > 0 ? (
        <Badge variant="error" size="sm">Active</Badge>
      ) : (
        <Badge variant="success" size="sm">Clear</Badge>
      ),
    },
    {
      label: 'Open Decisions',
      value: String(openDecisions),
      extra: openDecisions > 0 ? (
        <Badge variant="warning" size="sm">Pending</Badge>
      ) : (
        <Badge variant="success" size="sm">All resolved</Badge>
      ),
    },
  ];

  return (
    <Card padding="lg">
      <Stack gap="lg">
        <div>
          <h2
            style={{
              fontSize: 'var(--font-size-xl)',
              fontWeight: 'var(--font-weight-semibold)' as unknown as number,
              color: 'var(--color-text-primary)',
              margin: 0,
            }}
          >
            {getGreeting()}, {firstName}
          </h2>
          <Stack direction="row" gap="sm" align="center" style={{ marginTop: 'var(--space-xs)' }}>
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
              {programConfig.name}
            </span>
            {subtext && (
              <>
                <span style={{ color: 'var(--color-text-tertiary)' }}>·</span>
                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)' }}>
                  {subtext}
                </span>
              </>
            )}
          </Stack>
          <p
            style={{
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-secondary)',
              margin: 0,
              marginTop: 'var(--space-sm)',
              lineHeight: 1.5,
            }}
          >
            {programConfig.description}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--space-md)',
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              style={{
                padding: 'var(--space-md)',
                background: 'var(--color-bg-secondary)',
                borderRadius: 'var(--radius-md)',
              }}
            >
              <div
                style={{
                  fontSize: 'var(--font-size-xs)',
                  color: 'var(--color-text-tertiary)',
                  fontWeight: 'var(--font-weight-medium)' as unknown as number,
                  marginBottom: 'var(--space-xs)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {stat.label}
              </div>
              <div
                style={{
                  fontSize: 'var(--font-size-md)',
                  fontWeight: 'var(--font-weight-semibold)' as unknown as number,
                  color: 'var(--color-text-primary)',
                  marginBottom: 'var(--space-xs)',
                }}
              >
                {stat.value}
              </div>
              {stat.extra}
            </div>
          ))}
        </div>
      </Stack>
    </Card>
  );
}
