import React from 'react';
import { getSeatLabel } from '../utils/formatters';

const SeatMap = ({ rows, seatsPerRow, selectedSeats, onSeatSelect }) => {
  const rowLabels = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const handleSeatClick = (row, number, category) => {
    const seatId = `${row}${number}`;
    const isSelected = selectedSeats.some(s => s.id === seatId);
    
    if (isSelected) {
      onSeatSelect(selectedSeats.filter(s => s.id !== seatId));
    } else {
      if (selectedSeats.length >= 10) {
        alert('Maximum 10 seats allowed per booking');
        return;
      }
      onSeatSelect([...selectedSeats, { id: seatId, row, number, category }]);
    }
  };

  const getCategory = (rowIndex) => {
    if (rowIndex < 2) return 'recliner';
    if (rowIndex < 5) return 'premium';
    return 'standard';
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'recliner': return '#f5c518';
      case 'premium': return '#a855f7';
      default: return '#3b82f6';
    }
  };

  const isSeatSelected = (row, number) => {
    return selectedSeats.some(s => s.id === `${row}${number}`);
  };

  const isSeatBooked = (row, number) => {
    const bookedSeats = ['A5', 'A6', 'B10', 'C3', 'D15', 'E8'];
    return bookedSeats.includes(`${row}${number}`);
  };

  return (
    <div style={{
      background: '#1a1a25',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      borderRadius: '12px',
      padding: '24px'
    }}>
      {/* Screen */}
      <div style={{ marginBottom: '32px', textAlign: 'center' }}>
        <div style={{
          height: '8px',
          background: 'linear-gradient(to bottom, #f5c518 0%, transparent 100%)',
          borderRadius: '50% 50% 0 0',
          maxWidth: '80%',
          margin: '0 auto 8px',
          opacity: 0.5
        }} />
        <p style={{ color: '#6b6b7b', fontSize: '0.75rem' }}>SCREEN</p>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {[
          { label: 'Recliner', color: '#f5c518' },
          { label: 'Premium', color: '#a855f7' },
          { label: 'Standard', color: '#3b82f6' },
          { label: 'Selected', color: '#22c55e' },
          { label: 'Booked', color: '#6b6b7b' }
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '16px', height: '16px', background: item.color, borderRadius: '4px' }} />
            <span style={{ color: '#a0a0b0', fontSize: '0.75rem' }}>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Seats */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', overflowX: 'auto' }}>
        {Array.from({ length: rows }).map((_, rowIndex) => {
          const row = rowLabels[rowIndex];
          const category = getCategory(rowIndex);
          const categoryColor = getCategoryColor(category);
          
          return (
            <div key={row} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '24px', color: '#6b6b7b', fontSize: '0.75rem', fontWeight: 600 }}>{row}</span>
              <div style={{ display: 'flex', gap: '4px' }}>
                {Array.from({ length: seatsPerRow }).map((_, seatIndex) => {
                  const number = seatIndex + 1;
                  const isSelected = isSeatSelected(row, number);
                  const isBooked = isSeatBooked(row, number);
                  
                  return (
                    <button
                      key={number}
                      onClick={() => !isBooked && handleSeatClick(row, number, category)}
                      disabled={isBooked}
                      style={{
                        width: '28px',
                        height: '28px',
                        background: isBooked ? '#6b6b7b' : isSelected ? '#22c55e' : categoryColor,
                        border: 'none',
                        borderRadius: '4px',
                        color: '#fff',
                        fontSize: '0.625rem',
                        fontWeight: 600,
                        cursor: isBooked ? 'not-allowed' : 'pointer',
                        opacity: isBooked ? 0.5 : 1
                      }}
                    >
                      {number}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Info */}
      {selectedSeats.length > 0 && (
        <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <p style={{ color: '#a0a0b0', fontSize: '0.875rem', marginBottom: '8px' }}>
            Selected Seats: {selectedSeats.length}
          </p>
          <p style={{ color: '#fff', fontSize: '0.875rem' }}>
            {selectedSeats.map(s => `${s.row}${s.number}`).join(', ')}
          </p>
        </div>
      )}
    </div>
  );
};

export default SeatMap;
