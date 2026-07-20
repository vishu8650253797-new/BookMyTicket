import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { cities } from '../data/theaters';
import { getNowShowingMovies, getComingSoonMovies } from '../data/movies';
import { FiSearch, FiUser, FiMenu, FiX, FiMapPin, FiStar } from 'react-icons/fi';

const allMovies = [...getNowShowingMovies(), ...getComingSoonMovies()];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const { selectedCity, dispatch } = useBooking();
  const { user, isLoggedIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleCityChange = (e) => {
    dispatch({ type: 'SET_SELECTED_CITY', payload: e.target.value });
  };

  const handleSelectMovie = (movie) => {
    setShowDropdown(false);
    setSearchQuery('');
    setSearchResults([]);
    navigate(`/movie/${movie.id}`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) handleSelectMovie(searchResults[0]);
  };

  const dispatchSearch = (value) => {
    setSearchQuery(value);
    window.dispatchEvent(new CustomEvent('navbar-search', { detail: value }));
    if (value.trim()) {
      const q = value.trim().toLowerCase();
      const results = allMovies.filter(m =>
        m.title.toLowerCase().includes(q) ||
        (m.director && m.director.toLowerCase().includes(q)) ||
        (Array.isArray(m.cast) && m.cast.some(a => a.toLowerCase().includes(q)))
      ).slice(0, 6);
      setSearchResults(results);
      setShowDropdown(true);
    } else {
      setSearchResults([]);
      setShowDropdown(false);
    }
  };

  useEffect(() => {
    const onClickOutside = (e) => {
      if (
        searchRef.current && !searchRef.current.contains(e.target) &&
        mobileSearchRef.current && !mobileSearchRef.current.contains(e.target)
      ) setShowDropdown(false);
    };
    const onEsc = (e) => { if (e.key === 'Escape') setShowDropdown(false); };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  const isHomePage = location.pathname === '/';

  const Dropdown = () => (
    showDropdown && searchResults.length > 0 ? (
      <div style={{
        position: 'absolute', top: '100%', left: 0, right: 0,
        background: '#1a1a25',
        border: '1px solid rgba(245,197,24,0.35)',
        borderTop: 'none',
        borderRadius: '0 0 10px 10px',
        zIndex: 9999,
        boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
        overflow: 'hidden'
      }}>
        {searchResults.map((movie, i) => (
          <div
            key={movie.id}
            onMouseDown={() => handleSelectMovie(movie)}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '10px 14px', cursor: 'pointer',
              borderBottom: i < searchResults.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              background: 'transparent', transition: 'background 0.15s'
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(245,197,24,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <img
              src={movie.posterUrl}
              alt={movie.title}
              onError={(e) => { e.target.onerror = null; e.target.src = `https://picsum.photos/seed/poster-${movie.id}/500/750`; }}
              style={{
                width: '34px', height: '48px', borderRadius: '4px', flexShrink: 0,
                objectFit: 'cover', display: 'block',
                background: '#252532'
              }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.875rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {movie.title}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '3px' }}>
                <span style={{ color: '#a0a0b0', fontSize: '0.75rem' }}>
                  {Array.isArray(movie.genre) ? movie.genre.slice(0, 2).join(', ') : movie.genre}
                </span>
                {movie.rating && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#f5c518', fontSize: '0.75rem' }}>
                    <FiStar size={10} />{movie.rating}
                  </span>
                )}
              </div>
            </div>
            <span style={{
              fontSize: '0.68rem', padding: '2px 8px', borderRadius: '4px', flexShrink: 0,
              background: movie.isNowShowing ? 'rgba(34,197,94,0.15)' : 'rgba(245,197,24,0.15)',
              color: movie.isNowShowing ? '#4ade80' : '#f5c518'
            }}>{movie.isNowShowing ? 'Now Showing' : 'Coming Soon'}</span>
          </div>
        ))}
      </div>
    ) : showDropdown && searchQuery.trim() && searchResults.length === 0 ? (
      <div style={{
        position: 'absolute', top: '100%', left: 0, right: 0,
        background: '#1a1a25', border: '1px solid rgba(255,255,255,0.08)',
        borderTop: 'none', borderRadius: '0 0 10px 10px',
        padding: '14px', textAlign: 'center',
        color: '#a0a0b0', fontSize: '0.875rem', zIndex: 9999
      }}>No results for "{searchQuery}"</div>
    ) : null
  );

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      background: 'rgba(10, 10, 15, 0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px'
        }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ color: '#0a0a0f', fontWeight: 700, fontSize: '20px' }}>B</span>
            </div>
            <span style={{ 
              fontSize: '1.25rem', 
              fontWeight: 700, 
              color: '#fff',
              display: 'none',
              '@media (min-width: 640px)': { display: 'block' }
            }} className="hidden sm:block">BookMyTicket</span>
          </Link>

          {/* Search - Desktop */}
          {isHomePage && (
            <form onSubmit={handleSearch} style={{ display: 'none', flex: 1, maxWidth: '400px', margin: '0 32px' }} className="md:flex">
              <div ref={searchRef} style={{ position: 'relative', width: '100%' }}>
                <FiSearch style={{ 
                  position: 'absolute', 
                  left: '12px', 
                  top: '50%', 
                  transform: 'translateY(-50%)', 
                  color: '#6b6b7b',
                  zIndex: 1
                }} size={18} />
                <input
                  type="text"
                  placeholder="Search movies, actors..."
                  value={searchQuery}
                  onChange={(e) => dispatchSearch(e.target.value)}
                  onFocus={() => searchResults.length > 0 && setShowDropdown(true)}
                  style={{
                    width: '100%',
                    padding: '10px 36px 10px 40px',
                    background: '#252532',
                    border: `1px solid ${showDropdown ? 'rgba(245,197,24,0.4)' : 'rgba(255,255,255,0.08)'}`,
                    borderRadius: showDropdown && searchResults.length > 0 ? '8px 8px 0 0' : '8px',
                    color: '#fff',
                    fontSize: '0.875rem',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
                {searchQuery && (
                  <button onMouseDown={() => dispatchSearch('')} style={{
                    position: 'absolute', right: '10px', top: '50%',
                    transform: 'translateY(-50%)', background: 'transparent',
                    border: 'none', color: '#6b6b7b', cursor: 'pointer', padding: '2px'
                  }}><FiX size={14} /></button>
                )}
                <Dropdown />
              </div>
            </form>
          )}

          {/* Right Side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Location Dropdown */}
            <div className="nav-location" style={{ position: 'relative', display: 'flex' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 16px',
                background: 'rgba(26, 26, 37, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                cursor: 'pointer'
              }}>
                <FiMapPin style={{ color: '#f5c518' }} size={18} />
                <select
                  value={selectedCity}
                  onChange={handleCityChange}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#ffffff',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    outline: 'none',
                    WebkitAppearance: 'none',
                    MozAppearance: 'none',
                    appearance: 'none',
                    paddingRight: '16px'
                  }}
                >
                  {cities.map(city => (
                    <option key={city} value={city} style={{ background: '#1a1a25', color: '#fff' }}>{city}</option>
                  ))}
                </select>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#a0a0b0', position: 'absolute', right: '12px', pointerEvents: 'none' }}>
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </div>
            </div>

            {/* User Profile / Sign In */}
            {isLoggedIn && user ? (
              <Link to="/profile" className="nav-user" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                background: 'rgba(245, 197, 24, 0.1)',
                border: '1px solid rgba(245, 197, 24, 0.2)',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                textDecoration: 'none'
              }}>
                {/* User Avatar or Initial */}
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: user.avatar 
                    ? `url(${user.avatar}) center/cover` 
                    : 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid rgba(245, 197, 24, 0.3)'
                }}>
                  {!user.avatar && (
                    <span style={{ 
                      color: '#0a0a0f', 
                      fontSize: '0.875rem', 
                      fontWeight: 700 
                    }}>
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="nav-user-name">{user.name}</span>
              </Link>
            ) : (
              <Link to="/login" className="nav-user" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                background: '#f5c518',
                border: 'none',
                borderRadius: '12px',
                color: '#0a0a0f',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                textDecoration: 'none'
              }}>
                <FiUser size={18} />
                <span className="nav-user-name">Sign In</span>
              </Link>
            )}
          </div>
        </div>

        {/* Search - Mobile */}
        {isHomePage && (
          <form onSubmit={handleSearch} style={{ display: 'block', paddingBottom: '12px' }} className="md:hidden">
            <div ref={mobileSearchRef} style={{ position: 'relative' }}>
              <FiSearch style={{ 
                position: 'absolute', 
                left: '12px', 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: '#6b6b7b',
                zIndex: 1
              }} size={18} />
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => dispatchSearch(e.target.value)}
                onFocus={() => searchResults.length > 0 && setShowDropdown(true)}
                style={{
                  width: '100%',
                  padding: '10px 36px 10px 40px',
                  background: '#252532',
                  border: `1px solid ${showDropdown ? 'rgba(245,197,24,0.4)' : 'rgba(255,255,255,0.08)'}`,
                  borderRadius: showDropdown && searchResults.length > 0 ? '8px 8px 0 0' : '8px',
                  color: '#fff',
                  fontSize: '0.875rem',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
              {searchQuery && (
                <button onMouseDown={() => dispatchSearch('')} style={{
                  position: 'absolute', right: '10px', top: '50%',
                  transform: 'translateY(-50%)', background: 'transparent',
                  border: 'none', color: '#6b6b7b', cursor: 'pointer', padding: '2px'
                }}><FiX size={14} /></button>
              )}
              <Dropdown />
            </div>
          </form>
        )}
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: '#0a0a0f',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }} className="md:hidden">
          <div className="container" style={{ padding: '16px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 12px',
                background: '#1a1a25',
                borderRadius: '8px'
              }}>
                <FiMapPin style={{ color: '#f5c518' }} size={16} />
                <select
                  value={selectedCity}
                  onChange={handleCityChange}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#fff',
                    fontSize: '0.875rem',
                    flex: 1,
                    outline: 'none'
                  }}
                >
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
              <button style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '10px 16px',
                background: '#1a1a25',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '0.875rem',
                fontWeight: 500,
                cursor: 'pointer',
                width: '100%'
              }}>
                <FiUser size={18} />
                <span>Sign In</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
