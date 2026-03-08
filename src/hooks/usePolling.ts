"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface UsePollingResult<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export function usePolling<T>(
  url: string,
  intervalMs: number,
  initialDelayMs: number = 0
): UsePollingResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const mountedRef = useRef(true);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (mountedRef.current) {
        setData(json);
        setError(null);
        setLoading(false);
      }
    } catch (err) {
      if (mountedRef.current) {
        setError(err instanceof Error ? err.message : "Unknown error");
        setLoading(false);
      }
    }
  }, [url]);

  useEffect(() => {
    mountedRef.current = true;
    const delayId = setTimeout(() => {
      if (mountedRef.current) {
        fetchData();
      }
    }, initialDelayMs);
    const intervalId = setInterval(fetchData, intervalMs);
    return () => {
      mountedRef.current = false;
      clearTimeout(delayId);
      clearInterval(intervalId);
    };
  }, [fetchData, intervalMs, initialDelayMs]);

  return { data, error, loading };
}
