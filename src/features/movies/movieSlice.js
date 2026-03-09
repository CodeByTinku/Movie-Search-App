import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchMovies, fetchMovieDetailsById, fetchTrending, fetchTrailerUrl } from '../../services/api';

const initialState = {
  searchResults: [],
  popularMovies: [],
  trendingMovies: [],
  selectedMovie: null,
  trailerUrl: null,
  trailerStatus: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  status: 'idle',
  error: null,
};

// ─── Async Thunks ─────────────────────────────────────────────────────────────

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
    const popularQueries = ['Avengers', 'Batman', 'Inception', 'Star Wars'];
    const randomQuery = popularQueries[Math.floor(Math.random() * popularQueries.length)];
    const data = await fetchMovies(randomQuery);
    if (data.Response === 'True') {
      return data.Search;
    }
    return [];
  }
);

export const fetchTrendingAsync = createAsyncThunk(
  'movies/fetchTrending',
  async () => {
    const results = await fetchTrending();
    return results;
  }
);

export const fetchTrailerAsync = createAsyncThunk(
  'movies/fetchTrailer',
  async ({ title, year }) => {
    const url = await fetchTrailerUrl(title, year);
    return url; // may be null
  }
);

// ─── Slice ────────────────────────────────────────────────────────────────────

const movieSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    clearSelectedMovie: (state) => {
      state.selectedMovie = null;
      state.trailerUrl = null;
      state.trailerStatus = 'idle';
    },
    clearSearch: (state) => {
      state.searchResults = [];
      state.status = 'idle';
    },
    clearTrailer: (state) => {
      state.trailerUrl = null;
      state.trailerStatus = 'idle';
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
      })
      // Trending
      .addCase(fetchTrendingAsync.fulfilled, (state, action) => {
        state.trendingMovies = action.payload;
      })
      // Trailer
      .addCase(fetchTrailerAsync.pending, (state) => {
        state.trailerStatus = 'loading';
        state.trailerUrl = null;
      })
      .addCase(fetchTrailerAsync.fulfilled, (state, action) => {
        state.trailerStatus = 'succeeded';
        state.trailerUrl = action.payload;
      })
      .addCase(fetchTrailerAsync.rejected, (state) => {
        state.trailerStatus = 'failed';
        state.trailerUrl = null;
      });
  },
});

export const { clearSelectedMovie, clearSearch, clearTrailer } = movieSlice.actions;

// Selectors
export const selectAllMovies = (state) => state.movies.searchResults;
export const selectPopularMovies = (state) => state.movies.popularMovies;
export const selectTrendingMovies = (state) => state.movies.trendingMovies;
export const selectSelectedMovie = (state) => state.movies.selectedMovie;
export const selectMovieStatus = (state) => state.movies.status;
export const selectMovieError = (state) => state.movies.error;
export const selectTrailerUrl = (state) => state.movies.trailerUrl;
export const selectTrailerStatus = (state) => state.movies.trailerStatus;

export default movieSlice.reducer;
