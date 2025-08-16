import React, { useState } from 'react';
import { Search, Play, ArrowRight, Loader2 } from 'lucide-react';
import { useSearch, useTrendingAnime } from '../hooks/useOMDB';
import { useNavigate, Link } from 'react-router-dom';

const RootPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const { results, loading } = useSearch(searchQuery);
  const { trending: popularAnime, loading: popularLoading } = useTrendingAnime();

  const navItems = [
    { name: 'Home', path: '/home', active: true },
    { name: 'Movies', path: '/list/movie' },
    { name: 'TV Series', path: '/list/series' },
    { name: 'Anime Movies', path: '/list/new' },
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setShowResults(true);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex justify-center pt-8 mb-16">
        <div className="flex space-x-8 bg-white/10 backdrop-blur-lg rounded-full px-8 py-4 border border-white/20">
          {navItems.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                if (item.path) {
                  navigate(item.path)
                } else if (item.name === 'Home') {
                  navigate('/home');
                }
              }}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                item.active
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-6">
            AnimeStream
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto">
            Discover and watch your favorite anime series and movies in high quality
          </p>
        </div>


        {/* Search Section */}
        <div className="w-full max-w-2xl mx-auto mb-8 animate-slide-up">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for anime, movies, series..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={loading}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-4 rounded-2xl font-semibold flex items-center gap-2 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Search className="w-5 h-5" />
              )}
              Search
            </button>
          </div>

          {/* Search Results */}
          {showResults && (
            <div className="mt-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 animate-slide-up">
              <h3 className="text-xl font-bold text-white mb-4">Search Results</h3>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="flex items-center space-x-3 text-white">
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span>Searching...</span>
                  </div>
                </div>
              ) : results.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {results.slice(0, 6).map((result) => (
                    <Link
                      to={`/movie/${result.imdbID}`}
                      key={result.imdbID}
                      className="flex items-center space-x-3 bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-all duration-200 cursor-pointer"
                    >
                      <img
                        src={result.Poster !== 'N/A' ? result.Poster : 'https://images.pexels.com/photos/7991479/pexels-photo-7991479.jpeg?auto=compress&cs=tinysrgb&w=100&h=150&fit=crop'}
                        alt={result.Title}
                        className="w-12 h-16 object-cover rounded"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://images.pexels.com/photos/7991479/pexels-photo-7991479.jpeg?auto=compress&cs=tinysrgb&w=100&h=150&fit=crop';
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-white font-medium truncate">{result.Title}</h4>
                        <p className="text-gray-400 text-sm">{result.Year} • {result.Type}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : searchQuery ? (
                <div className="text-center py-8">
                  <p className="text-gray-400">No results found for "{searchQuery}"</p>
                  <p className="text-gray-500 text-sm mt-2">Try searching for different keywords</p>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Watch Anime Section */}
        <div className="text-center animate-slide-up delay-200">
          <button
            onClick={() => navigate('/home')}
            className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-8 py-4 hover:bg-white/15 transition-all duration-300 cursor-pointer group"
          >
            <Play className="w-6 h-6 text-purple-400 group-hover:text-purple-300 transition-colors duration-300" />
            <span className="text-lg font-medium text-white">Watch Anime</span>
            <ArrowRight className="w-5 h-5 text-purple-400 group-hover:translate-x-1 transition-all duration-300" />
          </button>
        </div>
      </div>

      {/* Popular Anime Preview */}
      <div className="relative z-10 mt-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Popular This Week</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {popularLoading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-lg rounded-xl p-4 animate-pulse">
                  <div className="aspect-[3/4] bg-purple-500/20 rounded-lg mb-3"></div>
                  <div className="h-4 bg-purple-500/20 rounded w-3/4"></div>
                  <div className="h-3 bg-purple-500/20 rounded w-1/2 mt-2"></div>
                </div>
              ))
            ) : (
              popularAnime.slice(0, 6).map((anime) => (
                <Link
                  to={`/movie/${anime.imdbID}`}
                  key={anime.imdbID}
                  className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-4 hover:bg-white/15 transition-all duration-300 cursor-pointer transform hover:scale-105"
                >
                  <div className="aspect-[3/4] bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-lg mb-3 flex items-center justify-center">
                    <img src={anime.Poster} alt={anime.Title} className="w-full h-full object-cover rounded-lg" />
                  </div>
                  <h3 className="text-sm font-medium text-white truncate">{anime.Title}</h3>
                  <p className="text-xs text-gray-400">{anime.Year}</p>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RootPage;