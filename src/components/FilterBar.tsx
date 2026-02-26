import { SearchInput, Select } from '../design-system';
import { Stack } from '../design-system';
import { workstreams } from '../data/mockData';
import { EventType } from '../types';

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  workstreamFilter: string;
  onWorkstreamChange: (value: string) => void;
  typeFilter?: string;
  onTypeChange?: (value: string) => void;
  statusFilter?: string;
  onStatusChange?: (value: string) => void;
  statusOptions?: { value: string; label: string }[];
}

const eventTypeOptions = [
  { value: '', label: 'All types' },
  { value: 'milestone', label: 'Milestone' },
  { value: 'blocker', label: 'Blocker' },
  { value: 'risk', label: 'Risk' },
  { value: 'decision', label: 'Decision' },
];

export function FilterBar({
  search,
  onSearchChange,
  workstreamFilter,
  onWorkstreamChange,
  typeFilter,
  onTypeChange,
  statusFilter,
  onStatusChange,
  statusOptions,
}: FilterBarProps) {
  const wsOptions = [
    { value: '', label: 'All workstreams' },
    ...workstreams.map((ws) => ({ value: ws.id, label: ws.name })),
  ];

  return (
    <Stack direction="row" gap="md" align="center" wrap style={{ marginBottom: 'var(--space-lg)' }}>
      <div style={{ minWidth: 220 }}>
        <SearchInput
          placeholder="Search..."
          value={search}
          onSearch={onSearchChange}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <Select
        options={wsOptions}
        value={workstreamFilter}
        onChange={(e) => onWorkstreamChange(e.target.value)}
      />
      {onTypeChange && (
        <Select
          options={eventTypeOptions}
          value={typeFilter || ''}
          onChange={(e) => onTypeChange(e.target.value)}
        />
      )}
      {onStatusChange && statusOptions && (
        <Select
          options={statusOptions}
          value={statusFilter || ''}
          onChange={(e) => onStatusChange(e.target.value)}
        />
      )}
    </Stack>
  );
}
