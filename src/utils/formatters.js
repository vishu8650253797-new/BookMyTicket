export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatTime = (timeString) => {
  const time = timeString.trim();
  return time;
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const options = { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  };
  return date.toLocaleDateString('en-US', options);
};

export const formatFullDate = (dateString) => {
  const date = new Date(dateString);
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return date.toLocaleDateString('en-US', options);
};

export const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
};

export const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

export const getSeatLabel = (row, number) => {
  return `${row}${number}`;
};

export const categorizeSeatsByPrice = (seats, ticketPrices) => {
  const categorized = {
    recliner: [],
    premium: [],
    standard: []
  };
  
  seats.forEach(seat => {
    const category = seat.category || 'standard';
    if (categorized[category]) {
      categorized[category].push(seat);
    }
  });
  
  return categorized;
};

export const generateSeatMap = (rows, seatsPerRow) => {
  const seatMap = [];
  const categories = ['recliner', 'recliner', 'premium', 'premium', 'standard'];
  
  for (let i = 0; i < rows; i++) {
    const row = String.fromCharCode(65 + i);
    const category = categories[Math.min(i, categories.length - 1)];
    const rowSeats = [];
    
    for (let j = 1; j <= seatsPerRow; j++) {
      const isBooked = Math.random() < 0.3;
      rowSeats.push({
        id: `${row}${j}`,
        row,
        number: j,
        category,
        isBooked,
        price: category === 'recliner' ? 500 : category === 'premium' ? 350 : 200
      });
    }
    
    seatMap.push(rowSeats);
  }
  
  return seatMap;
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[6-9]\d{9}$/;
  return re.test(phone);
};

export const validateCard = (cardNumber) => {
  const re = /^\d{16}$/;
  return re.test(cardNumber.replace(/\s/g, ''));
};

export const formatCardNumber = (value) => {
  const cleaned = value.replace(/\s/g, '');
  const chunks = cleaned.match(/.{1,4}/g) || [];
  return chunks.join(' ');
};

export const formatExpiry = (value) => {
  const cleaned = value.replace(/\D/g, '');
  if (cleaned.length >= 2) {
    return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
  }
  return cleaned;
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

export const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

export const getShowtimeStatus = (showtime, bookedSeats = [], totalSeats = 120) => {
  const availableSeats = totalSeats - bookedSeats.length;
  const percentageFilled = ((totalSeats - availableSeats) / totalSeats) * 100;
  
  if (percentageFilled >= 80) {
    return 'almost-full';
  } else if (percentageFilled >= 50) {
    return 'filling-fast';
  } else {
    return 'available';
  }
};

export const getShowtimeColor = (status) => {
  switch (status) {
    case 'almost-full':
      return 'var(--accent-red)';
    case 'filling-fast':
      return '#f39c12';
    case 'available':
      return '#27ae60';
    default:
      return 'var(--text-muted)';
  }
};
