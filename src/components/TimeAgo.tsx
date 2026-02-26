import { tokens } from '../design-system';

interface TimeAgoProps {
  timestamp: string;
}

export function TimeAgo({ timestamp }: TimeAgoProps) {
  const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);
  let text: string;
  if (seconds < 60) text = 'just now';
  else if (seconds < 3600) text = `${Math.floor(seconds / 60)}m ago`;
  else if (seconds < 86400) text = `${Math.floor(seconds / 3600)}h ago`;
  else if (seconds < 604800) text = `${Math.floor(seconds / 86400)}d ago`;
  else {
    text = new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  }

  return (
    <time
      dateTime={timestamp}
      title={new Date(timestamp).toLocaleString()}
      style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textTertiary }}
    >
      {text}
    </time>
  );
}
