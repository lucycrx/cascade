import { Search } from 'lucide-react';
import { InputHTMLAttributes } from 'react';

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (value: string) => void;
}

export function SearchInput({ onSearch, style, ...props }: SearchInputProps) {
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Search
        size={16}
        style={{
          position: 'absolute',
          left: 'var(--space-md)',
          color: 'var(--color-text-tertiary)',
          pointerEvents: 'none',
        }}
      />
      <input
        type="search"
        onChange={(e) => onSearch?.(e.target.value)}
        style={{
          width: '100%',
          padding: 'var(--space-sm) var(--space-md) var(--space-sm) 36px',
          border: '1px solid var(--color-border-default)',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--font-size-md)',
          color: 'var(--color-text-primary)',
          background: 'var(--color-bg-primary)',
          outline: 'none',
          ...style,
        }}
        {...props}
      />
    </div>
  );
}
