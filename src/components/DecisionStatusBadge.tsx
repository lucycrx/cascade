import { DecisionStatus } from '../types';
import { Badge } from '../design-system';

const statusConfig: Record<DecisionStatus, { label: string; variant: 'default' | 'primary' | 'success' | 'warning' }> = {
  proposed: { label: 'Proposed', variant: 'default' },
  discussing: { label: 'Discussing', variant: 'primary' },
  decided: { label: 'Decided', variant: 'success' },
  revisited: { label: 'Revisited', variant: 'warning' },
};

interface DecisionStatusBadgeProps {
  status: DecisionStatus;
}

export function DecisionStatusBadge({ status }: DecisionStatusBadgeProps) {
  const config = statusConfig[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
