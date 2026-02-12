import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchPopularMoviesAsync, 
  selectAllMovies, 
  selectPopularMovies, 
  selectMovieStatus, 
  selectMovieError 
} from '../features/movies/movieSlice';
import MovieGrid from '../components/MovieGrid';
import Loader from '../components/Loader';

const Home = () => {
  const dispatch = useDispatch();
  const searchResults = useSelector(selectAllMovies);
  const popularMovies = useSelector(selectPopularMovies);
  const status = useSelector(selectMovieStatus);
  const error = useSelector(selectMovieError);

  useEffect(() => {
    // Initial load - if no popular movies, fetch them
    if (popularMovies.length === 0 && searchResults.length === 0) {
      dispatch(fetchPopularMoviesAsync());
    }
  }, [dispatch, popularMovies.length, searchResults.length]);

  return (
    <div className="container mx-auto px-4 min-h-screen pb-10">
      {status === 'loading' && <Loader />}
      
      {status === 'failed' && (
        <div className="text-center py-10 text-red-500">
          <p className="text-xl">Error: {error}</p>
        </div>
      )}

      {status === 'succeeded' && searchResults && searchResults.length > 0 ? (
        <MovieGrid movies={searchResults} title="Search Results" />
      ) : (
        /* Show popular movies if no search results (and no error/loading state specific to search hiding it) */
        <MovieGrid movies={popularMovies} title="Popular Movies" />
      )}
      
       {/* If we are idle/succeeded but no search results and popular exists, the above logic handles it? 
           Actually, searchResults is cleared or replaced on new search. 
           If searchResults is empty, we show popular. 
        */}
    </div>
  );
};

export default Home;
