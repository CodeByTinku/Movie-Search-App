import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchMovies, fetchMovieDetailsById } from '../../services/api';

const initialState = {
  searchResults: [],
  popularMovies: [], // Will be simulated
  selectedMovie: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

// Async Thunks
export const searchMoviesAsync = createAsyncThunk(
  'movies/searchMovies',
  async (searchTerm) => {
    const data = await fetchMovies(searchTerm);
    if (data.Response === 'True') {
      return data.Search;
    } else {
      throw new Error(data.Error);
    }
  }
);

export const getMovieDetailsAsync = createAsyncThunk(
  'movies/getMovieDetails',
  async (id) => {
    const data = await fetchMovieDetailsById(id);
    if (data.Response === 'True') {
      return data;
    } else {
      throw new Error(data.Error);
    }
  }
);

export const fetchPopularMoviesAsync = createAsyncThunk(
  'movies/fetchPopular',
  async () => {
    // Simulating "Popular" by fetching a few predefined hits
    // OMDB doesn't have a popular endpoint
    const popularQueries = ['Avengers', 'Batman', 'Inception', 'Star Wars'];
    const randomQuery = popularQueries[Math.floor(Math.random() * popularQueries.length)];
    const data = await fetchMovies(randomQuery);
    if (data.Response === 'True') {
      return data.Search;
    }
    return [];
  }
);

const movieSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    clearSelectedMovie: (state) => {
      state.selectedMovie = null;
    },
    clearSearch: (state) => {
      state.searchResults = [];
      state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      // Search
      .addCase(searchMoviesAsync.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(searchMoviesAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.searchResults = action.payload;
      })
      .addCase(searchMoviesAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Detail
      .addCase(getMovieDetailsAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getMovieDetailsAsync.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.selectedMovie = action.payload;
      })
      .addCase(getMovieDetailsAsync.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      // Popular
      .addCase(fetchPopularMoviesAsync.fulfilled, (state, action) => {
         state.popularMovies = action.payload;
      });
  },
});

export const { clearSelectedMovie, clearSearch } = movieSlice.actions;

export const selectAllMovies = (state) => state.movies.searchResults;
export const selectPopularMovies = (state) => state.movies.popularMovies;
export const selectSelectedMovie = (state) => state.movies.selectedMovie;
export const selectMovieStatus = (state) => state.movies.status;
export const selectMovieError = (state) => state.movies.error;

export default movieSlice.reducer;
