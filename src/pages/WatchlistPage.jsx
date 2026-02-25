import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectWatchlist, removeFromWatchlist } from '../features/watchlist/watchlistSlice';
import { Bookmark, Trash2, Film } from 'lucide-react';

const WatchlistPage = () => {
  const watchlist = useSelector(selectWatchlist);
  const dispatch = useDispatch();

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Bookmark className="w-7 h-7 text-blue-500 fill-current" />
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          My Watchlist
          {watchlist.length > 0 && (
            <span className="ml-3 text-lg font-medium text-slate-500 dark:text-slate-400">
              ({watchlist.length} {watchlist.length === 1 ? 'movie' : 'movies'})
            </span>
          )}
        </h1>
      </div>

      {/* Empty State */}
      {watchlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <Film className="w-20 h-20 text-slate-300 dark:text-slate-600 mb-6" />
          <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-300 mb-2">
            Your watchlist is empty
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">
            Click the ❤️ on any movie to save it here.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-full transition-colors shadow-md"
          >
            Browse Movies
          </Link>
        </div>
      ) : (
        /* Movie Grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {watchlist.map((movie) => (
            <div key={movie.imdbID} className="group relative">
              <Link to={`/movie/${movie.imdbID}`} className="block">
                <div className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700 transition-transform transform group-hover:scale-105 duration-300">
                  <div className="relative aspect-[2/3]">
                    <img
                      src={movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/300x450?text=No+Poster'}
                      alt={movie.Title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                    {/* Remove Button */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        dispatch(removeFromWatchlist(movie.imdbID));
                      }}
                      aria-label="Remove from Watchlist"
                      className="absolute top-2 right-2 p-2 rounded-full bg-red-500 text-white shadow-md opacity-0 group-hover:opacity-100 hover:bg-red-600 transition-all duration-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white truncate">{movie.Title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{movie.Year}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WatchlistPage;
