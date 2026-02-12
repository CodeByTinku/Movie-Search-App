import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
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

  // Main container handles min-height and base bg (which is handled by body styles now, but we keep this for structure)
  return (
    <div className="min-h-screen text-slate-900 dark:text-white font-sans selection:bg-blue-500 selection:text-white pb-10 transition-colors duration-300">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </div>
  )
}
export default App
