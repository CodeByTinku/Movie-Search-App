import React, { useEffect } from 'react';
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
} from '../features/movies/movieSlice';
import TrailerPlayer from '../components/TrailerPlayer';
import Loader from '../components/Loader';
import { ArrowLeft, Film } from 'lucide-react';

const TrailerPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const movie = useSelector(selectSelectedMovie);
  const movieStatus = useSelector(selectMovieStatus);
  const trailerUrl = useSelector(selectTrailerUrl);
  const trailerStatus = useSelector(selectTrailerStatus);

  useEffect(() => {
    dispatch(getMovieDetailsAsync(id));
    return () => {
      dispatch(clearSelectedMovie());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (movie && trailerStatus === 'idle') {
      dispatch(fetchTrailerAsync({ title: movie.Title, year: movie.Year }));
    }
  }, [dispatch, movie, trailerStatus]);

  if (movieStatus === 'loading' || !movie) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  const backdropStyle = movie.Poster && movie.Poster !== 'N/A'
    ? {
        backgroundImage: `url(${movie.Poster})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'blur(60px) brightness(0.3)',
      }
    : {};

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Blurred poster background */}
      <div className="absolute inset-0 scale-110 transition-all duration-700" style={backdropStyle} />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/95" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl">
        <Link
          to={`/movie/${id}`}
          className="inline-flex items-center gap-2 text-slate-300 hover:text-white mb-6 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Movie Details
        </Link>

        {/* Title */}
        <div className="flex items-center gap-3 mb-2">
          <Film className="w-7 h-7 text-red-500 flex-shrink-0" />
          <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
            {movie.Title}
          </h1>
        </div>
        <p className="text-slate-400 mb-8 ml-10">
          {movie.Year} · {movie.Genre} · {movie.Runtime}
        </p>

        {/* Player */}
        <TrailerPlayer
          trailerUrl={trailerUrl}
          trailerStatus={trailerStatus}
          title={movie.Title}
          year={movie.Year}
        />

        {/* Movie info strip */}
        <div className="mt-8 p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
          <div className="flex items-start gap-4">
            {movie.Poster !== 'N/A' && (
              <img
                src={movie.Poster}
                alt={movie.Title}
                className="w-20 rounded-lg shadow-lg flex-shrink-0 hidden sm:block"
              />
            )}
            <div>
              <p className="text-slate-300 text-sm leading-relaxed line-clamp-4">{movie.Plot}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {movie.Genre?.split(', ').map((g) => (
                  <span
                    key={g}
                    className="px-2 py-0.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrailerPage;
