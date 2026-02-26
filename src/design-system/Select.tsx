import { SelectHTMLAttributes, ReactNode } from 'react';
import { tokens } from './tokens';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  children: ReactNode;
}

export function Select({ label, style, id, children, ...props }: SelectProps) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.space.xs }}>
      {label && (
        <label
          htmlFor={selectId}
          style={{
            fontSize: tokens.fontSize.sm,
            fontWeight: tokens.fontWeight.medium,
            color: tokens.color.textPrimary,
          }}
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        style={{
          padding: `${tokens.space.sm} ${tokens.space.md}`,
          border: `1px solid ${tokens.color.borderDefault}`,
          borderRadius: tokens.radius.md,
          fontSize: tokens.fontSize.md,
          color: tokens.color.textPrimary,
          background: tokens.color.bgPrimary,
          outline: 'none',
          cursor: 'pointer',
          width: '100%',
          ...style,
        }}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}
