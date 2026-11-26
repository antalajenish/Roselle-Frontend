'use client';

import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '@/lib/api';

/**
 * Fetches a mock API resource and exposes loading / error / empty / success states.
 * status: 'loading' | 'error' | 'empty' | 'success'
 */
export default function useApi(url) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, status: 'loading', error: null }));

    apiRequest(url, { signal: controller.signal })
      .then((data) => {
        const empty = Array.isArray(data) && data.length === 0;
        setState({ status: empty ? 'empty' : 'success', data, error: null });
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setState({ status: 'error', data: null, error });
      });

    return () => controller.abort();
  }, [url, attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  return { ...state, reload };
}
