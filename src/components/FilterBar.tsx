import { tokens, SearchInput, Select } from '../design-system';
import { Stack } from '../design-system/Stack';

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterConfig {
  id: string;
  label: string;
  options: FilterOption[];
  value: string;
}

interface FilterBarProps {
  filters: FilterConfig[];
  searchValue: string;
  onSearchChange: (value: string) => void;
  onFilterChange: (filterId: string, value: string) => void;
  searchPlaceholder?: string;
}

export function FilterBar({
  filters,
  searchValue,
  onSearchChange,
  onFilterChange,
  searchPlaceholder = 'Search...',
}: FilterBarProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: tokens.space.md,
        padding: `${tokens.space.md} ${tokens.space.lg}`,
        background: tokens.color.bgPrimary,
        border: `1px solid ${tokens.color.borderSubtle}`,
        borderRadius: tokens.radius.md,
        flexWrap: 'wrap',
      }}
    >
      <SearchInput
        value={searchValue}
        onSearch={onSearchChange}
        placeholder={searchPlaceholder}
        style={{ minWidth: 220 }}
      />
      <Stack direction="row" gap={tokens.space.sm} wrap>
        {filters.map((filter) => (
          <Select
            key={filter.id}
            value={filter.value}
            onChange={(e) => onFilterChange(filter.id, e.target.value)}
            style={{
              padding: `${tokens.space.xs} ${tokens.space.sm}`,
              fontSize: tokens.fontSize.sm,
              minWidth: 120,
            }}
          >
            <option value="">{filter.label}</option>
            {filter.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        ))}
      </Stack>
    </div>
  );
}
