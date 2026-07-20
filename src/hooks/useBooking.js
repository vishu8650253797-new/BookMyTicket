import { useState, useEffect, useCallback } from 'react';

export const useCountdown = (targetDate, onExpire) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false
  });

  const calculateTimeLeft = useCallback(() => {
    const difference = targetDate - new Date();
    
    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      
      return {
        days,
        hours,
        minutes,
        seconds,
        isExpired: false
      };
    }
    
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isExpired: true
    };
  }, [targetDate]);

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      setTimeLeft(newTimeLeft);
      
      if (newTimeLeft.isExpired && onExpire) {
        onExpire();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeLeft, onExpire]);

  return timeLeft;
};

export const useBooking = () => {
  const [bookingStep, setBookingStep] = useState(1);
  const [isBookingComplete, setIsBookingComplete] = useState(false);
  
  const nextStep = () => {
    setBookingStep(prev => prev + 1);
  };
  
  const previousStep = () => {
    setBookingStep(prev => Math.max(1, prev - 1));
  };
  
  const resetBooking = () => {
    setBookingStep(1);
    setIsBookingComplete(false);
  };
  
  const completeBooking = () => {
    setIsBookingComplete(true);
  };
  
  return {
    bookingStep,
    isBookingComplete,
    nextStep,
    previousStep,
    resetBooking,
    completeBooking
  };
};
