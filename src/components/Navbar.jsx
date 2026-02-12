import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Sun, Moon } from 'lucide-react';
import SearchBar from './SearchBar';
import { useDispatch, useSelector } from 'react-redux';
import { searchMoviesAsync, clearSearch } from '../features/movies/movieSlice';
import { toggleTheme, selectTheme } from '../features/theme/themeSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);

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
