import { createSelector, createSlice } from '@reduxjs/toolkit';
import interests from '@/data/interests.json';

export const STORAGE_KEY = 'roselle:collaboration-interests';
const validIds = new Set(interests.map((i) => i.id));

const initialState = {
  selected: [], // ordered list of interest ids, no duplicates
  hydrated: false,
};

const collaborationSlice = createSlice({
  name: 'collaboration',
  initialState,
  reducers: {
    addInterest(state, action) {
      const id = action.payload;
      if (validIds.has(id) && !state.selected.includes(id)) state.selected.push(id);
    },
    removeInterest(state, action) {
      state.selected = state.selected.filter((id) => id !== action.payload);
    },
    toggleInterest(state, action) {
      const id = action.payload;
      if (!validIds.has(id)) return;
      state.selected = state.selected.includes(id)
        ? state.selected.filter((x) => x !== id)
        : [...state.selected, id];
    },
    setInterests(state, action) {
      // Used by the enquiry form's Partnership type field to stay in sync.
      state.selected = [...new Set(action.payload)].filter((id) => validIds.has(id));
    },
    clearInterests(state) {
      state.selected = [];
    },
    hydrateInterests(state, action) {
      const ids = Array.isArray(action.payload) ? action.payload : [];
      state.selected = [...new Set(ids)].filter((id) => validIds.has(id));
      state.hydrated = true;
    },
  },
});

export const {
  addInterest,
  removeInterest,
  toggleInterest,
  setInterests,
  clearInterests,
  hydrateInterests,
} = collaborationSlice.actions;

export default collaborationSlice.reducer;

// Selectors
export const selectSelectedIds = (state) => state.collaboration.selected;
export const selectSelectionCount = (state) => state.collaboration.selected.length;
export const selectIsHydrated = (state) => state.collaboration.hydrated;
export const selectIsSelected = (id) => (state) => state.collaboration.selected.includes(id);
export const selectSelectedInterests = createSelector([selectSelectedIds], (ids) =>
  ids.map((id) => interests.find((i) => i.id === id)).filter(Boolean)
);
