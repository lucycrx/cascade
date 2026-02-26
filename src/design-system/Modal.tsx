import { ReactNode, useEffect, useRef } from 'react';
import { tokens } from './tokens';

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

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      style={{
        border: 'none',
        borderRadius: tokens.radius.lg,
        padding: 0,
        maxWidth: width,
        width: '90vw',
        boxShadow: tokens.shadow.lg,
        background: tokens.color.bgPrimary,
      }}
    >
      <div style={{ padding: tokens.space.xl }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: tokens.space.lg,
          }}
        >
          <h2
            style={{
              fontSize: tokens.fontSize.xl,
              fontWeight: tokens.fontWeight.semibold,
              margin: 0,
            }}
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              background: 'none',
              border: 'none',
              fontSize: tokens.fontSize.xl,
              color: tokens.color.textTertiary,
              padding: tokens.space.xs,
              lineHeight: 1,
            }}
          >
            &times;
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
