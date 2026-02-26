import { useState } from 'react';
import { Comment } from '../types';
import { Avatar, Button } from '../design-system';
import { Stack } from '../design-system';
import { TimeAgo } from './TimeAgo';

interface CommentThreadProps {
  comments: Comment[];
  onAddComment?: (content: string) => void;
}

export function CommentThread({ comments, onAddComment }: CommentThreadProps) {
  const [newComment, setNewComment] = useState('');

  const handleSubmit = () => {
    if (newComment.trim() && onAddComment) {
      onAddComment(newComment.trim());
      setNewComment('');
    }
  };

  return (
    <Stack gap="md">
      {comments.map((comment) => (
        <div key={comment.id} style={{ display: 'flex', gap: 'var(--space-sm)' }}>
          <Avatar name={comment.author} size={28} />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-sm)' }}>
              <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>
                {comment.author}
              </span>
              <TimeAgo date={comment.timestamp} />
            </div>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-primary)', margin: 0, marginTop: 'var(--space-xs)' }}>
              {comment.content}
            </p>
          </div>
        </div>
      ))}
      {onAddComment && (
        <div style={{ display: 'flex', gap: 'var(--space-sm)', marginTop: 'var(--space-sm)' }}>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            rows={2}
            onKeyDown={(e) => { if (e.key === 'Enter' && e.metaKey) handleSubmit(); }}
            style={{
              flex: 1,
              padding: 'var(--space-sm)',
              border: '1px solid var(--color-border-default)',
              borderRadius: 'var(--radius-md)',
              fontSize: 'var(--font-size-sm)',
              resize: 'vertical',
              fontFamily: 'inherit',
              outline: 'none',
            }}
          />
          <Button size="sm" onClick={handleSubmit} disabled={!newComment.trim()}>
            Post
          </Button>
        </div>
      )}
    </Stack>
  );
}
