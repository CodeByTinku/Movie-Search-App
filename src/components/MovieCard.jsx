import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToWatchlist, removeFromWatchlist, selectIsInWatchlist } from '../features/watchlist/watchlistSlice';

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();
  const isInWatchlist = useSelector(selectIsInWatchlist(movie.imdbID));

  const handleWatchlistToggle = (e) => {
    e.preventDefault(); // Prevent navigating to detail page
    if (isInWatchlist) {
      dispatch(removeFromWatchlist(movie.imdbID));
    } else {
      dispatch(addToWatchlist(movie));
    }
  };

  return (
    <Link to={`/movie/${movie.imdbID}`} className="block group">
      <div className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden shadow-lg transition-transform transform group-hover:scale-105 duration-300 border border-slate-200 dark:border-slate-700">
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/300x450?text=No+Poster'}
            alt={movie.Title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

          {/* ❤️ Watchlist Toggle Button */}
          <button
            onClick={handleWatchlistToggle}
            aria-label={isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
            className={`absolute top-2 right-2 p-2 rounded-full shadow-md backdrop-blur-sm transition-all duration-200
              ${isInWatchlist
                ? 'bg-red-500 text-white scale-110'
                : 'bg-black/40 text-white opacity-0 group-hover:opacity-100 hover:bg-red-500'
              }`}
          >
            <Heart className={`w-4 h-4 ${isInWatchlist ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white truncate transition-colors">{movie.Title}</h3>
          <div className="flex justify-between items-center mt-2 text-sm text-slate-600 dark:text-slate-400">
            <span>{movie.Year}</span>
            <span className="capitalize px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded text-xs border border-slate-200 dark:border-slate-600 transition-colors">{movie.Type}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
