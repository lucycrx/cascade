import { Badge } from '../design-system';
import { DecisionStatus } from '../types';

interface DecisionStatusBadgeProps {
  status: DecisionStatus;
}

const config: Record<DecisionStatus, { label: string; variant: 'default' | 'info' | 'warning' | 'success' }> = {
  proposed: { label: 'Proposed', variant: 'default' },
  discussing: { label: 'Discussing', variant: 'info' },
  decided: { label: 'Decided', variant: 'success' },
  revisited: { label: 'Revisited', variant: 'warning' },
};

export function DecisionStatusBadge({ status }: DecisionStatusBadgeProps) {
  const { label, variant } = config[status];
  return <Badge variant={variant} size="sm">{label}</Badge>;
}
