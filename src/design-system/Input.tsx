import { InputHTMLAttributes, forwardRef } from 'react';
import { tokens } from './tokens';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, style, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.space.xs }}>
        {label && (
          <label
            htmlFor={inputId}
            style={{
              fontSize: tokens.fontSize.sm,
              fontWeight: tokens.fontWeight.medium,
              color: tokens.color.textPrimary,
            }}
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          style={{
            padding: `${tokens.space.sm} ${tokens.space.md}`,
            border: `1px solid ${error ? tokens.color.statusError : tokens.color.borderDefault}`,
            borderRadius: tokens.radius.md,
            fontSize: tokens.fontSize.md,
            color: tokens.color.textPrimary,
            background: tokens.color.bgPrimary,
            outline: 'none',
            transition: `border-color ${tokens.transition.fast}`,
            width: '100%',
            ...style,
          }}
          {...props}
        />
        {error && (
          <span style={{ fontSize: tokens.fontSize.xs, color: tokens.color.statusError }}>
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
