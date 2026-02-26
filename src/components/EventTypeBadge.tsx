import { EventType } from '../types';
import { Flag, AlertCircle, AlertTriangle, Scale } from 'lucide-react';
import { Badge } from '../design-system';

const eventConfig: Record<EventType, {
  label: string;
  variant: 'success' | 'error' | 'warning' | 'primary';
  Icon: typeof Flag;
}> = {
  milestone: { label: 'Milestone', variant: 'success', Icon: Flag },
  blocker: { label: 'Blocker', variant: 'error', Icon: AlertCircle },
  risk: { label: 'Risk', variant: 'warning', Icon: AlertTriangle },
  decision: { label: 'Decision', variant: 'primary', Icon: Scale },
};

interface EventTypeBadgeProps {
  type: EventType;
}

export function EventTypeBadge({ type }: EventTypeBadgeProps) {
  const config = eventConfig[type];
  const { Icon } = config;
  return (
    <Badge variant={config.variant}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        <Icon size={12} />
        {config.label}
      </span>
    </Badge>
  );
}
