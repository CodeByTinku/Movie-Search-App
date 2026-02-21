import axios from 'axios';

const API_KEY = '1bdbe693'; // Ideally in env vars, but hardcoded for this demo as requested
const BASE_URL = 'https://www.omdbapi.com/';

export const fetchMovies = async (searchTerm) => {
  const response = await axios.get(`${BASE_URL}?s=${searchTerm}&apikey=${API_KEY}`);
  return response.data;
};

export const fetchMovieDetailsById = async (id) => {
  const response = await axios.get(`${BASE_URL}?i=${id}&apikey=${API_KEY}&plot=full`);
  return response.data;
};
