import React from 'react';

const TermsOfUse = () => {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content: "By accessing and using BookMyTicket, you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our services. We reserve the right to modify these terms at any time, and your continued use constitutes acceptance of any changes."
    },
    {
      title: "2. Account Registration",
      content: "To use our booking services, you must create an account with accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials. You must be at least 18 years old or have parental consent to create an account."
    },
    {
      title: "3. Ticket Booking",
      content: "All ticket bookings are subject to availability. Prices displayed include applicable taxes unless stated otherwise. A convenience fee may be charged per transaction. Once a booking is confirmed and payment is processed, you will receive an e-ticket via email."
    },
    {
      title: "4. Cancellation & Refunds",
      content: "Cancellations made at least 2 hours before showtime are eligible for a full refund (excluding service fees). Refunds are processed within 5-7 business days. No refunds are available for cancellations made less than 2 hours before the showtime or for no-shows."
    },
    {
      title: "5. User Conduct",
      content: "You agree not to misuse our platform, including but not limited to: attempting unauthorized access, using automated systems to book tickets, reselling tickets at inflated prices, or engaging in any activity that disrupts our services."
    },
    {
      title: "6. Intellectual Property",
      content: "All content on BookMyTicket, including logos, designs, text, and graphics, is the property of BookMyTicket and is protected by intellectual property laws. You may not reproduce, distribute, or modify any content without our written consent."
    },
    {
      title: "7. Privacy",
      content: "Your use of our services is also governed by our Privacy Policy. By using BookMyTicket, you consent to the collection and use of your information as described in our Privacy Policy."
    },
    {
      title: "8. Limitation of Liability",
      content: "BookMyTicket is not liable for any indirect, incidental, or consequential damages arising from your use of our services. Our total liability shall not exceed the amount paid by you for the specific transaction in question."
    },
    {
      title: "9. Third-Party Services",
      content: "Our platform may contain links to third-party websites or services. We are not responsible for the content, privacy policies, or practices of any third-party services."
    },
    {
      title: "10. Changes to Terms",
      content: "We reserve the right to update these Terms of Use at any time. Changes will be posted on this page with an updated effective date. Continued use of our services after changes constitutes acceptance of the new terms."
    }
  ];

  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', paddingTop: '80px' }}>
      <div className="container" style={{ padding: '40px 0 80px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
            Terms of Use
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
              If you have any questions about these Terms of Use, please contact us at{' '}
              <span style={{ color: '#f5c518' }}>vishu8650253797@gmail.com</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;
