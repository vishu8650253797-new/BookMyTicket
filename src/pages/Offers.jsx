import React, { useState } from 'react';
import { FiCopy, FiCheck, FiPercent, FiCreditCard, FiGift } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Offers = () => {
  const [copiedCode, setCopiedCode] = useState(null);

  const offers = [
    {
      id: 1,
      title: "Welcome Offer",
      description: "Get 20% off on your first booking",
      code: "WELCOME20",
      icon: FiGift,
      terms: "Valid for new users only. Max discount ₹200.",
      validUntil: "Dec 31, 2025"
    },
    {
      id: 2,
      title: "Weekend Special",
      description: "Flat ₹100 off on weekend bookings",
      code: "WEEKEND100",
      icon: FiPercent,
      terms: "Minimum booking value ₹500. Valid on Sat-Sun only.",
      validUntil: "Dec 31, 2025"
    },
    {
      id: 3,
      title: "Credit Card Offer",
      description: "15% off with all major credit cards",
      code: "CC15OFF",
      icon: FiCreditCard,
      terms: "Applicable on Credit Card payments. Max discount ₹300.",
      validUntil: "Dec 31, 2025"
    },
    {
      id: 4,
      title: "Group Booking",
      description: "Book 5+ tickets and get 25% off",
      code: "GROUP25",
      icon: FiGift,
      terms: "Minimum 5 tickets required. Valid for all movies.",
      validUntil: "Dec 31, 2025"
    },
    {
      id: 5,
      title: "Matinee Discount",
      description: "30% off on shows before 2 PM",
      code: "MATINEE30",
      icon: FiPercent,
      terms: "Valid for shows starting before 2 PM only.",
      validUntil: "Dec 31, 2025"
    },
    {
      id: 6,
      title: "Loyalty Reward",
      description: "15% off on your 10th booking",
      code: "LOYAL15",
      icon: FiGift,
      terms: "Automatically applied on your 10th booking.",
      validUntil: "Dec 31, 2025"
    }
  ];

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    toast.success(`Code ${code} copied!`);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', paddingTop: '80px' }}>
      <div className="container" style={{ padding: '40px 0 80px' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fff', marginBottom: '8px', textAlign: 'center' }}>
          Special Offers
        </h1>
        <p style={{ color: '#a0a0b0', fontSize: '1.125rem', marginBottom: '48px', textAlign: 'center' }}>
          Grab these amazing deals and save on your movie tickets
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '24px'
        }}>
          {offers.map((offer) => {
            const Icon = offer.icon;
            return (
              <div
                key={offer.id}
                style={{
                  background: 'linear-gradient(135deg, #1a1a25 0%, #252532 100%)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '24px',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '-20px',
                  right: '-20px',
                  width: '100px',
                  height: '100px',
                  background: 'rgba(245, 197, 24, 0.08)',
                  borderRadius: '50%'
                }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    background: 'rgba(245, 197, 24, 0.1)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Icon size={24} color="#f5c518" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#fff' }}>
                      {offer.title}
                    </h3>
                    <p style={{ color: '#a0a0b0', fontSize: '0.875rem' }}>
                      Valid until {offer.validUntil}
                    </p>
                  </div>
                </div>

                <p style={{ color: '#fff', fontSize: '1rem', marginBottom: '16px' }}>
                  {offer.description}
                </p>

                <div style={{
                  background: '#0a0a0f',
                  border: '1px dashed rgba(245, 197, 24, 0.5)',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px'
                }}>
                  <span style={{ color: '#f5c518', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '1px' }}>
                    {offer.code}
                  </span>
                  <button
                    onClick={() => copyCode(offer.code)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '6px 12px',
                      background: copiedCode === offer.code ? 'rgba(74, 222, 128, 0.2)' : 'rgba(245, 197, 24, 0.1)',
                      border: 'none',
                      borderRadius: '6px',
                      color: copiedCode === offer.code ? '#4ade80' : '#f5c518',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {copiedCode === offer.code ? (
                      <>
                        <FiCheck size={14} />
                        Copied
                      </>
                    ) : (
                      <>
                        <FiCopy size={14} />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <p style={{ color: '#6b6b7b', fontSize: '0.8rem', lineHeight: 1.5 }}>
                  * {offer.terms}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Offers;
