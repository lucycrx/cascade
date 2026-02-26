import { tokens } from './tokens';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export function Toggle({ checked, onChange, label, disabled }: ToggleProps) {
  const id = label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <label
      htmlFor={id}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: tokens.space.sm,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <button
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => !disabled && onChange(!checked)}
        disabled={disabled}
        style={{
          position: 'relative',
          width: 36,
          height: 20,
          borderRadius: tokens.radius.full,
          border: 'none',
          background: checked ? tokens.color.interactivePrimary : tokens.color.bgTertiary,
          transition: `background ${tokens.transition.fast}`,
          padding: 0,
          cursor: disabled ? 'not-allowed' : 'pointer',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 2,
            left: checked ? 18 : 2,
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: '#FFFFFF',
            boxShadow: tokens.shadow.sm,
            transition: `left ${tokens.transition.fast}`,
          }}
        />
      </button>
      {label && (
        <span style={{ fontSize: tokens.fontSize.sm, color: tokens.color.textPrimary }}>
          {label}
        </span>
      )}
    </label>
  );
}
