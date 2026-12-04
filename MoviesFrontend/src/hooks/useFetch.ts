import { useState, useEffect, useCallback, useRef } from "react";
import type { CacheEntry } from "../@types/cache";

// Shared cache across all components
const cache = new Map<string, CacheEntry<unknown>>();

const DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes

function useFetch<T>(
  url: string,
  options: RequestInit = {},
  ttl: number = DEFAULT_TTL,
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  // Used to prevent race conditions if user switches pages too fast
  const requestId = useRef<number>(0);

  const fetchData = useCallback(
    async (forceRefresh: boolean = false) => {
      if (!url) return;

      const id = ++requestId.current;
      const cacheKey = JSON.stringify([url, options]);

      // Check cache
      const cached = cache.get(cacheKey) as CacheEntry<T> | undefined;

      if (!forceRefresh && cached && Date.now() - cached.timestamp < ttl) {
        setData(cached.data);
        setLoading(false);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, options);

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const result: T = await response.json();

        // Ignore outdated requests
        if (id !== requestId.current) return;

        // Update cache
        cache.set(cacheKey, {
          data: result,
          timestamp: Date.now(),
        });

        setData(result);
      } catch (err: unknown) {
        if (id !== requestId.current) return;

        if (err instanceof Error) {
          setError(err);
        } else {
          setError(new Error("An unknown error occurred"));
        }
      } finally {
        if (id === requestId.current) {
          setLoading(false);
        }
      }
    },
    [url, JSON.stringify(options), ttl],
  );

  useEffect(() => {
    fetchData();

    return () => {
      requestId.current++;
    };
  }, [fetchData]);

  // Manually refresh, bypassing cache
  const refresh = useCallback(() => {
    return fetchData(true);
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refresh,
  };
}

export default useFetch;
