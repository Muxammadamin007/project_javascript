import { useCallback, useEffect, useState } from "react";

/* ============================================================
   useFetch — same three-state hook used across Week 14.
   It checks res.ok, handles 204, aborts stale requests and
   hands back a reload() function for retry buttons.
   ============================================================ */

export default function useFetch(url, options = {}) {
  const [state, setState] = useState({ data: null, loading: Boolean(url), error: null });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!url) {
      setState({ data: null, loading: false, error: null });
      return;
    }

    const controller = new AbortController();

    setState((prev) => ({ ...prev, loading: true, error: null }));

    fetch(url, { ...options, signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          const failure = new Error(`HTTP ${res.status} ${res.statusText}`.trim());
          failure.status = res.status;
          throw failure;
        }

        if (res.status === 204) return null;

        return res.json();
      })
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error) => {
        if (error.name === "AbortError") return;
        setState({ data: null, loading: false, error });
      });

    return () => controller.abort();
  }, [url, reloadKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  return { ...state, reload };
}
