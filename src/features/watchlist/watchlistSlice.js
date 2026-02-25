import { createSlice } from '@reduxjs/toolkit';

const WATCHLIST_KEY = 'movieapp_watchlist';

// Load persisted watchlist from localStorage
const loadWatchlist = () => {
  try {
    const serialized = localStorage.getItem(WATCHLIST_KEY);
    return serialized ? JSON.parse(serialized) : [];
  } catch {
    return [];
  }
};

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: {
    items: loadWatchlist(),
  },
  reducers: {
    addToWatchlist: (state, action) => {
      const exists = state.items.find((m) => m.imdbID === action.payload.imdbID);
      if (!exists) {
        state.items.push(action.payload);
        localStorage.setItem(WATCHLIST_KEY, JSON.stringify(state.items));
      }
    },
    removeFromWatchlist: (state, action) => {
      state.items = state.items.filter((m) => m.imdbID !== action.payload);
      localStorage.setItem(WATCHLIST_KEY, JSON.stringify(state.items));
    },
  },
});

export const { addToWatchlist, removeFromWatchlist } = watchlistSlice.actions;

// Selectors
export const selectWatchlist = (state) => state.watchlist.items;
export const selectIsInWatchlist = (imdbID) => (state) =>
  state.watchlist.items.some((m) => m.imdbID === imdbID);

export default watchlistSlice.reducer;
