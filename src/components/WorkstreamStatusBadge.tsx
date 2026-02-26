import { Badge } from '../design-system';
import { StatusDot } from '../design-system';
import { WorkstreamStatus } from '../types';

interface WorkstreamStatusBadgeProps {
  status: WorkstreamStatus;
}

const statusLabels: Record<WorkstreamStatus, string> = {
  'on-track': 'On Track',
  'at-risk': 'At Risk',
  'off-track': 'Off Track',
};

const statusVariants: Record<WorkstreamStatus, 'success' | 'warning' | 'error'> = {
  'on-track': 'success',
  'at-risk': 'warning',
  'off-track': 'error',
};

export function WorkstreamStatusBadge({ status }: WorkstreamStatusBadgeProps) {
  return (
    <Badge variant={statusVariants[status]} size="sm">
      <StatusDot status={status} size={6} />
      {statusLabels[status]}
    </Badge>
  );
}
