'use client';

import { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { makeStore } from './store';
import { hydrateInterests, STORAGE_KEY } from './slices/collaborationSlice';

export default function StoreProvider({ children }) {
  const [store] = useState(makeStore);

  // Restore persisted selections once on the client to avoid hydration mismatches.
  useEffect(() => {
    let saved = [];
    try {
      saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      saved = [];
    }
    store.dispatch(hydrateInterests(saved));
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
