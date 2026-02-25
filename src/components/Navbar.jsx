import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Sun, Moon, Bookmark } from 'lucide-react';
import SearchBar from './SearchBar';
import { useDispatch, useSelector } from 'react-redux';
import { searchMoviesAsync, clearSearch } from '../features/movies/movieSlice';
import { toggleTheme, selectTheme } from '../features/theme/themeSlice';
import { selectWatchlist } from '../features/watchlist/watchlistSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);
  const watchlist = useSelector(selectWatchlist);

  const handleSearch = (term) => {
    dispatch(searchMoviesAsync(term));
  };

  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 transition-colors duration-300">
      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link to="/" onClick={() => dispatch(clearSearch())} className="flex items-center gap-2 group">
          <Film className="w-8 h-8 text-blue-500 group-hover:text-blue-400 transition-colors" />
          <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            MovieSearch
          </span>
        </Link>
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <SearchBar onSearch={handleSearch} />

          {/* Watchlist Link */}
          <Link
            to="/watchlist"
            className="relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-medium"
            aria-label="My Watchlist"
          >
            <Bookmark className="w-5 h-5" />
            <span className="hidden sm:inline">Watchlist</span>
            {watchlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {watchlist.length > 9 ? '9+' : watchlist.length}
              </span>
            )}
          </Link>

          <button
            onClick={() => dispatch(toggleTheme())}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

