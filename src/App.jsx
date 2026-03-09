import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import WatchlistPage from './pages/WatchlistPage'
import TrailerPage from './pages/TrailerPage'
import { useSelector } from 'react-redux'
import { selectTheme } from './features/theme/themeSlice'
import { useEffect } from 'react'

function App() {
  const theme = useSelector(selectTheme);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen text-slate-900 dark:text-white font-sans selection:bg-blue-500 selection:text-white pb-10 transition-colors duration-300">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/trailer/:id" element={<TrailerPage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
      </Routes>
    </div>
  )
}

export default App
