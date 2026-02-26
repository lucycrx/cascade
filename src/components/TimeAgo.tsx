interface TimeAgoProps {
  date: string;
}

export function TimeAgo({ date }: TimeAgoProps) {
  const now = new Date('2026-02-25T12:00:00Z');
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);

  let text: string;
  if (diffMins < 1) text = 'just now';
  else if (diffMins < 60) text = `${diffMins}m ago`;
  else if (diffHours < 24) text = `${diffHours}h ago`;
  else if (diffDays < 7) text = `${diffDays}d ago`;
  else if (diffWeeks < 4) text = `${diffWeeks}w ago`;
  else text = then.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <time
      dateTime={date}
      title={then.toLocaleString()}
      style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}
    >
      {text}
    </time>
  );
}
