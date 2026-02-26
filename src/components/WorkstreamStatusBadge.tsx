import { WorkstreamStatus } from '../types';
import { Badge } from '../design-system';

const statusConfig: Record<WorkstreamStatus, { label: string; variant: 'success' | 'warning' | 'error' }> = {
  'on-track': { label: 'On Track', variant: 'success' },
  'at-risk': { label: 'At Risk', variant: 'warning' },
  'off-track': { label: 'Off Track', variant: 'error' },
};

interface WorkstreamStatusBadgeProps {
  status: WorkstreamStatus;
}

export function WorkstreamStatusBadge({ status }: WorkstreamStatusBadgeProps) {
  const config = statusConfig[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
