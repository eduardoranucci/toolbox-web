import { useState, useCallback } from 'react';
import type { FilterItem, SortItem, SortDirection, ListPayload } from '@/types/table';

interface UseTableStateOptions {
  defaultPerPage?: number;
  defaultSort?: SortItem[];
}

export function useTableState(options: UseTableStateOptions = {}) {
  const { defaultPerPage = 15, defaultSort = [] } = options;

  const [page, setPage] = useState(1);
  const [perPage] = useState(defaultPerPage);
  const [filters, setFilters] = useState<FilterItem[]>([]);
  const [sort, setSort] = useState<SortItem[]>(defaultSort);

  const handleApplyFilters = useCallback((newFilters: FilterItem[]) => {
    setFilters(newFilters);
    setPage(1);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters([]);
    setPage(1);
  }, []);

  const handleSort = useCallback((field: string, direction: SortDirection) => {
    setSort((prev) => {
      if (direction === null) {
        return prev.filter((s) => s.field !== field);
      }
      const others = prev.filter((s) => s.field !== field);
      return [{ field, direction }, ...others];
    });
    setPage(1);
  }, []);

  const payload: ListPayload = {
    per_page: perPage,
    page,
    ...(filters.length > 0 && { filters }),
    ...(sort.length > 0 && { sort }),
  };

  return {
    page,
    setPage,
    perPage,
    filters,
    sort,
    payload,
    handleApplyFilters,
    handleClearFilters,
    handleSort,
  };
}
