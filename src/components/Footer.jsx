import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const footerStyles = `
  .footer-link {
    color: #6b6b7b;
    font-size: 0.875rem;
    text-decoration: none;
    transition: color 0.2s ease, padding-left 0.2s ease;
    display: inline-block;
  }
  .footer-link:hover {
    color: #f5c518;
    padding-left: 6px;
  }

  .footer-social {
    width: 36px;
    height: 36px;
    background: #1a1a25;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #6b6b7b;
    text-decoration: none;
    transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
    border: 1px solid rgba(255,255,255,0.06);
  }
  .footer-social:hover {
    background: rgba(245, 197, 24, 0.15);
    color: #f5c518;
    border-color: rgba(245, 197, 24, 0.4);
    transform: translateY(-2px);
  }

  .footer-contact-item {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #6b6b7b;
    font-size: 0.875rem;
    transition: color 0.2s ease;
    cursor: default;
  }
  .footer-contact-item:hover {
    color: #f5c518;
  }
  .footer-contact-item:hover svg {
    color: #f5c518;
  }

  .footer-heading {
    font-weight: 600;
    color: #fff;
    margin-bottom: 16px;
    font-size: 1rem;
    position: relative;
    padding-bottom: 10px;
  }
  .footer-heading::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 24px;
    height: 2px;
    background: #f5c518;
    border-radius: 2px;
    transition: width 0.3s ease;
  }
  .footer-heading:hover::after {
    width: 48px;
  }

  .footer-bottom-text:hover {
    color: #f5c518;
    transition: color 0.2s ease;
  }
`;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <style>{footerStyles}</style>
      <footer style={{
        background: '#12121a',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        marginTop: '80px'
      }}>
        <div className="container" style={{ padding: '48px 0 24px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '40px',
            marginBottom: '40px'
          }}>
            {/* Brand */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  background: 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ color: '#0a0a0f', fontWeight: 700, fontSize: '14px' }}>B</span>
                </div>
                <span style={{ fontSize: '1.125rem', fontWeight: 700, color: '#f5c518' }}>BookMyTicket</span>
              </div>
              <p style={{ color: '#6b6b7b', fontSize: '0.875rem', marginBottom: '16px', lineHeight: 1.6 }}>
                Your premium destination for movie ticket booking. Experience cinema like never before.
              </p>
              <div style={{ display: 'flex', gap: '12px' }}>
                {[FiFacebook, FiTwitter, FiInstagram, FiYoutube].map((Icon, index) => (
                  <a key={index} href="#" className="footer-social">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="footer-heading">Quick Links</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li><Link to="/" className="footer-link">Now Showing</Link></li>
                <li><Link to="/" className="footer-link">Coming Soon</Link></li>
                <li><Link to="/cinemas" className="footer-link">Cinemas</Link></li>
                <li><Link to="/offers" className="footer-link">Offers</Link></li>
              </ul>
            </div>

            {/* Help */}
            <div>
              <h4 className="footer-heading">Help</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <li><Link to="/faq" className="footer-link">FAQ</Link></li>
                <li><Link to="/terms" className="footer-link">Terms of Use</Link></li>
                <li><Link to="/privacy" className="footer-link">Privacy Policy</Link></li>
                <li><Link to="/contact" className="footer-link">Contact Us</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="footer-heading">Contact Us</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li className="footer-contact-item">
                  <FiMail size={16} />
                  vishu8650253797@gmail.com
                </li>
                <li className="footer-contact-item">
                  <FiPhone size={16} />
                  +91 8650253797
                </li>
                <li className="footer-contact-item">
                  <FiMapPin size={16} />
                  Saharanpur, India
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '24px',
            textAlign: 'center'
          }}>
            <p style={{ color: '#6b6b7b', fontSize: '0.875rem' }}>
              © {currentYear} BookMyTicket. All rights reserved. Designed by{' '}
              <a
                href="https://linkedin.com/in/vishu-gupta-743b34323"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                style={{ fontWeight: 600 }}
              >
                Vishu Gupta
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
