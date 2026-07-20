import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getNowShowingMovies, getComingSoonMovies, searchMovies } from '../data/movies';
import MovieCard from '../components/MovieCard';
import { FiPlay, FiStar, FiX } from 'react-icons/fi';

const Home = () => {
  const [nowShowingMovies, setNowShowingMovies] = useState([]);
  const [comingSoonMovies, setComingSoonMovies] = useState([]);
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [showTrailerModal, setShowTrailerModal] = useState(false);
  const [filteredMovies, setFilteredMovies] = useState([]);

  const genres = ['All', 'Action', 'Drama', 'Comedy', 'Horror', 'Sci-Fi', 'Animation', 'Thriller'];

  useEffect(() => {
    const nowShowing = getNowShowingMovies();
    const comingSoon = getComingSoonMovies();
    
    setNowShowingMovies(nowShowing);
    setComingSoonMovies(comingSoon);
    // Set Avengers: Endgame as featured movie (id: 11)
    const endgame = nowShowing.find(movie => movie.id === 11) || nowShowing[0];
    setFeaturedMovie(endgame);
    setFilteredMovies(nowShowing);
  }, []);

  useEffect(() => {
    const handler = (e) => setSearchQuery(e.detail);
    window.addEventListener('navbar-search', handler);
    return () => window.removeEventListener('navbar-search', handler);
  }, []);

  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = nowShowingMovies.filter(movie => {
      const matchesSearch = !q ||
        movie.title.toLowerCase().includes(q) ||
        (movie.director && movie.director.toLowerCase().includes(q)) ||
        (Array.isArray(movie.cast) && movie.cast.some(a => a.toLowerCase().includes(q)));
      const matchesGenre = selectedGenre === 'All' || movie.genre.includes(selectedGenre);
      return matchesSearch && matchesGenre;
    });
    setFilteredMovies(filtered);
  }, [searchQuery, selectedGenre, nowShowingMovies]);

  const handleGenreFilter = (genre) => {
    setSelectedGenre(genre);
  };

  if (!featuredMovie) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#0a0a0f'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            width: '48px', 
            height: '48px', 
            border: '3px solid #f5c518', 
            borderTopColor: 'transparent', 
            borderRadius: '50%', 
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }} />
          <p style={{ color: '#a0a0b0' }}>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', paddingTop: '64px' }}>
      {/* Trailer Modal */}
      {showTrailerModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          background: 'rgba(0, 0, 0, 0.95)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px'
        }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '900px' }}>
            <button
              onClick={() => setShowTrailerModal(false)}
              style={{
                position: 'absolute',
                top: '-48px',
                right: 0,
                background: 'transparent',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
                padding: '8px'
              }}
            >
              <FiX size={32} />
            </button>
            <div style={{ aspectRatio: '16/9' }}>
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${featuredMovie.trailerYoutubeId}`}
                title={`${featuredMovie.title} Trailer`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ borderRadius: '8px' }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section style={{
        position: 'relative',
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center'
      }}>
        {/* Background Image */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <img
            src={featuredMovie.backdropUrl}
            alt={featuredMovie.title}
            onError={(e) => { e.target.onerror = null; e.target.src = `https://picsum.photos/seed/backdrop-${featuredMovie.id}/1920/1080`; }}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgba(10,10,15,0.95) 0%, rgba(10,10,15,0.7) 50%, rgba(10,10,15,0.4) 100%)'
          }} />
        </div>

        {/* Content */}
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ maxWidth: '600px' }}>
            <span style={{
              display: 'inline-block',
              padding: '6px 16px',
              background: '#f5c518',
              color: '#0a0a0f',
              fontSize: '0.75rem',
              fontWeight: 700,
              borderRadius: '9999px',
              marginBottom: '24px'
            }}>
              Featured Movie
            </span>

            <h1 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 700,
              color: '#fff',
              marginBottom: '24px',
              lineHeight: 1.1
            }}>
              {featuredMovie.title}
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                background: 'rgba(245, 197, 24, 0.15)',
                borderRadius: '8px'
              }}>
                <FiStar style={{ color: '#f5c518' }} size={18} />
                <span style={{ color: '#f5c518', fontWeight: 700 }}>{featuredMovie.rating}</span>
              </div>
              <span style={{ color: '#a0a0b0' }}>{featuredMovie.votes.toLocaleString()} votes</span>
              <span style={{ color: '#6b6b7b' }}>|</span>
              <span style={{ color: '#a0a0b0' }}>{featuredMovie.duration} min</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
              {featuredMovie.genre.map((g, index) => (
                <span
                  key={index}
                  style={{
                    padding: '6px 14px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: '#fff',
                    fontSize: '0.875rem',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                  }}
                >
                  {g}
                </span>
              ))}
            </div>

            <p style={{
              color: '#a0a0b0',
              fontSize: '1.125rem',
              lineHeight: 1.6,
              marginBottom: '32px',
              maxWidth: '500px'
            }}>
              {featuredMovie.synopsis}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              <button
                onClick={() => setShowTrailerModal(true)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 24px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <FiPlay size={18} />
                Watch Trailer
              </button>

              <Link
                to={`/movie/${featuredMovie.id}`}
                style={{
                  padding: '12px 32px',
                  background: 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
                  borderRadius: '8px',
                  color: '#0a0a0f',
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center'
                }}
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Now Showing Section */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            marginBottom: '40px'
          }}>
            <div>
              <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                Now Showing
              </h2>
              <p style={{ color: '#a0a0b0' }}>Book your tickets for the latest blockbusters</p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {genres.map(genre => (
                <button
                  key={genre}
                  onClick={() => handleGenreFilter(genre)}
                  style={{
                    padding: '8px 16px',
                    background: selectedGenre === genre ? '#f5c518' : 'transparent',
                    border: `1px solid ${selectedGenre === genre ? '#f5c518' : 'rgba(255, 255, 255, 0.1)'}`,
                    borderRadius: '8px',
                    color: selectedGenre === genre ? '#0a0a0f' : '#a0a0b0',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    cursor: 'pointer'
                  }}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          {filteredMovies.length > 0 ? (
            <div className="grid-movies">
              {filteredMovies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <p style={{ color: '#a0a0b0', fontSize: '1.125rem' }}>No movies found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Coming Soon Section */}
      {comingSoonMovies.length > 0 && (
        <section style={{ padding: '80px 0', background: '#12121a' }}>
          <div className="container">
            <div style={{ marginBottom: '40px' }}>
              <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                Coming Soon
              </h2>
              <p style={{ color: '#a0a0b0' }}>Get ready for these upcoming releases</p>
            </div>

            <div className="grid-movies">
              {comingSoonMovies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
