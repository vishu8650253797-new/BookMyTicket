import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieById } from '../data/movies';
import { getTheatersByCity } from '../data/theaters';
import { useBooking } from '../context/BookingContext';
import { formatTime } from '../utils/formatters';
import { FiMapPin, FiChevronRight } from 'react-icons/fi';

const SelectShowtime = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedCity, dispatch } = useBooking();
  
  const [movie, setMovie] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [theaters, setTheaters] = useState([]);
  const [selectedTheater, setSelectedTheater] = useState(null);
  const [selectedScreen, setSelectedScreen] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState('');

  useEffect(() => {
    const movieData = getMovieById(id);
    if (movieData) {
      setMovie(movieData);
      dispatch({ type: 'SET_SELECTED_MOVIE', payload: movieData });
      
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      setSelectedDate(tomorrow.toISOString().split('T')[0]);
      
      const cityTheaters = getTheatersByCity(selectedCity);
      setTheaters(cityTheaters);
    }
  }, [id, selectedCity, dispatch]);

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    
    return dates;
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date.toISOString().split('T')[0]);
    setSelectedTheater(null);
    setSelectedScreen(null);
    setSelectedShowtime('');
  };

  const handleShowtimeSelect = (theater, screen, showtime) => {
    setSelectedTheater(theater);
    setSelectedScreen(screen);
    setSelectedShowtime(showtime);
    dispatch({ type: 'SET_SELECTED_THEATER', payload: theater });
    dispatch({ type: 'SET_SELECTED_SCREEN', payload: screen });
    dispatch({ type: 'SET_SELECTED_SHOWTIME', payload: showtime });
  };

  const handleProceedToSeats = () => {
    if (selectedTheater && selectedScreen && selectedShowtime) {
      dispatch({ type: 'SET_SELECTED_DATE', payload: selectedDate });
      navigate(`/movie/${id}/seats`);
    }
  };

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
    <div style={{ background: '#0a0a0f', minHeight: '100vh', paddingTop: '64px', paddingBottom: '40px' }}>
      <div className="container" style={{ padding: '32px 0' }}>
        {/* Movie Header */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
            <img
              src={movie.posterUrl}
              alt={movie.title}
              style={{ width: '80px', height: '120px', objectFit: 'cover', borderRadius: '8px' }}
            />
            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                {movie.title}
              </h1>
              <p style={{ color: '#a0a0b0', fontSize: '0.875rem', marginBottom: '12px' }}>
                Select showtime and theater for your booking
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {movie.genre.map((g, index) => (
                  <span
                    key={index}
                    style={{
                      padding: '4px 12px',
                      background: 'rgba(245, 197, 24, 0.15)',
                      color: '#f5c518',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: 500
                    }}
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Date Selection */}
        <div style={{ marginBottom: '32px' }}>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f5c518', marginBottom: '16px' }}>
            Select Date
          </h2>
          <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
            {generateDates().map((date, index) => {
              const dateStr = date.toISOString().split('T')[0];
              const isSelected = dateStr === selectedDate;
              const isToday = index === 0;
              const isTomorrow = index === 1;
              
              return (
                <button
                  key={dateStr}
                  onClick={() => handleDateSelect(date)}
                  style={{
                    flexShrink: 0,
                    padding: '12px 20px',
                    background: isSelected ? '#f5c518' : '#1a1a25',
                    border: `1px solid ${isSelected ? '#f5c518' : 'rgba(255, 255, 255, 0.08)'}`,
                    borderRadius: '12px',
                    color: isSelected ? '#0a0a0f' : '#fff',
                    cursor: 'pointer',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '0.75rem', fontWeight: 500, marginBottom: '4px' }}>
                    {isToday ? 'Today' : isTomorrow ? 'Tomorrow' : date.toLocaleDateString('en-US', { weekday: 'short' })}
                  </div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{date.getDate()}</div>
                  <div style={{ fontSize: '0.75rem' }}>
                    {date.toLocaleDateString('en-US', { month: 'short' })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Theaters */}
        <div>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f5c518', marginBottom: '16px' }}>
            Theaters in {selectedCity}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {theaters.map((theater) => (
              <div
                key={theater.id}
                style={{
                  background: '#1a1a25',
                  border: `1px solid ${selectedTheater?.id === theater.id ? '#f5c518' : 'rgba(255, 255, 255, 0.08)'}`,
                  borderRadius: '12px',
                  padding: '20px',
                  cursor: 'pointer'
                }}
              >
                <div style={{ marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>
                    {theater.name}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: '#a0a0b0' }}>
                    <FiMapPin size={14} />
                    <span>{theater.distance}</span>
                    <span style={{ color: '#6b6b7b' }}>•</span>
                    <span>{theater.address}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {theater.screens.map((screen) => (
                    <div key={screen.id} style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '16px' }}>
                      <div style={{ marginBottom: '12px' }}>
                        <span style={{
                          padding: '4px 10px',
                          background: '#f5c518',
                          color: '#0a0a0f',
                          borderRadius: '6px',
                          fontSize: '0.75rem',
                          fontWeight: 700
                        }}>
                          {screen.type}
                        </span>
                      </div>
                      
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {screen.showtimes.map((showtime, index) => {
                          const isSelected = selectedTheater?.id === theater.id && 
                                          selectedScreen?.id === screen.id && 
                                          selectedShowtime === showtime;
                          
                          return (
                            <button
                              key={index}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleShowtimeSelect(theater, screen, showtime);
                              }}
                              style={{
                                padding: '10px 16px',
                                background: isSelected ? '#f5c518' : '#252532',
                                border: `1px solid ${isSelected ? '#f5c518' : 'rgba(255, 255, 255, 0.08)'}`,
                                borderRadius: '8px',
                                color: isSelected ? '#0a0a0f' : '#fff',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                cursor: 'pointer'
                              }}
                            >
                              {formatTime(showtime)}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Select Seats Button - Inline */}
        {selectedTheater && selectedScreen && selectedShowtime && (
          <div style={{
            marginTop: '32px',
            background: '#1a1a25',
            border: '1px solid rgba(245, 197, 24, 0.3)',
            borderRadius: '16px',
            padding: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>
                  {selectedTheater.name} - {selectedScreen.type}
                </h4>
                <p style={{ fontSize: '0.875rem', color: '#a0a0b0' }}>
                  {new Date(selectedDate).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })} • {formatTime(selectedShowtime)}
                </p>
              </div>
              
              <button
                onClick={handleProceedToSeats}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '14px 32px',
                  background: 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
                  borderRadius: '10px',
                  color: '#0a0a0f',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: 'none',
                  whiteSpace: 'nowrap'
                }}
              >
                Select Seats
                <FiChevronRight size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SelectShowtime;
