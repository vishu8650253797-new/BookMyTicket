import React, { createContext, useContext, useReducer, useEffect } from 'react';

const BookingContext = createContext();

const initialState = {
  selectedMovie: null,
  selectedDate: '',
  selectedTheater: null,
  selectedScreen: null,
  selectedShowtime: '',
  selectedSeats: [],
  ticketPrices: {
    recliner: 500,
    premium: 350,
    standard: 200
  },
  promoCode: '',
  discount: 0,
  contactInfo: {
    name: '',
    email: '',
    phone: ''
  },
  paymentMethod: '',
  bookingId: '',
  selectedCity: 'Mumbai',
  foodAndBeverages: [],
  convenienceFee: 30,
  taxes: 18
};

const bookingReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SELECTED_MOVIE':
      return { ...state, selectedMovie: action.payload };
    
    case 'SET_SELECTED_DATE':
      return { ...state, selectedDate: action.payload };
    
    case 'SET_SELECTED_THEATER':
      return { ...state, selectedTheater: action.payload };
    
    case 'SET_SELECTED_SCREEN':
      return { ...state, selectedScreen: action.payload };
    
    case 'SET_SELECTED_SHOWTIME':
      return { ...state, selectedShowtime: action.payload };
    
    case 'SET_SELECTED_SEATS':
      return { ...state, selectedSeats: action.payload };
    
    case 'ADD_SEAT':
      if (state.selectedSeats.length >= 10) {
        return state;
      }
      return {
        ...state,
        selectedSeats: [...state.selectedSeats, action.payload]
      };
    
    case 'REMOVE_SEAT':
      return {
        ...state,
        selectedSeats: state.selectedSeats.filter(
          seat => seat.row !== action.payload.row || seat.number !== action.payload.number
        )
      };
    
    case 'TOGGLE_SEAT':
      const seatExists = state.selectedSeats.some(
        seat => seat.row === action.payload.row && seat.number === action.payload.number
      );
      
      if (seatExists) {
        return {
          ...state,
          selectedSeats: state.selectedSeats.filter(
            seat => seat.row !== action.payload.row || seat.number !== action.payload.number
          )
        };
      } else {
        if (state.selectedSeats.length >= 10) {
          return state;
        }
        return {
          ...state,
          selectedSeats: [...state.selectedSeats, action.payload]
        };
      }
    
    case 'SET_PROMO_CODE':
      return { ...state, promoCode: action.payload };
    
    case 'SET_DISCOUNT':
      return { ...state, discount: action.payload };
    
    case 'SET_CONTACT_INFO':
      return { 
        ...state, 
        contactInfo: { ...state.contactInfo, ...action.payload }
      };
    
    case 'SET_PAYMENT_METHOD':
      return { ...state, paymentMethod: action.payload };
    
    case 'SET_BOOKING_ID':
      return { ...state, bookingId: action.payload };
    
    case 'SET_SELECTED_CITY':
      return { ...state, selectedCity: action.payload };
    
    case 'ADD_FOOD_BEVERAGE':
      return {
        ...state,
        foodAndBeverages: [...state.foodAndBeverages, action.payload]
      };
    
    case 'REMOVE_FOOD_BEVERAGE':
      return {
        ...state,
        foodAndBeverages: state.foodAndBeverages.filter(
          item => item.id !== action.payload
        )
      };
    
    case 'UPDATE_FOOD_BEVERAGE_QUANTITY':
      return {
        ...state,
        foodAndBeverages: state.foodAndBeverages.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0)
      };
    
    case 'CLEAR_BOOKING':
      return {
        ...initialState,
        selectedCity: state.selectedCity
      };
    
    case 'RESET_SELECTION':
      return {
        ...state,
        selectedSeats: [],
        selectedShowtime: '',
        selectedScreen: null
      };
    
    default:
      return state;
  }
};

export const BookingProvider = ({ children }) => {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  useEffect(() => {
    const savedCity = localStorage.getItem('selectedCity');
    if (savedCity) {
      dispatch({ type: 'SET_SELECTED_CITY', payload: savedCity });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('selectedCity', state.selectedCity);
  }, [state.selectedCity]);

  const calculateTotal = () => {
    let subtotal = 0;
    
    state.selectedSeats.forEach(seat => {
      const price = state.ticketPrices[seat.category] || state.ticketPrices.standard;
      subtotal += price;
    });
    
    state.foodAndBeverages.forEach(item => {
      subtotal += item.price * item.quantity;
    });
    
    const discountAmount = subtotal * (state.discount / 100);
    const afterDiscount = subtotal - discountAmount;
    const convenienceFee = state.selectedSeats.length > 0 ? state.convenienceFee : 0;
    const taxes = Math.round(afterDiscount * (state.taxes / 100));
    const total = afterDiscount + convenienceFee + taxes;
    
    return {
      subtotal,
      discountAmount,
      convenienceFee,
      taxes,
      total
    };
  };

  const generateBookingId = () => {
    const prefix = 'BMT';
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}${timestamp}${random}`;
  };

  const value = {
    ...state,
    dispatch,
    calculateTotal,
    generateBookingId
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
