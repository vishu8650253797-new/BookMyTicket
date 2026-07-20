import React from 'react';
import { useCountdown } from '../hooks/useBooking';

const CountdownTimer = ({ targetDate, onExpire, className = '' }) => {
  const { days, hours, minutes, seconds, isExpired } = useCountdown(targetDate, onExpire);

  if (isExpired) {
    return (
      <div className={`text-center ${className}`}>
        <span className="text-red font-bold">Expired</span>
      </div>
    );
  }

  const formatNumber = (num) => {
    return num.toString().padStart(2, '0');
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {days > 0 && (
        <>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-gold">{formatNumber(days)}</span>
            <span className="text-xs text-muted uppercase">Days</span>
          </div>
          <span className="text-gold font-bold">:</span>
        </>
      )}
      
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold text-gold">{formatNumber(hours)}</span>
        <span className="text-xs text-muted uppercase">Hours</span>
      </div>
      <span className="text-gold font-bold">:</span>
      
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold text-gold">{formatNumber(minutes)}</span>
        <span className="text-xs text-muted uppercase">Mins</span>
      </div>
      <span className="text-gold font-bold">:</span>
      
      <div className="flex flex-col items-center">
        <span className="text-2xl font-bold text-gold">{formatNumber(seconds)}</span>
        <span className="text-xs text-muted uppercase">Secs</span>
      </div>
    </div>
  );
};

export default CountdownTimer;
