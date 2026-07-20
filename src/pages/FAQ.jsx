import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const faqs = [
  {
    question: "How do I book movie tickets?",
    answer: "Select a movie from the homepage, choose a showtime, pick your preferred seats from the interactive seat map, and complete the payment. Your e-ticket with a QR code will be sent to your email instantly."
  },
  {
    question: "What payment methods are accepted?",
    answer: "We accept all major credit cards, debit cards, UPI (Google Pay, PhonePe, Paytm), net banking, and popular digital wallets."
  },
  {
    question: "Can I cancel or reschedule my tickets?",
    answer: "Yes, you can cancel tickets up to 2 hours before the showtime. Refunds are processed within 5-7 business days to your original payment method. Rescheduling is subject to seat availability."
  },
  {
    question: "How do I receive my tickets?",
    answer: "After successful booking, you'll receive a confirmation email with a QR code ticket. You can also access your tickets from the 'My Bookings' section in your profile."
  },
  {
    question: "Is there a booking fee?",
    answer: "A small convenience fee may apply depending on the cinema and showtime. This is clearly displayed during checkout before you confirm payment."
  },
  {
    question: "Can I choose my seats?",
    answer: "Absolutely! Our interactive seat map lets you pick your preferred seats. Seats are color-coded by category — Premium, Gold, and Standard — so you can choose what suits you best."
  },
  {
    question: "What is the refund policy?",
    answer: "Full refunds are available for cancellations made at least 2 hours before the showtime. No refunds for cancellations within 2 hours of the show. Service fees are non-refundable."
  },
  {
    question: "How do I contact customer support?",
    answer: "Reach us via email at vishu8650253797@gmail.com or call +91 8650253797. Our support team is available 24/7."
  },
  {
    question: "Do I need an account to book tickets?",
    answer: "Yes, a free account is required to book tickets. This helps us manage your bookings, send e-tickets, and process refunds securely."
  },
  {
    question: "Can I book tickets for someone else?",
    answer: "Yes! You can book tickets for friends and family. Just share the QR code or booking confirmation with them."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', paddingTop: '80px' }}>
      <div className="container" style={{ padding: '40px 0 80px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
            Frequently Asked Questions
          </h1>
          <p style={{ color: '#a0a0b0', fontSize: '1.125rem', marginBottom: '48px' }}>
            Find answers to common questions about BookMyTicket
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {faqs.map((faq, index) => (
              <div
                key={index}
                style={{
                  background: '#1a1a25',
                  border: `1px solid ${openIndex === index ? 'rgba(245, 197, 24, 0.3)' : 'rgba(255, 255, 255, 0.08)'}`,
                  borderRadius: '12px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease'
                }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  style={{
                    width: '100%',
                    padding: '20px 24px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <span style={{
                    color: openIndex === index ? '#f5c518' : '#fff',
                    fontSize: '1rem',
                    fontWeight: 600,
                    paddingRight: '16px'
                  }}>
                    {faq.question}
                  </span>
                  {openIndex === index
                    ? <FiChevronUp style={{ color: '#f5c518', flexShrink: 0 }} size={20} />
                    : <FiChevronDown style={{ color: '#6b6b7b', flexShrink: 0 }} size={20} />
                  }
                </button>
                {openIndex === index && (
                  <div style={{
                    padding: '0 24px 20px',
                    color: '#a0a0b0',
                    fontSize: '0.95rem',
                    lineHeight: 1.7
                  }}>
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
