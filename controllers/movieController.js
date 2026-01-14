const axios = require('axios');

console.log("Loaded API Key:", process.env.OMDB_API_KEY);

const OMDB_BASE_URL = 'http://www.omdbapi.com/';
const apiKey = process.env.OMDB_API_KEY;

const searchMovies = async (req, res) => {
  try {
    const { title } = req.query;

    if (!title) {
      return res.status(400).json({ error: 'Title query parameter is required' });
    }

    const response = await axios.get(OMDB_BASE_URL, {
      params: { s: title, apikey: apiKey }
    });

    if (response.data.Response === 'False') {
      return res.status(404).json({ error: response.data.Error });
    }

    return res.json(response.data);
  } catch (error) {
    return res.status(500).json({ error: 'An error occurred while fetching movie data' });
  }
};

const getMovieDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const response = await axios.get(OMDB_BASE_URL, {
      params: { i: id, apikey: apiKey }
    });

    if (response.data.Response === 'False') {
      return res.status(404).json({ error: response.data.Error });
    }

    return res.json(response.data);
  } catch (error) {
    return res.status(500).json({ error: 'An error occurred while fetching movie details' });
  }
};

module.exports = {
  searchMovies,
  getMovieDetails
};