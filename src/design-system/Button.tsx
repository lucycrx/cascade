import { ButtonHTMLAttributes, ReactNode } from 'react';
import { tokens } from './tokens';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: tokens.color.interactivePrimary,
    color: '#FFFFFF',
    border: 'none',
  },
  secondary: {
    background: tokens.color.bgPrimary,
    color: tokens.color.textPrimary,
    border: `1px solid ${tokens.color.borderDefault}`,
  },
  ghost: {
    background: 'transparent',
    color: tokens.color.textSecondary,
    border: 'none',
  },
  danger: {
    background: tokens.color.statusError,
    color: '#FFFFFF',
    border: 'none',
  },
};

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: {
    padding: `${tokens.space.xs} ${tokens.space.sm}`,
    fontSize: tokens.fontSize.sm,
    borderRadius: tokens.radius.sm,
  },
  md: {
    padding: `${tokens.space.sm} ${tokens.space.lg}`,
    fontSize: tokens.fontSize.md,
    borderRadius: tokens.radius.md,
  },
  lg: {
    padding: `${tokens.space.md} ${tokens.space.xl}`,
    fontSize: tokens.fontSize.lg,
    borderRadius: tokens.radius.md,
  },
};

export function Button({
  variant = 'primary',
  size = 'md',
  style,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: tokens.space.sm,
        fontWeight: tokens.fontWeight.semibold,
        lineHeight: 1,
        cursor: props.disabled ? 'not-allowed' : 'pointer',
        opacity: props.disabled ? 0.5 : 1,
        transition: `background ${tokens.transition.fast}`,
        ...variantStyles[variant],
        ...sizeStyles[size],
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}
