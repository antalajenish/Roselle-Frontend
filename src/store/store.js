import { configureStore } from '@reduxjs/toolkit';
import collaborationReducer, { STORAGE_KEY } from './slices/collaborationSlice';

export function makeStore() {
  const store = configureStore({
    reducer: {
      collaboration: collaborationReducer,
    },
  });

  // Persist selections to localStorage (client only, after hydration).
  if (typeof window !== 'undefined') {
    let previous;
    store.subscribe(() => {
      const { selected, hydrated } = store.getState().collaboration;
      if (!hydrated || selected === previous) return;
      previous = selected;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));
      } catch {
        /* storage may be unavailable (private mode) */
      }
    });
  }

  return store;
}
