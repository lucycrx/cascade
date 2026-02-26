import { useState } from 'react';
import { Comment } from '../types';
import { tokens, Avatar, Button } from '../design-system';

interface CommentThreadProps {
  comments: Comment[];
  onAddComment?: (content: string) => void;
}

export function CommentThread({ comments, onAddComment }: CommentThreadProps) {
  const [newComment, setNewComment] = useState('');
  const [expanded, setExpanded] = useState(comments.length <= 3);

  const visibleComments = expanded ? comments : comments.slice(0, 2);
  const hiddenCount = comments.length - 2;

  function handleSubmit() {
    if (!newComment.trim() || !onAddComment) return;
    onAddComment(newComment.trim());
    setNewComment('');
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.space.sm }}>
      {visibleComments.map((comment) => (
        <div
          key={comment.id}
          style={{
            display: 'flex',
            gap: tokens.space.sm,
            padding: tokens.space.sm,
            borderRadius: tokens.radius.md,
          }}
        >
          <Avatar name={comment.author} size={24} />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: tokens.space.sm }}>
              <span
                style={{
                  fontSize: tokens.fontSize.sm,
                  fontWeight: tokens.fontWeight.semibold,
                  color: tokens.color.textPrimary,
                }}
              >
                {comment.author}
              </span>
              <TimeAgoInline timestamp={comment.timestamp} />
            </div>
            <p
              style={{
                fontSize: tokens.fontSize.sm,
                color: tokens.color.textPrimary,
                marginTop: tokens.space.xxs,
                lineHeight: 1.4,
              }}
            >
              {comment.content}
            </p>
          </div>
        </div>
      ))}

      {!expanded && hiddenCount > 0 && (
        <button
          onClick={() => setExpanded(true)}
          style={{
            background: 'none',
            border: 'none',
            color: tokens.color.interactivePrimary,
            fontSize: tokens.fontSize.sm,
            fontWeight: tokens.fontWeight.medium,
            padding: `${tokens.space.xs} ${tokens.space.sm}`,
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          Show {hiddenCount} more {hiddenCount === 1 ? 'comment' : 'comments'}
        </button>
      )}

      {onAddComment && (
        <div style={{ display: 'flex', gap: tokens.space.sm, marginTop: tokens.space.xs }}>
          <input
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit(); } }}
            placeholder="Add a comment..."
            style={{
              flex: 1,
              padding: `${tokens.space.sm} ${tokens.space.md}`,
              border: `1px solid ${tokens.color.borderDefault}`,
              borderRadius: tokens.radius.full,
              fontSize: tokens.fontSize.sm,
              color: tokens.color.textPrimary,
              background: tokens.color.bgSecondary,
              outline: 'none',
            }}
          />
          <Button size="sm" onClick={handleSubmit} disabled={!newComment.trim()}>
            Post
          </Button>
        </div>
      )}
    </div>
  );
}

function TimeAgoInline({ timestamp }: { timestamp: string }) {
  const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);
  let text: string;
  if (seconds < 60) text = 'just now';
  else if (seconds < 3600) text = `${Math.floor(seconds / 60)}m ago`;
  else if (seconds < 86400) text = `${Math.floor(seconds / 3600)}h ago`;
  else text = `${Math.floor(seconds / 86400)}d ago`;

  return (
    <span style={{ fontSize: tokens.fontSize.xs, color: tokens.color.textTertiary }}>
      {text}
    </span>
  );
}
