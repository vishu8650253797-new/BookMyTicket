import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import Home from './pages/Home';
import MovieDetail from './pages/MovieDetail';
import SelectShowtime from './pages/SelectShowtime';
import SelectSeats from './pages/SelectSeats';
import Checkout from './pages/Checkout';
import BookingConfirmation from './pages/BookingConfirmation';
import UserProfile from './pages/UserProfile';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import FAQ from './pages/FAQ';
import TermsOfUse from './pages/TermsOfUse';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ContactUs from './pages/ContactUs';
import Cinemas from './pages/Cinemas';
import Offers from './pages/Offers';

// ScrollToTop component to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
};

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Simulate loading for 2 seconds
    const timer = setTimeout(() => {
      setFadeOut(true);
      // Wait for fade out animation to complete before showing content
      setTimeout(() => {
        setIsLoading(false);
        setTimeout(() => setShowContent(true), 50);
      }, 500);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div style={{
        opacity: fadeOut ? 0 : 1,
        transition: 'opacity 0.5s ease-out',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999
      }}>
        <LoadingScreen />
      </div>
    );
  }

  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div 
          className="min-h-screen bg-primary"
          style={{
            opacity: showContent ? 1 : 0,
            transform: showContent ? 'scale(1)' : 'scale(0.98)',
            transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
            filter: showContent ? 'blur(0)' : 'blur(2px)'
          }}
        >
          <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/movie/:id/showtimes" element={<SelectShowtime />} />
          <Route path="/movie/:id/seats" element={<SelectSeats />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation" element={<BookingConfirmation />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/terms" element={<TermsOfUse />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/cinemas" element={<Cinemas />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-6xl font-bold text-gold mb-4">404</h1>
                <p className="text-2xl text-muted mb-8">Lights are off! Page not found.</p>
                <a href="/" className="px-6 py-3 bg-gradient-gold text-bg-primary font-semibold rounded-lg hover:shadow-lg transition-all duration-300">
                  Go Home
                </a>
              </div>
            </div>
          } />
        </Routes>
        
        <Footer />
        
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1c1c28',
              color: '#f0f0f0',
              border: '1px solid rgba(255,255,255,0.08)',
            },
            success: {
              iconTheme: {
                primary: '#f5c518',
                secondary: '#0a0a0f',
              },
            },
            error: {
              iconTheme: {
                primary: '#e63946',
                secondary: '#0a0a0f',
              },
            },
          }}
        />
      </div>
    </Router>
    </AuthProvider>
  );
}

export default App;
