import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMovieById } from '../data/movies';
import { useBooking } from '../context/BookingContext';
import SeatMap from '../components/SeatMap';
import BookingSummary from '../components/BookingSummary';
import { generateSeatMap } from '../utils/formatters';

const SelectSeats = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    selectedMovie,
    selectedDate,
    selectedTheater,
    selectedScreen,
    selectedShowtime,
    selectedSeats,
    dispatch
  } = useBooking();

  const [movie, setMovie] = useState(null);
  const [seatMap, setSeatMap] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const movieData = getMovieById(id);
    if (movieData) {
      setMovie(movieData);
      
      const generatedSeatMap = generateSeatMap(14, 16);
      setSeatMap(generatedSeatMap);
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (!selectedMovie || !selectedTheater || !selectedShowtime) {
      navigate(`/movie/${id}/showtimes`);
    }
  }, [selectedMovie, selectedTheater, selectedShowtime, id, navigate]);

  const handleSeatSelect = (seats) => {
    dispatch({ type: 'SET_SELECTED_SEATS', payload: seats });
  };

  const handleProceedToCheckout = () => {
    if (selectedSeats.length > 0) {
      navigate('/checkout');
    }
  };

  if (isLoading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#0a0a0f',
        paddingTop: '64px'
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
          <p style={{ color: '#a0a0b0' }}>Loading seat map...</p>
        </div>
      </div>
    );
  }

  if (!movie || !selectedTheater || !selectedScreen) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#0a0a0f',
        paddingTop: '64px'
      }}>
        <p style={{ color: '#a0a0b0' }}>Please select a showtime first</p>
      </div>
    );
  }

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', paddingTop: '64px', paddingBottom: '120px' }}>
      <div className="container" style={{ padding: '32px 0' }}>
        {/* Header */}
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
              <div style={{ color: '#a0a0b0', fontSize: '0.875rem' }}>
                <p style={{ marginBottom: '4px' }}>{selectedTheater.name} - {selectedScreen.type}</p>
                <p style={{ marginBottom: '4px' }}>
                  {new Date(selectedDate).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
                <p>{selectedShowtime}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '32px' }}>
          <div>
            <SeatMap
              rows={14}
              seatsPerRow={16}
              selectedSeats={selectedSeats}
              onSeatSelect={handleSeatSelect}
            />
          </div>
          
          <div>
            <BookingSummary
              showCheckoutButton={true}
              onProceedToCheckout={handleProceedToCheckout}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectSeats;
