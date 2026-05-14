import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

interface PaginatedResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}

type FetchPageFn<T, F> = (filters: F) => Promise<PaginatedResponse<T>>;

type UsePaginatedListOpts<T> = {
  /** informe o id único do item para dedupe mais eficiente */
  getItemId?: (item: T) => string | number;
};

export function usePaginatedList<T, F extends { page: number; limit: number }>(
  fetchPageFn: FetchPageFn<T, F>,
  baseFilters: Omit<F, 'page' | 'limit'>,
  pageSize: number,
  opts: UsePaginatedListOpts<T> = {},
) {
  const { getItemId } = opts;

  const [data, setData] = useState<T[]>([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [isLastPage, setIsLastPage] = useState(false);
  const [totalElements, setTotalElements] = useState(0);

  const filters = useMemo(() => baseFilters, [JSON.stringify(baseFilters)]);

  const loadPage = useCallback(
    async (pageNumber: number = 1, isRefresh = false) => {
      if (loading || (isLastPage && !isRefresh)) return;

      isRefresh ? setRefreshing(true) : setLoading(true);

      const requestParams = { ...filters, page: pageNumber, limit: pageSize } as F;

      try {
        const response = await fetchPageFn(requestParams);

        setData(prev => {
          if (isRefresh) return response.content;

          // ==== DEDUPE AQUI ====
          if (getItemId) {
            const seen = new Set(prev.map(getItemId));
            const incoming = response.content.filter(
              i => !seen.has(getItemId(i)),
            );
            return [...prev, ...incoming];
          } else {
            // fallback sem id: remove duplicados por igualdade estrutural
            const prevStr = new Set(prev.map(i => JSON.stringify(i)));
            const incoming = response.content.filter(
              i => !prevStr.has(JSON.stringify(i)),
            );
            return [...prev, ...incoming];
          }
          // =====================
        });

        setPage(pageNumber);
        setIsLastPage(response.last);
        setTotalElements(response.totalElements);
      } catch (error) {
        console.error('Erro ao carregar dados paginados:', error);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [fetchPageFn, filters, isLastPage, loading, pageSize, getItemId],
  );

  const loadMore = () => {
    if (!loading && !isLastPage) {
      loadPage(page + 1);
    }
  };

  // Always points to the latest loadPage so focus/filter effects never go stale
  const loadPageRef = useRef(loadPage);
  loadPageRef.current = loadPage;

  // Initial load and re-load on screen focus (navigation events)
  useFocusEffect(
    useCallback(() => {
      setIsLastPage(false);
      loadPageRef.current(0, true);
    }, []),
  );

  // Re-fetch when filters change while screen is already focused
  const isFirstRun = useRef(true);
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    setIsLastPage(false);
    loadPageRef.current(0, true);
  }, [filters]);

  const refresh = () => {
    setIsLastPage(false);
    loadPageRef.current(0, true);
  };

  return {
    data,
    loading,
    refreshing,
    loadMore,
    refresh,
    isLastPage,
    currentPage: page,
    totalElements,
  };
}
