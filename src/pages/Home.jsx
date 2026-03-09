import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchPopularMoviesAsync,
  fetchTrendingAsync,
  selectAllMovies,
  selectPopularMovies,
  selectTrendingMovies,
  selectMovieStatus,
  selectMovieError,
} from '../features/movies/movieSlice';
import MovieGrid from '../components/MovieGrid';
import TrendingSection from '../components/TrendingSection';
import Loader from '../components/Loader';
import { Film, Search } from 'lucide-react';

const Home = () => {
  const dispatch = useDispatch();
  const searchResults = useSelector(selectAllMovies);
  const popularMovies = useSelector(selectPopularMovies);
  const trendingMovies = useSelector(selectTrendingMovies);
  const status = useSelector(selectMovieStatus);
  const error = useSelector(selectMovieError);

  useEffect(() => {
    if (popularMovies.length === 0 && searchResults.length === 0) {
      dispatch(fetchPopularMoviesAsync());
    }
    if (trendingMovies.length === 0) {
      dispatch(fetchTrendingAsync());
    }
  }, [dispatch]);

  const hasSearch = searchResults && searchResults.length > 0;
  const hasPopular = popularMovies && popularMovies.length > 0;

  return (
    <div className="container mx-auto px-4 min-h-screen pb-10">

      {/* Hero banner – shown when no search is active */}
      {!hasSearch && status !== 'loading' && (
        <div className="text-center py-12 mb-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/10 mb-4">
            <Film className="w-8 h-8 text-blue-500" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Discover Movies &amp; Trailers
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto text-sm">
            Search for any movie to explore its details, ratings, and watch the official trailer.
          </p>
        </div>
      )}

      {/* Loading */}
      {status === 'loading' && <Loader />}

      {/* Error state */}
      {status === 'failed' && (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <Search className="w-10 h-10 text-red-400" />
          <p className="text-red-500 font-semibold text-lg">No results found</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            {error || 'Movie not found. Try a different search.'}
          </p>
        </div>
      )}

      {/* Search Results */}
      {status === 'succeeded' && hasSearch && (
        <MovieGrid movies={searchResults} title="Search Results" />
      )}

      {/* Popular Movies (shown when no search active) */}
      {!hasSearch && status !== 'loading' && hasPopular && (
        <MovieGrid movies={popularMovies} title="Popular Movies" />
      )}

      {/* Trending This Week (TMDb) */}
      {!hasSearch && <TrendingSection movies={trendingMovies} />}
    </div>
  );
};

export default Home;
