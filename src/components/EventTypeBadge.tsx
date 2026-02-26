import { Flag, AlertCircle, AlertTriangle, Scale } from 'lucide-react';
import { Badge } from '../design-system';
import { EventType } from '../types';

interface EventTypeBadgeProps {
  type: EventType;
}

const config: Record<EventType, { label: string; variant: 'success' | 'error' | 'warning' | 'info'; icon: typeof Flag }> = {
  milestone: { label: 'Milestone', variant: 'success', icon: Flag },
  blocker: { label: 'Blocker', variant: 'error', icon: AlertCircle },
  risk: { label: 'Risk', variant: 'warning', icon: AlertTriangle },
  decision: { label: 'Decision', variant: 'info', icon: Scale },
};

export function EventTypeBadge({ type }: EventTypeBadgeProps) {
  const { label, variant, icon: Icon } = config[type];
  return (
    <Badge variant={variant} size="sm">
      <Icon size={12} />
      {label}
    </Badge>
  );
}
