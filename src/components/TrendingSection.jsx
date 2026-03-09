import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react';

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w342';

const TrendingCard = ({ movie }) => {
  const posterUrl = movie.poster_path
    ? `${TMDB_IMAGE_BASE}${movie.poster_path}`
    : `https://placehold.co/200x300?text=No+Poster`;

  // TMDb doesn't give imdbID directly – we use OMDB to navigate by title search isn't straightforward.
  // We'll link to an OMDB search via the title on the home page search bar click.
  // For now we route to a special search query param approach; simpler: show as info only with a search shortcut.
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
  const year = movie.release_date ? movie.release_date.slice(0, 4) : '';

  return (
    <div className="flex-none w-36 sm:w-44 group relative cursor-pointer">
      <div className="relative rounded-xl overflow-hidden shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:shadow-2xl">
        <img
          src={posterUrl}
          alt={movie.title}
          className="w-full aspect-[2/3] object-cover"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Rating badge */}
        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-yellow-500/90 text-black text-xs font-bold">
          ⭐ {rating}
        </div>

        {/* Title on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <p className="text-white text-xs font-semibold leading-tight line-clamp-2">{movie.title}</p>
          <p className="text-slate-300 text-xs mt-0.5">{year}</p>
        </div>
      </div>
    </div>
  );
};

const TrendingSection = ({ movies }) => {
  const scrollRef = useRef(null);

  if (!movies || movies.length === 0) return null;

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 300, behavior: 'smooth' });
    }
  };

  return (
    <section className="mt-10 mb-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-orange-500" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Trending This Week</h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-normal">via TMDb</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => scroll(-1)}
            className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll(1)}
            className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Row */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {movies.map((movie) => (
          <TrendingCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default TrendingSection;
