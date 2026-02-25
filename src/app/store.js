import { configureStore } from '@reduxjs/toolkit';
import movieReducer from '../features/movies/movieSlice';
import themeReducer from '../features/theme/themeSlice';
import watchlistReducer from '../features/watchlist/watchlistSlice';

export const store = configureStore({
  reducer: {
    movies: movieReducer,
    theme: themeReducer,
    watchlist: watchlistReducer,
  },
});
