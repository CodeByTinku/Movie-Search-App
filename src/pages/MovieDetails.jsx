import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  getMovieDetailsAsync,
  fetchTrailerAsync,
  selectSelectedMovie,
  selectMovieStatus,
  selectTrailerUrl,
  selectTrailerStatus,
  clearSelectedMovie,
  clearTrailer,
} from '../features/movies/movieSlice';
import { addToWatchlist, removeFromWatchlist, selectIsInWatchlist } from '../features/watchlist/watchlistSlice';
import TrailerPlayer from '../components/TrailerPlayer';
import Loader from '../components/Loader';
import {
  Star, Calendar, Clock, ArrowLeft, Heart,
  Play, Maximize2, ChevronDown, ChevronUp,
} from 'lucide-react';

const RatingBadge = ({ source, value }) => {
  const colors = {
    'Internet Movie Database': 'bg-yellow-400 text-black',
    'Rotten Tomatoes': 'bg-red-500 text-white',
    'Metacritic': 'bg-green-500 text-white',
  };
  const labels = {
    'Internet Movie Database': 'IMDb',
    'Rotten Tomatoes': '🍅',
    'Metacritic': 'MC',
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-bold ${colors[source] || 'bg-slate-500 text-white'}`}>
      {labels[source] || source}: {value}
    </span>
  );
};

const MovieDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const movie = useSelector(selectSelectedMovie);
  const status = useSelector(selectMovieStatus);
  const isInWatchlist = useSelector(selectIsInWatchlist(id));
  const trailerUrl = useSelector(selectTrailerUrl);
  const trailerStatus = useSelector(selectTrailerStatus);

  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    dispatch(getMovieDetailsAsync(id));
    return () => {
      dispatch(clearSelectedMovie());
      dispatch(clearTrailer());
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

  const handleWatchTrailer = () => {
    if (!showTrailer) {
      setShowTrailer(true);
      if (trailerStatus === 'idle') {
        dispatch(fetchTrailerAsync({ title: movie.Title, year: movie.Year }));
      }
    } else {
      setShowTrailer(false);
    }
  };

  if (status === 'loading') return <Loader />;
  if (!movie) return (
    <div className="text-center py-20 text-slate-500 dark:text-slate-400">
      Movie not found.
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-blue-500 hover:text-blue-400 mb-6 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Search
      </Link>

      <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 transition-colors duration-300">
        <div className="md:flex">
          {/* Poster */}
          <div className="md:w-1/3 lg:w-1/4 flex-shrink-0">
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/300x450?text=No+Poster'}
              alt={movie.Title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="md:w-2/3 lg:w-3/4 p-6 md:p-8 flex flex-col gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                {movie.Title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400 mb-3">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> {movie.Year}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" /> {movie.Runtime}
                </span>
                {movie.Genre?.split(', ').map((g) => (
                  <span
                    key={g}
                    className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs"
                  >
                    {g}
                  </span>
                ))}
              </div>

              {/* Ratings row */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <div className="flex items-center gap-1.5 mr-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <span className="text-xl font-bold text-slate-900 dark:text-white">
                    {movie.imdbRating}
                  </span>
                  <span className="text-slate-400 text-sm">/10</span>
                </div>
                {movie.Ratings?.map((r) => (
                  <RatingBadge key={r.Source} source={r.Source} value={r.Value} />
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                {/* Watch Trailer toggle */}
                <button
                  onClick={handleWatchTrailer}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-all shadow-lg hover:shadow-red-500/30"
                >
                  {showTrailer
                    ? <><ChevronUp className="w-4 h-4" /> Hide Trailer</>
                    : <><Play className="w-4 h-4 fill-current" /> Watch Trailer</>
                  }
                </button>

                {/* Full-screen trailer link */}
                <Link
                  to={`/trailer/${movie.imdbID}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 font-semibold text-sm transition-all"
                >
                  <Maximize2 className="w-4 h-4" /> Full Screen
                </Link>

                {/* Watchlist toggle */}
                <button
                  onClick={handleWatchlistToggle}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 shadow-sm
                    ${isInWatchlist
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-red-500 hover:text-white border border-slate-200 dark:border-slate-600'
                    }`}
                >
                  <Heart className={`w-4 h-4 ${isInWatchlist ? 'fill-current' : ''}`} />
                  {isInWatchlist ? 'In Watchlist' : 'Watchlist'}
                </button>
              </div>
            </div>

            {/* Inline Trailer Player */}
            {showTrailer && (
              <div className="mt-2">
                <TrailerPlayer
                  trailerUrl={trailerUrl}
                  trailerStatus={trailerStatus}
                  title={movie.Title}
                  year={movie.Year}
                />
              </div>
            )}

            {/* Plot & crew */}
            <div className="space-y-5 pt-2 border-t border-slate-100 dark:border-slate-700">
              <div>
                <h3 className="text-sm font-semibold text-blue-500 dark:text-blue-400 uppercase tracking-wide mb-1">
                  Plot
                </h3>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm">{movie.Plot}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                {[
                  { label: 'Director', value: movie.Director },
                  { label: 'Writer', value: movie.Writer },
                  { label: 'Cast', value: movie.Actors },
                  { label: 'Awards', value: movie.Awards },
                  { label: 'Language', value: movie.Language },
                  { label: 'Box Office', value: movie.BoxOffice },
                ].filter(item => item.value && item.value !== 'N/A').map(({ label, value }) => (
                  <div key={label}>
                    <h4 className="font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide">
                      {label}
                    </h4>
                    <p className="text-slate-800 dark:text-slate-200 mt-0.5">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
