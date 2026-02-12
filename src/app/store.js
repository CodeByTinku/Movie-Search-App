import { configureStore } from '@reduxjs/toolkit';
import movieReducer from '../features/movies/movieSlice';
import themeReducer from '../features/theme/themeSlice';

export const store = configureStore({
  reducer: {
    movies: movieReducer,
    theme: themeReducer,
  },
});
