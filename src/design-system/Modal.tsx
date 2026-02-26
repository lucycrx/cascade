import { ReactNode, useEffect, useRef } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  width?: number;
}

export function Modal({ open, onClose, title, children, width = 520 }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => { if (e.target === dialogRef.current) onClose(); }}
      style={{
        position: 'fixed',
        border: 'none',
        borderRadius: 'var(--radius-lg)',
        padding: 0,
        maxWidth: width,
        width: '90vw',
        background: 'var(--color-bg-primary)',
        boxShadow: 'var(--shadow-lg)',
        color: 'var(--color-text-primary)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 'var(--space-lg) var(--space-xl)',
          borderBottom: '1px solid var(--color-border-subtle)',
        }}
      >
        <h2 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)' as 'normal', margin: 0 }}>
          {title}
        </h2>
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            border: 'none',
            background: 'none',
            fontSize: 'var(--font-size-xl)',
            color: 'var(--color-text-tertiary)',
            cursor: 'pointer',
            padding: 'var(--space-xs)',
            lineHeight: 1,
          }}
        >
          &times;
        </button>
      </div>
      <div style={{ padding: 'var(--space-xl)' }}>
        {children}
      </div>
    </dialog>
  );
}
