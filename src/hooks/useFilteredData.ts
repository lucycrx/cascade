import { useMemo, useState } from 'react';

interface UseFilteredDataOptions<T> {
  data: T[];
  searchFields: (keyof T)[];
}

export function useFilteredData<T>({ data, searchFields }: UseFilteredDataOptions<T>) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});

  const setFilter = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const filtered = useMemo(() => {
    return data.filter((item) => {
      // Search filter
      if (search) {
        const query = search.toLowerCase();
        const matches = searchFields.some((field) => {
          const val = item[field];
          if (typeof val === 'string') return val.toLowerCase().includes(query);
          return false;
        });
        if (!matches) return false;
      }

      // Dynamic filters
      for (const [key, value] of Object.entries(filters)) {
        if (!value) continue;
        const itemValue = (item as Record<string, unknown>)[key];
        if (typeof itemValue === 'string' && itemValue !== value) return false;
      }

      return true;
    });
  }, [data, search, searchFields, filters]);

  return { filtered, search, setSearch, filters, setFilter };
}
