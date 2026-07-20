import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { formatCurrency, formatDate, formatTime } from '../utils/formatters';
import { FiDownload, FiHome, FiCheck, FiCalendar, FiClock, FiMapPin, FiUser } from 'react-icons/fi';

const BookingConfirmation = () => {
  const [bookingId, setBookingId] = useState('');
  const {
    selectedMovie,
    selectedDate,
    selectedTheater,
    selectedScreen,
    selectedShowtime,
    selectedSeats,
    contactInfo,
    dispatch
  } = useBooking();

  useEffect(() => {
    const generatedId = 'BMT-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    setBookingId(generatedId);
  }, []);

  if (!selectedMovie) {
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
          <p style={{ color: '#a0a0b0', marginBottom: '16px' }}>No booking information found</p>
          <Link to="/" style={{
            padding: '12px 24px',
            background: '#f5c518',
            borderRadius: '8px',
            color: '#0a0a0f',
            fontWeight: 600,
            textDecoration: 'none'
          }}>
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const totalAmount = selectedSeats.reduce((total, seat) => {
    if (seat.category === 'recliner') return total + 500;
    if (seat.category === 'premium') return total + 350;
    return total + 250;
  }, 0) + 30;

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', paddingTop: '64px', paddingBottom: '40px' }}>
      <div className="container" style={{ padding: '32px 0' }}>
        {/* Success Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px'
          }}>
            <FiCheck size={32} color="#fff" />
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
            Booking Confirmed!
          </h1>
          <p style={{ color: '#a0a0b0' }}>
            Your tickets have been booked successfully
          </p>
          <p style={{ color: '#f5c518', fontSize: '1.125rem', fontWeight: 600, marginTop: '8px' }}>
            Booking ID: {bookingId}
          </p>
        </div>

        {/* Ticket Card */}
        <div style={{
          maxWidth: '600px',
          margin: '0 auto',
          background: '#1a1a25',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '16px',
          overflow: 'hidden'
        }}>
          {/* Ticket Header */}
          <div style={{
            background: 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
            padding: '24px',
            textAlign: 'center'
          }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0a0a0f', marginBottom: '4px' }}>
              {selectedMovie.title}
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'rgba(10,10,15,0.8)' }}>
              {selectedTheater?.name} - {selectedScreen?.type}
            </p>
          </div>

          {/* Ticket Details */}
          <div style={{ padding: '24px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FiCalendar style={{ color: '#f5c518' }} size={18} />
                <span style={{ color: '#fff' }}>{formatDate(selectedDate)}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FiClock style={{ color: '#f5c518' }} size={18} />
                <span style={{ color: '#fff' }}>{formatTime(selectedShowtime)}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FiMapPin style={{ color: '#f5c518' }} size={18} />
                <span style={{ color: '#fff' }}>{selectedTheater?.name}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FiUser style={{ color: '#f5c518' }} size={18} />
                <span style={{ color: '#fff' }}>
                  {selectedSeats.length} Ticket{selectedSeats.length > 1 ? 's' : ''} - {selectedSeats.map(s => `${s.row}${s.number}`).join(', ')}
                </span>
              </div>
            </div>

            <div style={{ 
              borderTop: '1px dashed rgba(255, 255, 255, 0.2)', 
              borderBottom: '1px dashed rgba(255, 255, 255, 0.2)',
              padding: '16px 0',
              marginBottom: '24px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#a0a0b0' }}>Name</span>
                <span style={{ color: '#fff', fontWeight: 500 }}>{contactInfo?.name || 'Guest'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#a0a0b0' }}>Total Paid</span>
                <span style={{ color: '#f5c518', fontWeight: 700, fontSize: '1.125rem' }}>
                  {formatCurrency(totalAmount)}
                </span>
              </div>
            </div>

            {/* QR Code Placeholder */}
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{
                width: '120px',
                height: '120px',
                background: '#fff',
                borderRadius: '8px',
                margin: '0 auto 8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{
                  width: '100px',
                  height: '100px',
                  background: 'repeating-linear-gradient(0deg, #000 0px, #000 4px, transparent 4px, transparent 8px)',
                  opacity: 0.8
                }} />
              </div>
              <p style={{ fontSize: '0.75rem', color: '#6b6b7b' }}>Scan at the entrance</p>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <button style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 20px',
                background: '#252532',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}>
                <FiDownload size={18} />
                Download
              </button>
              <Link to="/" style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 20px',
                background: '#f5c518',
                borderRadius: '8px',
                color: '#0a0a0f',
                fontSize: '0.875rem',
                fontWeight: 700,
                textDecoration: 'none'
              }}>
                <FiHome size={18} />
                Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;