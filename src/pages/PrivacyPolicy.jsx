import React from 'react';

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "1. Information We Collect",
      content: "We collect information you provide when creating an account (name, email, phone number), booking tickets (payment details, seat preferences), and using our services (browsing history, device information, IP address)."
    },
    {
      title: "2. How We Use Your Information",
      content: "Your information is used to process ticket bookings, send booking confirmations and e-tickets, provide customer support, improve our services, send promotional offers (with your consent), and ensure platform security."
    },
    {
      title: "3. Data Security",
      content: "We implement industry-standard security measures including SSL encryption, secure payment processing, and regular security audits to protect your personal information. Payment details are processed through certified payment gateways."
    },
    {
      title: "4. Information Sharing",
      content: "We do not sell your personal information. We may share your data with cinema partners (to fulfill bookings), payment processors (to complete transactions), and law enforcement (when required by law)."
    },
    {
      title: "5. Cookies & Tracking",
      content: "We use cookies to enhance your browsing experience, remember your preferences, and analyze site traffic. You can manage cookie preferences through your browser settings."
    },
    {
      title: "6. Your Rights",
      content: "You have the right to access, update, or delete your personal information. You can manage your data through your account settings or by contacting our support team. You may opt out of promotional communications."
    },
    {
      title: "7. Data Retention",
      content: "We retain your personal data for as long as your account is active or as needed to provide services. Booking records are kept for a minimum of 1 year for reference and tax purposes."
    },
    {
      title: "8. Changes to Policy",
      content: "We may update this Privacy Policy from time to time. We will notify you of significant changes via email or through our platform. Continued use of our services after changes constitutes acceptance."
    }
  ];

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', paddingTop: '80px' }}>
      <div className="container" style={{ padding: '40px 0 80px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
            Privacy Policy
          </h1>
          <p style={{ color: '#a0a0b0', fontSize: '0.95rem', marginBottom: '48px' }}>
            Last updated: January 1, 2025
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {sections.map((section, index) => (
              <div key={index}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#f5c518', marginBottom: '12px' }}>
                  {section.title}
                </h2>
                <p style={{ color: '#a0a0b0', fontSize: '0.95rem', lineHeight: 1.8 }}>
                  {section.content}
                </p>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: '48px',
            padding: '24px',
            background: '#1a1a25',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <p style={{ color: '#a0a0b0', fontSize: '0.875rem', lineHeight: 1.7 }}>
              Questions about privacy? Contact us at{' '}
              <span style={{ color: '#f5c518' }}>vishu8650253797@gmail.com</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
