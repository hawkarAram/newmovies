import React from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useSearch, useNewMovies, useNewestSeries } from '../hooks/useOMDB';
import Navbar from '../components/Navbar';
import { Loader2, Star, Play } from 'lucide-react';

const ListPage: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const page = parseInt(queryParams.get('page') || '1', 10);
  // Create better search queries for each section
  const getSearchQuery = () => {
    if (type === 'series') return 'series';
    if (type === 'new') return 'movie'; // Will use newMoviesResults anyway

    // For regular Movies section, use broader search terms that rotate per page
    const movieSearchTerms = [
      'action', 'drama', 'comedy', 'thriller', 'adventure',
      'animation', 'sci-fi', 'horror', 'romance', 'fantasy',
      'crime', 'mystery', 'war', 'biography', 'documentary',
      'family', 'musical', 'western', 'sport', 'history'
    ];

    const searchIndex = (page - 1) % movieSearchTerms.length;
    return movieSearchTerms[searchIndex];
  };

  // Get the current search query (updates with page changes)
  const currentSearchQuery = getSearchQuery();

  // Use different hooks based on the type
  const searchResults = useSearch(currentSearchQuery, type === 'series' ? 'series' : 'movie', page);
  const newMoviesResults = useNewMovies(page);
  const newestSeriesResults = useNewestSeries(page);

  // Determine which data to use based on type
  const isNewMovies = type === 'new';
  const isSeries = type === 'series';

  const { results, loading, error } = isNewMovies ?
    { results: newMoviesResults.newMovies, loading: newMoviesResults.loading, error: newMoviesResults.error } :
    isSeries ?
    { results: newestSeriesResults.newestSeries, loading: newestSeriesResults.loading, error: newestSeriesResults.error } :
    searchResults;

  // Debug logging for special types
  if (isNewMovies || isSeries) {
    const debugType = isNewMovies ? 'ANIME MOVIES' : 'NEWEST SERIES';
    console.log(`=== ${debugType} DEBUG ===`);
    console.log('Page:', page);
    console.log('Loading:', loading);
    console.log('Error:', error);
    console.log('Results Count:', results.length, '/ 30 expected per page');
    console.log('Content:', results.map(r => ({
      title: r.Title,
      year: r.Year,
      type: r.Type,
      poster: r.Poster !== 'N/A' ? 'Has poster' : 'No poster'
    })));
    console.log('========================');
  }

  const handlePageChange = (newPage: number) => {
    // Allow pagination for all types including new movies
    navigate(`${location.pathname}?page=${newPage}`);
  };

  // Get the appropriate title
  const getPageTitle = () => {
    switch (type) {
      case 'new':
        return 'Anime Movies';
      case 'series':
        return 'Newest TV Series';
      case 'movie':
        return 'Movies (Newest First)';
      default:
        return 'Movies (Newest First)';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar onOpenLogin={() => {}} />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">{getPageTitle()}</h1>
        {loading && (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-12 h-12 animate-spin text-purple-500" />
          </div>
        )}
        {error && <div className="text-red-500 text-center">{error}</div>}
        {!loading && !error && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
              {results.map((movie) => (
                <div
                  key={movie.imdbID}
                  onClick={() => navigate(`/movie/${movie.imdbID}`)}
                  className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer group"
                >
                  <div className="relative">
                    <img
                      src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450'}
                      alt={movie.Title}
                      className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Play className="w-12 h-12 text-white" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold truncate">{movie.Title}</h3>
                    <div className="flex justify-between items-center mt-2 text-sm text-gray-400">
                      <span>{movie.Year}</span>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                        <span>{movie.imdbRating || 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Show pagination for all types */}
            <div className="flex justify-center mt-8">
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                className="bg-purple-600 px-4 py-2 rounded-l-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="bg-gray-700 px-4 py-2">{page}</span>
              <button
                onClick={() => handlePageChange(page + 1)}
                className="bg-purple-600 px-4 py-2 rounded-r-lg hover:bg-purple-700 transition-colors"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ListPage;