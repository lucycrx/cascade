import { WorkstreamStatus } from '../types';

interface StatusDotProps {
  status: WorkstreamStatus;
  size?: number;
}

export function StatusDot({ status, size = 8 }: StatusDotProps) {
  const colorMap: Record<WorkstreamStatus, string> = {
    'on-track': 'var(--color-status-success)',
    'at-risk': 'var(--color-status-warning)',
    'off-track': 'var(--color-status-error)',
  };

  return (
    <span
      aria-label={status}
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: 'var(--radius-full)',
        background: colorMap[status],
        flexShrink: 0,
      }}
    />
  );
}
