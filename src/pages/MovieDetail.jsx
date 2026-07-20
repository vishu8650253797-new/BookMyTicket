import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMovieById } from '../data/movies';
import { useBooking } from '../context/BookingContext';
import { FiPlay, FiCalendar, FiClock, FiX, FiStar } from 'react-icons/fi';

const MovieDetail = () => {
  const { id } = useParams();
  const { selectedCity } = useBooking();
  
  const [movie, setMovie] = useState(null);
  const [showTrailerModal, setShowTrailerModal] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const playerRef = useRef(null);
  const playerDivRef = useRef(null);

  useEffect(() => {
    const styleEl = document.createElement('style');
    styleEl.id = 'kenburns-anim';
    styleEl.textContent = `
      @keyframes kenburns {
        0%   { transform: scale(1.0) translate(0%, 0%); }
        33%  { transform: scale(1.12) translate(-2%, -1%); }
        66%  { transform: scale(1.08) translate(2%, 1%); }
        100% { transform: scale(1.0) translate(0%, 0%); }
      }
      .kb-backdrop {
        animation: kenburns 20s ease-in-out infinite;
        transform-origin: center center;
      }
    `;
    if (!document.getElementById('kenburns-anim')) {
      document.head.appendChild(styleEl);
    }
    return () => {
      const el = document.getElementById('kenburns-anim');
      if (el) el.remove();
    };
  }, []);

  useEffect(() => {
    const movieData = getMovieById(id);
    if (movieData) {
      setMovie(movieData);
      setVideoError(false);
      setVideoPlaying(false);
    }
  }, [id]);

  useEffect(() => {
    if (!movie?.trailerYoutubeId) return;

    const initPlayer = () => {
      if (!playerDivRef.current) return;
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
      playerRef.current = new window.YT.Player(playerDivRef.current, {
        videoId: movie.trailerYoutubeId,
        playerVars: {
          autoplay: 1, mute: 1, loop: 1, controls: 0,
          showinfo: 0, rel: 0, playlist: movie.trailerYoutubeId,
          modestbranding: 1, iv_load_policy: 3, disablekb: 1, playsinline: 1,
        },
        events: {
          onReady: (e) => e.target.playVideo(),
          onStateChange: (e) => {
            if (e.data === 1) setVideoPlaying(true);
          },
          onError: () => setVideoError(true),
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      if (!document.getElementById('yt-api-script')) {
        const tag = document.createElement('script');
        tag.id = 'yt-api-script';
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
      }
      window.onYouTubeIframeAPIReady = initPlayer;
    }

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [movie?.trailerYoutubeId]);

  if (!movie) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#0a0a0f',
        paddingTop: '64px'
      }}>
        <p style={{ color: '#a0a0b0' }}>Movie not found</p>
      </div>
    );
  }

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', paddingTop: '64px' }}>
      {/* Trailer Modal */}
      {showTrailerModal && (
        <div
          onClick={() => setShowTrailerModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(0, 0, 0, 0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ position: 'relative', width: '100%', maxWidth: '900px' }}
          >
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
            <div style={{ aspectRatio: '16/9', background: '#000', borderRadius: '8px', overflow: 'hidden' }}>
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube-nocookie.com/embed/${movie.trailerYoutubeId}?autoplay=1&rel=0&modestbranding=1`}
                title={`${movie.title} Trailer`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{ borderRadius: '8px', display: 'block' }}
              />
            </div>
            <div style={{ textAlign: 'center', marginTop: '12px' }}>
              <a
                href={`https://www.youtube.com/watch?v=${movie.trailerYoutubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#f5c518',
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <FiPlay size={14} /> Can't play? Watch on YouTube
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Hero Banner */}
      <section style={{
        position: 'relative',
        height: '480px',
        overflow: 'hidden',
        background: '#0a0a0f'
      }}>
        {/* Layer 1: Blurred poster — always visible as base/fallback */}
        <div style={{
          position: 'absolute',
          inset: '-15%',
          backgroundImage: `url(${movie.posterUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          filter: 'blur(28px) brightness(0.3)',
          transform: 'scale(1.05)',
          zIndex: 0
        }} />

        {/* Layer 2: YouTube IFrame Player API — mounts here, always runs in background */}
        {movie.trailerYoutubeId && !videoError && (
          <div
            ref={playerDivRef}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '177.78vh',
              minWidth: '100%',
              height: '56.25vw',
              minHeight: '100%',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />
        )}

        {/* Layer 3: Backdrop image — sits ON TOP, fades out once video is confirmed playing */}
        <img
          className="kb-backdrop"
          src={movie.backdropUrl}
          alt={movie.title}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = movie.posterUrl;
            e.target.style.objectFit = 'contain';
            e.target.style.objectPosition = 'center';
          }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 30%',
            zIndex: 2,
            opacity: videoPlaying ? 0 : 1,
            transition: 'opacity 1.5s ease'
          }}
        />

        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, #0a0a0f 0%, rgba(10,10,15,0.55) 50%, rgba(10,10,15,0.15) 100%)',
          zIndex: 3
        }} />
        
        <div className="container" style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '32px 0',
          zIndex: 3
        }}>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 700,
            color: '#fff',
            marginBottom: '16px'
          }}>
            {movie.title}
          </h1>
          
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '16px',
            color: '#a0a0b0'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FiCalendar size={16} />
              {new Date(movie.releaseDate).getFullYear()}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FiClock size={16} />
              {movie.duration} min
            </span>
            <span style={{
              padding: '4px 10px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '6px',
              fontSize: '0.875rem'
            }}>{movie.certificate}</span>
            <span>{movie.language}</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: '48px 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 350px',
            gap: '32px'
          }}>
            {/* Left Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Synopsis */}
              <div style={{
                background: '#1a1a25',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '24px'
              }}>
                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  color: '#f5c518',
                  marginBottom: '16px'
                }}>Synopsis</h2>
                <p style={{ color: '#a0a0b0', lineHeight: 1.7 }}>{movie.synopsis}</p>
              </div>

              {/* Cast & Crew */}
              <div style={{
                background: '#1a1a25',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '24px'
              }}>
                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  color: '#f5c518',
                  marginBottom: '16px'
                }}>Cast & Crew</h2>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '24px'
                }}>
                  <div>
                    <h3 style={{
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: '#fff',
                      marginBottom: '8px'
                    }}>Director</h3>
                    <p style={{ color: '#a0a0b0' }}>{movie.director}</p>
                  </div>
                  
                  <div>
                    <h3 style={{
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: '#fff',
                      marginBottom: '8px'
                    }}>Cast</h3>
                    {movie.cast.map((actor, index) => (
                      <p key={index} style={{ color: '#a0a0b0', marginBottom: '4px' }}>{actor}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Genre */}
              <div style={{
                background: '#1a1a25',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '24px'
              }}>
                <h2 style={{
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  color: '#f5c518',
                  marginBottom: '16px'
                }}>Genre</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {movie.genre.map((g, index) => (
                    <span
                      key={index}
                      style={{
                        padding: '6px 14px',
                        background: 'rgba(245, 197, 24, 0.15)',
                        color: '#f5c518',
                        borderRadius: '9999px',
                        fontSize: '0.875rem',
                        fontWeight: 500
                      }}
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              {/* Rating & Trailer */}
              <div style={{
                background: '#1a1a25',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px'
              }}>
                <div>
                  <h2 style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#f5c518',
                    marginBottom: '8px'
                  }}>Rating & Reviews</h2>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '6px 12px',
                      background: 'rgba(245, 197, 24, 0.15)',
                      borderRadius: '8px'
                    }}>
                      <FiStar style={{ color: '#f5c518' }} size={18} />
                      <span style={{ color: '#f5c518', fontWeight: 700 }}>{movie.rating}</span>
                    </div>
                    <span style={{ color: '#a0a0b0' }}>{movie.votes.toLocaleString()} votes</span>
                  </div>
                </div>
                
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
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Poster */}
              <div style={{
                background: '#1a1a25',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '20px'
              }}>
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  style={{
                    width: '100%',
                    borderRadius: '8px',
                    marginBottom: '16px'
                  }}
                />
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { label: 'Language', value: movie.language },
                    { label: 'Duration', value: `${movie.duration} min` },
                    { label: 'Certificate', value: movie.certificate },
                    { label: 'Release Date', value: new Date(movie.releaseDate).toLocaleDateString() }
                  ].map((item, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.875rem'
                    }}>
                      <span style={{ color: '#a0a0b0' }}>{item.label}</span>
                      <span style={{ color: '#fff', fontWeight: 500 }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Book Tickets */}
              <div style={{
                background: '#1a1a25',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '24px'
              }}>
                <h3 style={{
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  color: '#f5c518',
                  marginBottom: '8px'
                }}>Book Tickets</h3>
                <p style={{ color: '#a0a0b0', fontSize: '0.875rem', marginBottom: '16px' }}>
                  Book your tickets for {movie.title} in {selectedCity}
                </p>
                
                <Link
                  to={`/movie/${movie.id}/showtimes`}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '14px 24px',
                    background: 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
                    borderRadius: '8px',
                    color: '#0a0a0f',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    textAlign: 'center',
                    textDecoration: 'none'
                  }}
                >
                  Select Showtime
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MovieDetail;
