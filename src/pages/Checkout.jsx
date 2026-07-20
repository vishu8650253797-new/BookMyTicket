import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { formatCurrency, validateEmail, validatePhone } from '../utils/formatters';
import { FiCreditCard, FiSmartphone, FiCheck, FiCamera } from 'react-icons/fi';

const Checkout = () => {
  const navigate = useNavigate();
  const {
    selectedMovie,
    selectedDate,
    selectedTheater,
    selectedScreen,
    selectedShowtime,
    selectedSeats,
    dispatch,
    calculateTotal
  } = useBooking();

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const ticketPrice = selectedSeats.reduce((total, seat) => {
    if (seat.category === 'recliner') return total + 500;
    if (seat.category === 'premium') return total + 350;
    return total + 250;
  }, 0);

  const convenienceFee = 30;
  const total = ticketPrice + convenienceFee;

  useEffect(() => {
    if (!selectedMovie || !selectedTheater || !selectedSeats.length) {
      navigate('/');
    }
  }, [selectedMovie, selectedTheater, selectedSeats, navigate]);

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Invalid email';
    }
    if (!phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!validatePhone(phone)) {
      newErrors.phone = 'Invalid phone';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleConfirmBooking = async () => {
    if (!validateForm()) return;

    setIsProcessing(true);
    
    dispatch({ type: 'SET_CONTACT_INFO', payload: { name, email, phone } });
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    navigate('/confirmation');
  };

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
        <p style={{ color: '#a0a0b0' }}>No booking information</p>
      </div>
    );
  }

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', paddingTop: '64px', paddingBottom: '40px' }}>
      <div className="container" style={{ padding: '32px 0' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff', marginBottom: '32px' }}>
          Checkout
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '32px' }}>
          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Contact Info */}
            <div style={{
              background: '#1a1a25',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
              padding: '24px'
            }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f5c518', marginBottom: '20px' }}>
                Contact Information
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', color: '#a0a0b0', marginBottom: '6px' }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      background: '#252532',
                      border: `1px solid ${errors.name ? '#ef4444' : 'rgba(255, 255, 255, 0.08)'}`,
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '0.875rem',
                      outline: 'none'
                    }}
                  />
                  {errors.name && <span style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '4px' }}>{errors.name}</span>}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', color: '#a0a0b0', marginBottom: '6px' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      background: '#252532',
                      border: `1px solid ${errors.email ? '#ef4444' : 'rgba(255, 255, 255, 0.08)'}`,
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '0.875rem',
                      outline: 'none'
                    }}
                  />
                  {errors.email && <span style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '4px' }}>{errors.email}</span>}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', color: '#a0a0b0', marginBottom: '6px' }}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      background: '#252532',
                      border: `1px solid ${errors.phone ? '#ef4444' : 'rgba(255, 255, 255, 0.08)'}`,
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '0.875rem',
                      outline: 'none'
                    }}
                  />
                  {errors.phone && <span style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '4px' }}>{errors.phone}</span>}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div style={{
              background: '#1a1a25',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
              padding: '24px'
            }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f5c518', marginBottom: '20px' }}>
                Payment Method
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { id: 'card', label: 'Credit/Debit Card', icon: FiCreditCard },
                  { id: 'upi', label: 'UPI', icon: FiSmartphone },
                  { id: 'qr', label: 'QR Code', icon: FiCamera }
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '16px',
                      background: paymentMethod === method.id ? 'rgba(245, 197, 24, 0.15)' : '#252532',
                      border: `1px solid ${paymentMethod === method.id ? '#f5c518' : 'rgba(255, 255, 255, 0.08)'}`,
                      borderRadius: '8px',
                      color: paymentMethod === method.id ? '#f5c518' : '#fff',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <method.icon size={20} />
                    <span style={{ fontWeight: 500 }}>{method.label}</span>
                    {paymentMethod === method.id && <FiCheck size={18} style={{ marginLeft: 'auto' }} />}
                  </button>
                ))}
              </div>
            </div>

            {/* QR Code Payment Details */}
            {paymentMethod === 'qr' && (
              <div style={{
                background: '#1a1a25',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '24px'
              }}>
                <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f5c518', marginBottom: '20px' }}>
                  Scan QR Code to Pay
                </h2>
                
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                  <div style={{
                    width: '200px',
                    height: '200px',
                    background: '#fff',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '10px'
                  }}>
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=bookmyticket@ybl&pn=BookMyTicket&am=${total * 100}&cu=INR&tn=${selectedMovie.title}`}
                      alt="Payment QR Code"
                      style={{
                        width: '180px',
                        height: '180px',
                        borderRadius: '8px'
                      }}
                    />
                  </div>
                  
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ color: '#fff', fontSize: '1rem', fontWeight: 600, marginBottom: '8px' }}>
                      Scan with any payment app
                    </p>
                    <p style={{ color: '#a0a0b0', fontSize: '0.875rem', marginBottom: '4px' }}>
                      PhonePe, Paytm, Google Pay, or any UPI app
                    </p>
                    <p style={{ color: '#f5c518', fontSize: '1.25rem', fontWeight: 700 }}>
                      {formatCurrency(total)}
                    </p>
                  </div>
                  
                  <div style={{
                    display: 'flex',
                    gap: '8px',
                    padding: '12px 16px',
                    background: 'rgba(245, 197, 24, 0.15)',
                    borderRadius: '8px',
                    border: '1px solid rgba(245, 197, 24, 0.3)'
                  }}>
                    <FiCamera size={16} style={{ color: '#f5c518' }} />
                    <span style={{ color: '#f5c518', fontSize: '0.875rem' }}>
                      QR Code expires in 10 minutes
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div style={{
            background: '#1a1a25',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '12px',
            padding: '24px',
            height: 'fit-content'
          }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#f5c518', marginBottom: '20px' }}>
              Order Summary
            </h2>
            
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>
                {selectedMovie.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#a0a0b0' }}>
                {selectedTheater?.name} - {selectedScreen?.type}
              </p>
              <p style={{ fontSize: '0.875rem', color: '#a0a0b0' }}>
                {new Date(selectedDate).toLocaleDateString()} • {selectedShowtime}
              </p>
            </div>

            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '16px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.875rem' }}>
                <span style={{ color: '#a0a0b0' }}>Tickets ({selectedSeats.length})</span>
                <span style={{ color: '#fff' }}>{formatCurrency(ticketPrice)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.875rem' }}>
                <span style={{ color: '#a0a0b0' }}>Convenience Fee</span>
                <span style={{ color: '#fff' }}>{formatCurrency(convenienceFee)}</span>
              </div>
            </div>

            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '16px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '1rem', fontWeight: 600, color: '#fff' }}>Total</span>
                <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f5c518' }}>
                  {formatCurrency(total)}
                </span>
              </div>
            </div>

            <button
              onClick={handleConfirmBooking}
              disabled={isProcessing}
              style={{
                width: '100%',
                padding: '14px 24px',
                background: isProcessing ? '#6b6b7b' : 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
                borderRadius: '8px',
                color: '#0a0a0f',
                fontSize: '0.875rem',
                fontWeight: 700,
                cursor: isProcessing ? 'not-allowed' : 'pointer',
                border: 'none'
              }}
            >
              {isProcessing ? 'Processing...' : 'Pay Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
