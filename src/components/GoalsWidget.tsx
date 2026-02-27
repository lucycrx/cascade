import { Card, Stack, ProgressBar } from '../design-system';
import { SectionHeader } from '../design-system';
import { TrendIndicator } from './TrendIndicator';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { goals } from '../data/mockData';

export function GoalsWidget() {
  const { currentUser } = useCurrentUser();

  const filteredGoals = currentUser.role === 'workstream-lead' && currentUser.workstreamId
    ? goals.filter((g) => g.workstreamIds?.includes(currentUser.workstreamId!))
    : goals;

  const onTrackGoals = filteredGoals.filter((g) => (g.current / g.target) >= 0.75);
  const onTrackText = `${onTrackGoals.length} of ${filteredGoals.length} goals on track`;

  const grouped = {
    up: filteredGoals.filter((g) => g.trend === 'up'),
    down: filteredGoals.filter((g) => g.trend === 'down'),
    flat: filteredGoals.filter((g) => g.trend === 'flat'),
  };

  const trendLabels: Record<string, string> = {
    up: 'Improving',
    down: 'Needs Attention',
    flat: 'Steady',
  };

  return (
    <Card padding="lg">
      <SectionHeader title="Goals" count={filteredGoals.length} />
      <div
        style={{
          fontSize: 'var(--font-size-sm)',
          color: 'var(--color-text-secondary)',
          marginTop: 'var(--space-sm)',
          marginBottom: 'var(--space-md)',
        }}
      >
        {onTrackText}
      </div>
      <Stack gap="md">
        {(['down', 'up', 'flat'] as const).map((trend) => {
          const group = grouped[trend];
          if (group.length === 0) return null;
          return (
            <div key={trend}>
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
                {trendLabels[trend]}
              </div>
              <Stack gap="sm">
                {group.map((goal) => {
                  const pct = Math.min(100, (goal.current / goal.target) * 100);
                  return (
                    <div
                      key={goal.id}
                      style={{
                        padding: 'var(--space-sm)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border-subtle)',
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
              </Stack>
            </div>
          );
        })}
      </Stack>
    </Card>
  );
}
