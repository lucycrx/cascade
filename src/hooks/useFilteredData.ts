import { useMemo } from 'react';

interface FilterOptions {
  search: string;
  workstreamId: string;
  type?: string;
  status?: string;
}

export function useFilteredData<T>(
  data: T[],
  filters: FilterOptions,
  config: {
    searchFields: (keyof T)[];
    workstreamField?: keyof T;
    typeField?: keyof T;
    statusField?: keyof T;
  },
): T[] {
  return useMemo(() => {
    return data.filter((item) => {
      if (filters.workstreamId && config.workstreamField) {
        const wsValue = item[config.workstreamField];
        if (Array.isArray(wsValue)) {
          if (!wsValue.includes(filters.workstreamId)) return false;
        } else if (wsValue !== filters.workstreamId) {
          return false;
        }
      }

      if (filters.type && config.typeField) {
        if (item[config.typeField] !== filters.type) return false;
      }

      if (filters.status && config.statusField) {
        if (item[config.statusField] !== filters.status) return false;
      }

      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        return config.searchFields.some((field) => {
          const value = item[field];
          return typeof value === 'string' && value.toLowerCase().includes(searchLower);
        });
      }

      return true;
    });
  }, [data, filters, config]);
}
