import React from 'react';
import { useBooking } from '../context/BookingContext';
import { formatCurrency, formatDate, formatTime, getSeatLabel } from '../utils/formatters';
import { FiFilm, FiMapPin, FiClock, FiCalendar } from 'react-icons/fi';

const BookingSummary = ({ showCheckoutButton = false, onProceedToCheckout }) => {
  const {
    selectedMovie,
    selectedDate,
    selectedTheater,
    selectedScreen,
    selectedShowtime,
    selectedSeats
  } = useBooking();

  if (!selectedMovie) {
    return (
      <div style={{
        background: '#1a1a25',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '12px',
        padding: '24px',
        textAlign: 'center'
      }}>
        <p style={{ color: '#a0a0b0' }}>No booking details available</p>
      </div>
    );
  }

  const ticketPrice = selectedSeats.reduce((total, seat) => {
    if (seat.category === 'recliner') return total + 500;
    if (seat.category === 'premium') return total + 350;
    return total + 250;
  }, 0);

  const convenienceFee = selectedSeats.length > 0 ? 30 : 0;
  const total = ticketPrice + convenienceFee;

  return (
    <div style={{
      background: '#1a1a25',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      borderRadius: '12px',
      padding: '24px'
    }}>
      <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f5c518', marginBottom: '20px' }}>
        Booking Summary
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FiFilm style={{ color: '#f5c518' }} size={18} />
          <span style={{ color: '#fff', fontWeight: 500 }}>{selectedMovie.title}</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FiMapPin style={{ color: '#f5c518' }} size={18} />
          <span style={{ color: '#a0a0b0', fontSize: '0.875rem' }}>
            {selectedTheater?.name} - {selectedScreen?.type}
          </span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FiCalendar style={{ color: '#f5c518' }} size={18} />
          <span style={{ color: '#a0a0b0', fontSize: '0.875rem' }}>
            {formatDate(selectedDate)}
          </span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FiClock style={{ color: '#f5c518' }} size={18} />
          <span style={{ color: '#a0a0b0', fontSize: '0.875rem' }}>
            {formatTime(selectedShowtime)}
          </span>
        </div>
      </div>

      {selectedSeats.length > 0 && (
        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '16px', marginBottom: '16px' }}>
          <p style={{ color: '#a0a0b0', fontSize: '0.875rem', marginBottom: '8px' }}>
            Selected Seats ({selectedSeats.length})
          </p>
          <p style={{ color: '#fff', fontSize: '0.875rem', marginBottom: '8px' }}>
            {selectedSeats.map(s => `${s.row}${s.number}`).join(', ')}
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.875rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#a0a0b0' }}>Tickets</span>
              <span style={{ color: '#fff' }}>{formatCurrency(ticketPrice)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#a0a0b0' }}>Convenience Fee</span>
              <span style={{ color: '#fff' }}>{formatCurrency(convenienceFee)}</span>
            </div>
          </div>
        </div>
      )}

      <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: showCheckoutButton ? '16px' : '0' }}>
          <span style={{ color: '#fff', fontWeight: 600 }}>Total</span>
          <span style={{ color: '#f5c518', fontWeight: 700, fontSize: '1.25rem' }}>
            {formatCurrency(total)}
          </span>
        </div>
        
        {showCheckoutButton && selectedSeats.length > 0 && (
          <button
            onClick={onProceedToCheckout}
            style={{
              width: '100%',
              padding: '14px 24px',
              background: 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
              borderRadius: '8px',
              color: '#0a0a0f',
              fontSize: '0.875rem',
              fontWeight: 700,
              cursor: 'pointer',
              border: 'none',
              marginTop: '16px'
            }}
          >
            Proceed to Checkout
          </button>
        )}
      </div>
    </div>
  );
};

export default BookingSummary;
