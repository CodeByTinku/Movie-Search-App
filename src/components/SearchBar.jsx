import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
      setSearchTerm(''); // Clear input after search
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-md mx-auto sm:mx-0">
      <input
        type="text"
        placeholder="Search movies..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white pl-10 pr-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400 dark:placeholder-slate-500 transition-all border border-slate-200 dark:border-slate-700"
      />
      <Search className="absolute left-3 top-2.5 text-slate-500 w-5 h-5" />
    </form>
  );
};

export default SearchBar;
