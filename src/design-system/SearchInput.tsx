import { InputHTMLAttributes } from 'react';
import { Search } from 'lucide-react';
import { tokens } from './tokens';

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  onSearch?: (value: string) => void;
}

export function SearchInput({ style, onSearch, onChange, ...props }: SearchInputProps) {
  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
      <Search
        size={16}
        style={{
          position: 'absolute',
          left: tokens.space.md,
          color: tokens.color.textTertiary,
          pointerEvents: 'none',
        }}
      />
      <input
        type="search"
        style={{
          padding: `${tokens.space.sm} ${tokens.space.md}`,
          paddingLeft: `calc(${tokens.space.md} + 16px + ${tokens.space.sm})`,
          border: `1px solid ${tokens.color.borderDefault}`,
          borderRadius: tokens.radius.full,
          fontSize: tokens.fontSize.sm,
          color: tokens.color.textPrimary,
          background: tokens.color.bgPrimary,
          outline: 'none',
          width: '100%',
          minWidth: 200,
          ...style,
        }}
        onChange={(e) => {
          onChange?.(e);
          onSearch?.(e.target.value);
        }}
        {...props}
      />
    </div>
  );
}
