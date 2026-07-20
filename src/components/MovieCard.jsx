import React from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiCalendar } from 'react-icons/fi';
import { formatNumber, formatDuration } from '../utils/formatters';

const MovieCard = ({ movie }) => {
  const isComingSoon = !movie.isNowShowing;

  return (
    <div style={{
      background: '#1a1a25',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      borderRadius: '12px',
      overflow: 'hidden',
      transition: 'all 0.25s ease',
      cursor: 'pointer'
    }} className="movie-card">
      <Link to={`/movie/${movie.id}`} style={{ textDecoration: 'none', display: 'block' }}>
        {/* Poster */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img
            src={movie.posterUrl}
            alt={movie.title}
            onError={(e) => { e.target.onerror = null; e.target.src = `https://picsum.photos/seed/poster-${movie.id}/500/750`; }}
            style={{
              width: '100%',
              aspectRatio: '2/3',
              objectFit: 'cover',
              display: 'block'
            }}
          />
          
          {/* Rating Badge */}
          {!isComingSoon && movie.rating && (
            <div style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '6px 10px',
              background: 'rgba(0, 0, 0, 0.7)',
              borderRadius: '8px'
            }}>
              <FiStar style={{ color: '#f5c518' }} size={14} />
              <span style={{ color: '#f5c518', fontSize: '0.875rem', fontWeight: 700 }}>{movie.rating}</span>
            </div>
          )}
          
          {/* Release Date Badge */}
          {isComingSoon && (
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '16px',
              background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <FiCalendar style={{ color: '#f5c518' }} size={14} />
              <span style={{ color: '#f5c518', fontSize: '0.875rem', fontWeight: 600 }}>
                {new Date(movie.releaseDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: '16px' }}>
          <h3 style={{
            fontSize: '1.125rem',
            fontWeight: 600,
            color: '#fff',
            marginBottom: '8px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>
            {movie.title}
          </h3>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.875rem',
            color: '#a0a0b0',
            marginBottom: '12px'
          }}>
            <span>{movie.language}</span>
            <span style={{ color: '#6b6b7b' }}>•</span>
            <span>{movie.certificate}</span>
            <span style={{ color: '#6b6b7b' }}>•</span>
            <span>{formatDuration(movie.duration)}</span>
          </div>

          {/* Genres */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px',
            marginBottom: isComingSoon ? 0 : '12px'
          }}>
            {movie.genre.slice(0, 2).map((g, index) => (
              <span
                key={index}
                style={{
                  padding: '4px 10px',
                  background: 'rgba(245, 197, 24, 0.15)',
                  color: '#f5c518',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  borderRadius: '6px'
                }}
              >
                {g}
              </span>
            ))}
            {movie.genre.length > 2 && (
              <span style={{
                padding: '4px 10px',
                background: '#252532',
                color: '#a0a0b0',
                fontSize: '0.75rem',
                borderRadius: '6px'
              }}>
                +{movie.genre.length - 2}
              </span>
            )}
          </div>

          {/* Rating & CTA */}
          {!isComingSoon && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '12px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                <FiStar style={{ color: '#f5c518' }} size={14} />
                <span style={{ color: '#f5c518', fontSize: '0.875rem', fontWeight: 600 }}>{movie.rating}</span>
                <span style={{ color: '#6b6b7b', fontSize: '0.75rem' }}>({formatNumber(movie.votes)})</span>
              </div>
              
              <span style={{
                padding: '8px 16px',
                background: 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
                borderRadius: '6px',
                color: '#0a0a0f',
                fontSize: '0.75rem',
                fontWeight: 700
              }}>
                Book
              </span>
            </div>
          )}

          {/* Coming Soon CTA */}
          {isComingSoon && (
            <button style={{
              width: '100%',
              marginTop: '12px',
              padding: '10px',
              background: 'transparent',
              border: '1px solid rgba(245, 197, 24, 0.5)',
              borderRadius: '8px',
              color: '#f5c518',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}>
              Notify Me
            </button>
          )}
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;
