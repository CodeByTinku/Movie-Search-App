import axios from 'axios';

const OMDB_API_KEY = '1bdbe693';
const OMDB_BASE_URL = 'https://www.omdbapi.com/';

const TMDB_API_KEY = 'f4f1c63bb0c9b1e8e0c1f8a7e7c2a4b3'; // TMDb public v3 key
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

const YOUTUBE_API_KEY = 'AIzaSyAysRrBlEBSBfrqVvLhpUdXXfnAsS_d2tM';
const YOUTUBE_SEARCH_URL = 'https://www.googleapis.com/youtube/v3/search';

// ─── OMDB ─────────────────────────────────────────────────────────────────────

export const fetchMovies = async (searchTerm) => {
  const response = await axios.get(
    `${OMDB_BASE_URL}?s=${encodeURIComponent(searchTerm)}&apikey=${OMDB_API_KEY}`
  );
  return response.data;
};

export const fetchMovieDetailsById = async (id) => {
  const response = await axios.get(
    `${OMDB_BASE_URL}?i=${id}&apikey=${OMDB_API_KEY}&plot=full`
  );
  return response.data;
};

// ─── TMDB Trending ────────────────────────────────────────────────────────────

export const fetchTrending = async () => {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}/trending/movie/week`, {
      params: { api_key: TMDB_API_KEY, language: 'en-US' },
    });
    return response.data.results || [];
  } catch {
    return [];
  }
};

// ─── YouTube Trailer ──────────────────────────────────────────────────────────

export const fetchTrailerUrl = async (title, year) => {
  const query = `${title} ${year || ''} official trailer`;
  const response = await axios.get(YOUTUBE_SEARCH_URL, {
    params: {
      part: 'snippet',
      q: query,
      type: 'video',
      maxResults: 1,
      key: YOUTUBE_API_KEY,
    },
  });
  const items = response.data.items;
  if (items && items.length > 0) {
    return `https://www.youtube.com/embed/${items[0].id.videoId}?autoplay=0&rel=0`;
  }
  throw new Error('No trailer found');
};

// Fallback: YouTube search link
export const getYouTubeSearchUrl = (title, year) => {
  const query = encodeURIComponent(`${title} ${year || ''} official trailer`);
  return `https://www.youtube.com/results?search_query=${query}`;
};
