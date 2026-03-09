import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Play, Star } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToWatchlist, removeFromWatchlist, selectIsInWatchlist } from '../features/watchlist/watchlistSlice';

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();
  const isInWatchlist = useSelector(selectIsInWatchlist(movie.imdbID));

  const handleWatchlistToggle = (e) => {
    e.preventDefault();
    if (isInWatchlist) {
      dispatch(removeFromWatchlist(movie.imdbID));
    } else {
      dispatch(addToWatchlist(movie));
    }
  };

  return (
    <Link to={`/movie/${movie.imdbID}`} className="block group">
      <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-2xl border border-slate-200 dark:border-slate-700">
        {/* Poster */}
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/300x450?text=No+Poster'}
            alt={movie.Title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />

          {/* ▶ Trailer button – appears on hover */}
          <Link
            to={`/trailer/${movie.imdbID}`}
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            aria-label={`Watch ${movie.Title} trailer`}
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/90 hover:bg-red-600 text-white text-sm font-semibold shadow-xl backdrop-blur-sm transition-all scale-90 group-hover:scale-100">
              <Play className="w-4 h-4 fill-current" />
              Trailer
            </div>
          </Link>

          {/* ❤️ Watchlist button */}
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

          {/* IMDb rating badge (if available) */}
          {movie.imdbRating && movie.imdbRating !== 'N/A' && (
            <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-500/90 text-black text-xs font-bold shadow">
              <Star className="w-3 h-3 fill-current" />
              {movie.imdbRating}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white truncate transition-colors leading-tight">
            {movie.Title}
          </h3>
          <div className="flex justify-between items-center mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span>{movie.Year}</span>
            <span className="capitalize px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded text-xs border border-slate-200 dark:border-slate-600 transition-colors">
              {movie.Type}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
