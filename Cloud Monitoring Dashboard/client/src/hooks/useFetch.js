import { useState, useEffect, useCallback, useRef } from "react";

export const useFetch = (fetchFn, deps = [], autoRefreshMs = null) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const intervalRef = useRef(null);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFn();
      setData(result.data ?? result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    fetch();
    if (autoRefreshMs) {
      intervalRef.current = setInterval(fetch, autoRefreshMs);
    }
    return () => clearInterval(intervalRef.current);
  }, [fetch, autoRefreshMs]);

  return { data, loading, error, refetch: fetch };
};
