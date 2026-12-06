import { useCallback, useEffect, useState } from "react";

/* ============================================================
   useFetch — the hook required by Week 14.1.

   { data, loading, error, reload }

   - AbortController stops a stale request when the URL changes.
   - fetch() resolves on 4xx/5xx, so res.ok is checked manually.
   - 204 No Content has no body, so res.json() must be skipped.
   - Successful responses are cached for five minutes because the
     unauthenticated GitHub API allows only 60 calls per hour.
   ============================================================ */

const CACHE_TTL = 5 * 60 * 1000;
const cache = new Map();

function fromCache(url) {
  if (!url) return null;

  const entry = cache.get(url);
  if (!entry) return null;

  if (Date.now() - entry.savedAt > CACHE_TTL) {
    cache.delete(url);
    return null;
  }

  return entry.data;
}

export default function useFetch(url) {
  const [state, setState] = useState(() => ({
    url,
    data: fromCache(url)
  }));
  const [loading, setLoading] = useState(Boolean(url) && !fromCache(url));
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!url) {
      setState({ url, data: null });
      setLoading(false);
      setError(null);
      return;
    }

    const cached = reloadKey === 0 ? fromCache(url) : null;

    if (cached) {
      setState({ url, data: cached });
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    setLoading(true);
    setError(null);

    fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" }
    })
      .then((res) => {
        if (!res.ok) {
          const failure = new Error(
            `HTTP ${res.status} ${res.statusText}`.trim()
          );
          failure.status = res.status;
          failure.rateLimitReset = res.headers.get("x-ratelimit-reset");
          throw failure;
        }

        if (res.status === 204) return null;

        return res.json();
      })
      .then((json) => {
        cache.set(url, { data: json, savedAt: Date.now() });
        setState({ url, data: json });
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err);
        setLoading(false);
      });

    return () => controller.abort();
  }, [url, reloadKey]);

  const reload = useCallback(() => {
    if (url) cache.delete(url);
    setReloadKey((key) => key + 1);
  }, [url]);

  const data = state.url === url ? state.data : fromCache(url);

  return { data, loading, error, reload };
}
