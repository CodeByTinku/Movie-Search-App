import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getMovieDetailsAsync, selectSelectedMovie, selectMovieStatus, clearSelectedMovie } from '../features/movies/movieSlice';
import { addToWatchlist, removeFromWatchlist, selectIsInWatchlist } from '../features/watchlist/watchlistSlice';
import Loader from '../components/Loader';
import { Star, Calendar, Clock, ArrowLeft, Heart } from 'lucide-react';

const MovieDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const movie = useSelector(selectSelectedMovie);
  const status = useSelector(selectMovieStatus);
  const isInWatchlist = useSelector(selectIsInWatchlist(id));

  useEffect(() => {
    dispatch(getMovieDetailsAsync(id));
    return () => {
      dispatch(clearSelectedMovie());
    };
  }, [dispatch, id]);

  const handleWatchlistToggle = () => {
    if (!movie) return;
    if (isInWatchlist) {
      dispatch(removeFromWatchlist(movie.imdbID));
    } else {
      dispatch(addToWatchlist({
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Poster: movie.Poster,
        Type: movie.Type,
      }));
    }
  };

  if (status === 'loading') return <Loader />;

  if (!movie) return <div className="text-center py-20">Movie not found</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Search
      </Link>

      <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-2xl transition-colors duration-300 border border-slate-200 dark:border-slate-700">
        <div className="md:flex">
          {/* Poster Section */}
          <div className="md:w-1/3 lg:w-1/4">
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/300x450?text=No+Poster'}
              alt={movie.Title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details Section */}
          <div className="md:w-2/3 lg:w-3/4 p-6 md:p-8">
            <h1 className="text-4xl font-bold mb-2 text-slate-900 dark:text-white transition-colors">{movie.Title}</h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400 mb-4 transition-colors">
              <span className="flex items-center"><Calendar className="w-4 h-4 mr-1" /> {movie.Year}</span>
              <span className="flex items-center"><Clock className="w-4 h-4 mr-1" /> {movie.Runtime}</span>
              <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-slate-700 dark:text-slate-300 shadow-sm border border-slate-200 dark:border-slate-600 transition-colors">{movie.Genre}</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-500 fill-current" />
                <span className="text-2xl font-bold text-slate-900 dark:text-white transition-colors">{movie.imdbRating}</span>
                <span className="text-slate-500">/ 10</span>
              </div>

              {/* ❤️ Watchlist Toggle Button */}
              <button
                onClick={handleWatchlistToggle}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all duration-200 shadow-sm
                  ${isInWatchlist
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-red-500 hover:text-white border border-slate-200 dark:border-slate-600'
                  }`}
              >
                <Heart className={`w-4 h-4 ${isInWatchlist ? 'fill-current' : ''}`} />
                {isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-blue-500 dark:text-blue-400 mb-1">Plot</h3>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed transition-colors">{movie.Plot}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-slate-500 dark:text-slate-400">Director</h3>
                  <p className="text-slate-800 dark:text-slate-200 transition-colors">{movie.Director}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-500 dark:text-slate-400">Writer</h3>
                  <p className="text-slate-800 dark:text-slate-200 transition-colors">{movie.Writer}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-500 dark:text-slate-400">Actors</h3>
                  <p className="text-slate-800 dark:text-slate-200 transition-colors">{movie.Actors}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-500 dark:text-slate-400">Awards</h3>
                  <p className="text-slate-800 dark:text-slate-200 transition-colors">{movie.Awards}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
