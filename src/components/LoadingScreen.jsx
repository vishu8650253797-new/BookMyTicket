import React, { useState, useEffect } from 'react';

const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Initializing');

  useEffect(() => {
    const texts = ['Initializing', 'Loading assets', 'Preparing cinema', 'Almost ready'];
    let textIndex = 0;
    
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    const textInterval = setInterval(() => {
      textIndex = (textIndex + 1) % texts.length;
      setLoadingText(texts[textIndex]);
    }, 500);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, []);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a0f 50%, #000 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      overflow: 'hidden'
    }}>
      {/* Animated Background Particles */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden'
      }}>
        {[...Array(20)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: '2px',
            height: '2px',
            background: '#f5c518',
            borderRadius: '50%',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.5 + 0.2,
            animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`
          }} />
        ))}
      </div>

      {/* Outer Rotating Ring */}
      <div style={{
        position: 'absolute',
        width: '300px',
        height: '300px',
        border: '1px solid rgba(245, 197, 24, 0.1)',
        borderRadius: '50%',
        animation: 'rotateSlow 20s linear infinite'
      }}>
        <div style={{
          position: 'absolute',
          width: '8px',
          height: '8px',
          background: '#f5c518',
          borderRadius: '50%',
          top: '-4px',
          left: '50%',
          transform: 'translateX(-50%)',
          boxShadow: '0 0 10px #f5c518, 0 0 20px #f5c518'
        }} />
      </div>

      {/* Middle Rotating Ring */}
      <div style={{
        position: 'absolute',
        width: '250px',
        height: '250px',
        border: '1px solid rgba(245, 197, 24, 0.15)',
        borderRadius: '50%',
        animation: 'rotateReverse 15s linear infinite'
      }}>
        <div style={{
          position: 'absolute',
          width: '6px',
          height: '6px',
          background: '#f5c518',
          borderRadius: '50%',
          bottom: '-3px',
          left: '50%',
          transform: 'translateX(-50%)',
          boxShadow: '0 0 8px #f5c518'
        }} />
      </div>

      {/* Inner Rotating Ring */}
      <div style={{
        position: 'absolute',
        width: '200px',
        height: '200px',
        border: '1px dashed rgba(245, 197, 24, 0.2)',
        borderRadius: '50%',
        animation: 'rotateSlow 10s linear infinite'
      }} />

      {/* Central Logo Container */}
      <div style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        animation: 'glowPulse 2s ease-in-out infinite'
      }}>
        {/* Logo Glow Effect */}
        <div style={{
          position: 'absolute',
          width: '120px',
          height: '120px',
          background: 'radial-gradient(circle, rgba(245, 197, 24, 0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'pulse 2s ease-in-out infinite'
        }} />

        {/* Logo */}
        <div style={{
          width: '100px',
          height: '100px',
          background: 'linear-gradient(135deg, #f5c518 0%, #ffd700 50%, #e6b800 100%)',
          borderRadius: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 30px rgba(245, 197, 24, 0.5), 0 0 60px rgba(245, 197, 24, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.2)',
          animation: 'logoFloat 3s ease-in-out infinite',
          position: 'relative',
          zIndex: 2
        }}>
          <span style={{ 
            color: '#0a0a0f', 
            fontWeight: 800, 
            fontSize: '48px',
            textShadow: '0 0 10px rgba(245, 197, 24, 0.8)'
          }}>B</span>
        </div>
      </div>

      {/* Brand Name */}
      <div style={{
        marginTop: '40px',
        textAlign: 'center',
        animation: 'fadeInUp 0.5s ease-out'
      }}>
        <h1 style={{
          color: '#fff',
          fontSize: '2rem',
          fontWeight: 700,
          margin: 0,
          letterSpacing: '2px',
          textShadow: '0 0 20px rgba(245, 197, 24, 0.5)'
        }}>
          BookMyTicket
        </h1>
        <p style={{
          color: '#f5c518',
          fontSize: '0.9rem',
          marginTop: '8px',
          letterSpacing: '4px',
          textTransform: 'uppercase',
          opacity: 0.8
        }}>
          Premium Cinema Experience
        </p>
      </div>

      {/* Loading Status */}
      <div style={{
        marginTop: '30px',
        textAlign: 'center'
      }}>
        <p style={{
          color: '#6b6b7b',
          fontSize: '0.85rem',
          marginBottom: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <span style={{
            display: 'inline-block',
            width: '6px',
            height: '6px',
            background: '#f5c518',
            borderRadius: '50%',
            animation: 'blink 1s ease-in-out infinite'
          }} />
          {loadingText}...
        </p>
      </div>

      {/* Progress Bar Container */}
      <div style={{
        width: '280px',
        height: '3px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '3px',
        marginTop: '20px',
        overflow: 'hidden',
        position: 'relative'
      }}>
        {/* Progress Fill */}
        <div style={{
          width: `${progress}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #f5c518 0%, #ffd700 50%, #f5c518 100%)',
          borderRadius: '3px',
          transition: 'width 0.1s linear',
          boxShadow: '0 0 10px rgba(245, 197, 24, 0.5)'
        }} />
        
        {/* Shimmer Effect */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
          animation: 'shimmer 2s infinite'
        }} />
      </div>

      {/* Percentage */}
      <p style={{
        color: '#f5c518',
        fontSize: '0.75rem',
        fontWeight: 600,
        marginTop: '12px',
        fontFamily: 'monospace'
      }}>
        {progress}%
      </p>

      {/* Bottom Cinema Seats Pattern */}
      <div style={{
        position: 'absolute',
        bottom: '40px',
        display: 'flex',
        gap: '8px',
        opacity: 0.3
      }}>
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{
            width: '16px',
            height: '16px',
            border: '2px solid #f5c518',
            borderRadius: '4px 4px 0 0',
            animation: 'seatPulse 1.5s ease-in-out infinite',
            animationDelay: `${i * 0.2}s`
          }} />
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 0.8; }
        }
        
        @keyframes logoFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
        
        @keyframes glowPulse {
          0%, 100% { filter: brightness(1); }
          50% { filter: brightness(1.2); }
        }
        
        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes rotateReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        
        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 0.6; }
        }
        
        @keyframes seatPulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        
        @keyframes fadeInUp {
          from { 
            opacity: 0; 
            transform: translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
