import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiStar, FiPhone, FiX, FiFilm, FiClock } from 'react-icons/fi';
import { getNowShowingMovies } from '../data/movies';

const showtimes = ['10:00 AM', '1:15 PM', '4:30 PM', '7:45 PM', '10:30 PM'];

const cinemas = [
  {
    id: 1,
    name: "PVR Cinemas - Saharanpur",
    address: "Mall Road, Saharanpur, Uttar Pradesh 247001",
    screens: 5,
    rating: 4.5,
    phone: "+91 8650253797",
    features: ["Dolby Atmos", "4K Projection", "Recliner Seats"]
  },
  {
    id: 2,
    name: "INOX Movies - Saharanpur",
    address: "Civil Lines, Saharanpur, Uttar Pradesh 247001",
    screens: 4,
    rating: 4.3,
    phone: "+91 8650253798",
    features: ["DTS Sound", "3D Screens", "Premium Lounge"]
  },
  {
    id: 3,
    name: "Cinepolis - City Center",
    address: "NH-73, Saharanpur Bypass, Uttar Pradesh 247001",
    screens: 6,
    rating: 4.6,
    phone: "+91 8650253799",
    features: ["IMAX", "Dolby Vision", "VIP Seats"]
  },
  {
    id: 4,
    name: "Miraj Cinemas - Ambala Road",
    address: "Ambala Road, Saharanpur, Uttar Pradesh 247001",
    screens: 3,
    rating: 4.1,
    phone: "+91 8650253800",
    features: ["Dolby Digital", "2K Projection", "Food Court"]
  },
  {
    id: 5,
    name: "Wave Cinemas - Court Road",
    address: "Court Road, Saharanpur, Uttar Pradesh 247001",
    screens: 4,
    rating: 4.0,
    phone: "+91 8650253801",
    features: ["SDDS Sound", "3D Enabled", "Cafeteria"]
  },
  {
    id: 6,
    name: "Gold Cinema - Dehradun Road",
    address: "Dehradun Road, Saharanpur, Uttar Pradesh 247001",
    screens: 3,
    rating: 4.2,
    phone: "+91 8650253802",
    features: ["DTS Surround", "Comfortable Seats", "Snacks Bar"]
  }
];

const Cinemas = () => {
  const [selectedCinema, setSelectedCinema] = useState(null);
  const movies = getNowShowingMovies().slice(0, 6);

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', paddingTop: '80px' }}>

      {/* Shows Modal */}
      {selectedCinema && (
        <div
          onClick={() => setSelectedCinema(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 200,
            background: 'rgba(0,0,0,0.85)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '24px'
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#1a1a25',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '20px',
              width: '100%',
              maxWidth: '780px',
              maxHeight: '85vh',
              overflowY: 'auto',
              padding: '32px'
            }}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>
                  {selectedCinema.name}
                </h2>
                <p style={{ color: '#a0a0b0', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiMapPin size={14} />
                  {selectedCinema.address}
                </p>
              </div>
              <button
                onClick={() => setSelectedCinema(null)}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: 'none', borderRadius: '50%',
                  width: '36px', height: '36px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#a0a0b0', cursor: 'pointer', flexShrink: 0
                }}
              >
                <FiX size={18} />
              </button>
            </div>

            {/* Movies List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {movies.map(movie => (
                <div
                  key={movie.id}
                  style={{
                    background: '#0a0a0f',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '12px',
                    padding: '20px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '40px', height: '40px',
                        background: 'rgba(245,197,24,0.1)',
                        borderRadius: '8px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <FiFilm size={18} color="#f5c518" />
                      </div>
                      <div>
                        <h4 style={{ color: '#fff', fontWeight: 600, fontSize: '1rem' }}>{movie.title}</h4>
                        <p style={{ color: '#6b6b7b', fontSize: '0.8rem' }}>
                          {movie.language} • {movie.certificate} • {movie.duration} min
                        </p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <FiStar size={14} color="#f5c518" />
                      <span style={{ color: '#f5c518', fontSize: '0.875rem', fontWeight: 600 }}>{movie.rating}</span>
                    </div>
                  </div>

                  {/* Showtimes */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <span style={{ color: '#6b6b7b', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <FiClock size={13} /> Showtimes:
                    </span>
                    {showtimes.map(time => (
                      <Link
                        key={time}
                        to={`/movie/${movie.id}/showtimes`}
                        style={{
                          padding: '6px 14px',
                          background: 'rgba(245,197,24,0.1)',
                          border: '1px solid rgba(245,197,24,0.25)',
                          borderRadius: '6px',
                          color: '#f5c518',
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          textDecoration: 'none',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={e => {
                          e.target.style.background = '#f5c518';
                          e.target.style.color = '#0a0a0f';
                        }}
                        onMouseLeave={e => {
                          e.target.style.background = 'rgba(245,197,24,0.1)';
                          e.target.style.color = '#f5c518';
                        }}
                      >
                        {time}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="container" style={{ padding: '40px 0 80px' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fff', marginBottom: '8px', textAlign: 'center' }}>
          Our Cinemas
        </h1>
        <p style={{ color: '#a0a0b0', fontSize: '1.125rem', marginBottom: '48px', textAlign: 'center' }}>
          Premium movie experiences across the city
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '24px'
        }}>
          {cinemas.map((cinema) => (
            <div
              key={cinema.id}
              style={{
                background: '#1a1a25',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '24px',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#fff', flex: 1, paddingRight: '16px' }}>
                  {cinema.name}
                </h3>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '4px',
                  background: 'rgba(245, 197, 24, 0.1)',
                  padding: '4px 10px', borderRadius: '6px'
                }}>
                  <FiStar size={14} color="#f5c518" />
                  <span style={{ color: '#f5c518', fontSize: '0.875rem', fontWeight: 600 }}>{cinema.rating}</span>
                </div>
              </div>

              <p style={{ color: '#a0a0b0', fontSize: '0.9rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FiMapPin size={16} /> {cinema.address}
              </p>
              <p style={{ color: '#a0a0b0', fontSize: '0.9rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FiPhone size={16} /> {cinema.phone}
              </p>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                {cinema.features.map((feature, fIndex) => (
                  <span key={fIndex} style={{
                    padding: '4px 12px',
                    background: 'rgba(245, 197, 24, 0.1)',
                    borderRadius: '6px', fontSize: '0.8rem', color: '#f5c518'
                  }}>
                    {feature}
                  </span>
                ))}
              </div>

              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
                <span style={{ color: '#6b6b7b', fontSize: '0.875rem' }}>{cinema.screens} Screens</span>
                <button
                  onClick={() => setSelectedCinema(cinema)}
                  style={{
                    padding: '8px 20px',
                    background: '#f5c518',
                    border: 'none', borderRadius: '6px',
                    color: '#0a0a0f', fontSize: '0.875rem',
                    fontWeight: 600, cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={e => e.target.style.background = '#e6b800'}
                  onMouseLeave={e => e.target.style.background = '#f5c518'}
                >
                  View Shows
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cinemas;
