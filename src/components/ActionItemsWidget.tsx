import { Card, Stack, Button, Badge, EmptyState } from '../design-system';
import { SectionHeader } from '../design-system';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { useAppData } from '../hooks/useAppData';
import { workstreams } from '../data/mockData';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export function ActionItemsWidget() {
  const { currentUser } = useCurrentUser();
  const { updates, timelineEvents, decisions } = useAppData();
  const navigate = useNavigate();

  const items: { id: string; label: string; badge: string; variant: 'warning' | 'error' | 'info' }[] = [];

  if (currentUser.role === 'program-lead') {
    const reviewUpdates = updates.filter((u) => u.status === 'review');
    if (reviewUpdates.length > 0) {
      items.push({
        id: 'review-updates',
        label: `${reviewUpdates.length} update${reviewUpdates.length > 1 ? 's' : ''} awaiting review`,
        badge: 'Review',
        variant: 'warning',
      });
    }
    const blockers = timelineEvents.filter((e) => e.type === 'blocker');
    if (blockers.length > 0) {
      items.push({
        id: 'blockers',
        label: `${blockers.length} active blocker${blockers.length > 1 ? 's' : ''}`,
        badge: 'Blocker',
        variant: 'error',
      });
    }
    const pendingDecisions = decisions.filter((d) => d.status !== 'decided');
    if (pendingDecisions.length > 0) {
      items.push({
        id: 'decisions',
        label: `${pendingDecisions.length} pending decision${pendingDecisions.length > 1 ? 's' : ''}`,
        badge: 'Decision',
        variant: 'info',
      });
    }
  } else if (currentUser.role === 'workstream-lead' && currentUser.workstreamId) {
    const wsId = currentUser.workstreamId;
    const draftUpdates = updates.filter(
      (u) => u.workstreamId === wsId && (u.status === 'draft' || u.status === 'review'),
    );
    if (draftUpdates.length > 0) {
      items.push({
        id: 'draft-updates',
        label: `${draftUpdates.length} draft update${draftUpdates.length > 1 ? 's' : ''} pending`,
        badge: 'Update',
        variant: 'warning',
      });
    }
    const wsBlockers = timelineEvents.filter(
      (e) => e.workstreamId === wsId && (e.type === 'blocker' || e.type === 'risk'),
    );
    if (wsBlockers.length > 0) {
      items.push({
        id: 'ws-blockers',
        label: `${wsBlockers.length} blocker${wsBlockers.length > 1 ? 's' : ''}/risk${wsBlockers.length > 1 ? 's' : ''}`,
        badge: 'Risk',
        variant: 'error',
      });
    }
    const myDecisions = decisions.filter(
      (d) =>
        d.status !== 'decided' &&
        d.decisionMakers.includes(currentUser.name),
    );
    if (myDecisions.length > 0) {
      items.push({
        id: 'my-decisions',
        label: `${myDecisions.length} decision${myDecisions.length > 1 ? 's' : ''} need your input`,
        badge: 'Decision',
        variant: 'info',
      });
    }
  }

  return (
    <Card padding="lg">
      <SectionHeader title="Action Items" count={items.length} />
      {items.length === 0 ? (
        <EmptyState
          icon={<CheckCircle size={32} />}
          title="All caught up!"
          description="No items need your attention right now."
        />
      ) : (
        <Stack gap="sm" style={{ marginTop: 'var(--space-md)' }}>
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-md)',
                padding: 'var(--space-sm) var(--space-md)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border-subtle)',
              }}
            >
              <Badge variant={item.variant} size="sm">{item.badge}</Badge>
              <span style={{ flex: 1, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)' }}>
                {item.label}
              </span>
            </div>
          ))}
          <Stack direction="row" gap="sm" style={{ marginTop: 'var(--space-sm)' }}>
            {currentUser.role === 'workstream-lead' ? (
              <Button size="sm" onClick={() => navigate('/program/atlas/config')}>Draft Update</Button>
            ) : (
              <Button size="sm" onClick={() => navigate('/program/atlas/admin')}>Compose Program Update</Button>
            )}
            <Button size="sm" variant="secondary" onClick={() => navigate('/program/atlas/decisions')}>
              Log Decision
            </Button>
          </Stack>
        </Stack>
      )}
    </Card>
  );
}
