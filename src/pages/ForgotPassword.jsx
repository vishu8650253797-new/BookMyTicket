import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowLeft, FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { emailExists, resetPassword } = useAuth();

  // step: 1 = enter email, 2 = set new password, 3 = done
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleVerifyEmail = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setErrors({ email: 'Email is required' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrors({ email: 'Please enter a valid email' });
      return;
    }
    if (!emailExists(trimmed)) {
      setErrors({ email: 'No account found with this email' });
      toast.error('No account found with this email');
      return;
    }
    setErrors({});
    setStep(2);
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!newPassword) newErrors.password = 'Password is required';
    else if (newPassword.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (newPassword !== confirmPassword) newErrors.confirm = 'Passwords do not match';
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    const result = resetPassword(email.trim(), newPassword);
    setSubmitting(false);

    if (result.success) {
      toast.success('Password reset successfully');
      setStep(3);
    } else {
      toast.error(result.error || 'Could not reset password');
    }
  };

  const inputBase = (hasError) => ({
    width: '100%',
    padding: '12px 14px 12px 44px',
    background: '#252532',
    border: `1px solid ${hasError ? 'rgba(239, 68, 68, 0.5)' : 'rgba(255, 255, 255, 0.08)'}`,
    borderRadius: '10px',
    color: '#fff',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'all 0.3s ease',
  });

  const passwordInputStyle = (hasError) => ({
    ...inputBase(hasError),
    padding: '12px 44px 12px 44px',
  });

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a25 50%, #0a0a0f 100%)',
      padding: '20px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '420px',
        background: 'rgba(26, 26, 37, 0.8)',
        backdropFilter: 'blur(12px)',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '40px',
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.4)'
      }}>
        {/* Back */}
        <Link
          to="/login"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            color: '#a0a0b0',
            fontSize: '0.85rem',
            textDecoration: 'none',
            marginBottom: '20px',
          }}
        >
          <FiArrowLeft size={14} /> Back to Sign In
        </Link>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            background: 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px'
          }}>
            <FiLock style={{ color: '#0a0a0f' }} size={28} />
          </div>
          <h1 style={{ color: '#fff', fontSize: '1.6rem', fontWeight: 700, marginBottom: '8px' }}>
            {step === 1 && 'Forgot Password?'}
            {step === 2 && 'Set New Password'}
            {step === 3 && 'Password Reset!'}
          </h1>
          <p style={{ color: '#6b6b7b', fontSize: '0.9rem' }}>
            {step === 1 && 'Enter your email to reset your password'}
            {step === 2 && 'Choose a new password for your account'}
            {step === 3 && 'You can now sign in with your new password'}
          </p>
        </div>

        {/* Step 1: Email */}
        {step === 1 && (
          <form onSubmit={handleVerifyEmail} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', color: '#a0a0b0', fontSize: '0.85rem', fontWeight: 500, marginBottom: '8px' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <FiMail style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6b6b7b' }} size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors({}); }}
                  placeholder="Enter your email"
                  style={inputBase(errors.email)}
                />
              </div>
              {errors.email && (
                <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{errors.email}</span>
              )}
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '14px',
                background: 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
                border: 'none',
                borderRadius: '10px',
                color: '#0a0a0f',
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              Continue
            </button>
          </form>
        )}

        {/* Step 2: New Password */}
        {step === 2 && (
          <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{
              padding: '10px 14px',
              background: 'rgba(245, 197, 24, 0.08)',
              border: '1px solid rgba(245, 197, 24, 0.2)',
              borderRadius: '10px',
              color: '#f5c518',
              fontSize: '0.8rem',
            }}>
              Resetting password for <strong>{email}</strong>
            </div>

            <div>
              <label style={{ display: 'block', color: '#a0a0b0', fontSize: '0.85rem', fontWeight: 500, marginBottom: '8px' }}>
                New Password
              </label>
              <div style={{ position: 'relative' }}>
                <FiLock style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6b6b7b' }} size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => { setNewPassword(e.target.value); if (errors.password) setErrors({ ...errors, password: '' }); }}
                  placeholder="At least 6 characters"
                  style={passwordInputStyle(errors.password)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute', right: '14px', top: '50%',
                    transform: 'translateY(-50%)', background: 'transparent',
                    border: 'none', color: '#6b6b7b', cursor: 'pointer', padding: '4px'
                  }}
                >
                  {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
              {errors.password && (
                <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{errors.password}</span>
              )}
            </div>

            <div>
              <label style={{ display: 'block', color: '#a0a0b0', fontSize: '0.85rem', fontWeight: 500, marginBottom: '8px' }}>
                Confirm Password
              </label>
              <div style={{ position: 'relative' }}>
                <FiLock style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6b6b7b' }} size={18} />
                <input
                  type={showConfirm ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => { setConfirmPassword(e.target.value); if (errors.confirm) setErrors({ ...errors, confirm: '' }); }}
                  placeholder="Re-enter new password"
                  style={passwordInputStyle(errors.confirm)}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  style={{
                    position: 'absolute', right: '14px', top: '50%',
                    transform: 'translateY(-50%)', background: 'transparent',
                    border: 'none', color: '#6b6b7b', cursor: 'pointer', padding: '4px'
                  }}
                >
                  {showConfirm ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
              {errors.confirm && (
                <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>{errors.confirm}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              style={{
                width: '100%',
                padding: '14px',
                background: 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
                border: 'none',
                borderRadius: '10px',
                color: '#0a0a0f',
                fontSize: '1rem',
                fontWeight: 600,
                cursor: submitting ? 'not-allowed' : 'pointer',
                opacity: submitting ? 0.7 : 1,
                transition: 'all 0.3s ease'
              }}
            >
              {submitting ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
        )}

        {/* Step 3: Done */}
        {step === 3 && (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '72px',
              height: '72px',
              background: 'rgba(34, 197, 94, 0.15)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
            }}>
              <FiCheckCircle size={40} style={{ color: '#22c55e' }} />
            </div>
            <p style={{ color: '#a0a0b0', fontSize: '0.9rem', marginBottom: '24px' }}>
              Your password has been updated. Sign in to continue.
            </p>
            <button
              type="button"
              onClick={() => navigate('/login')}
              style={{
                width: '100%',
                padding: '14px',
                background: 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
                border: 'none',
                borderRadius: '10px',
                color: '#0a0a0f',
                fontSize: '1rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Go to Sign In
            </button>
          </div>
        )}

        {/* Footer link */}
        {step !== 3 && (
          <p style={{ textAlign: 'center', color: '#6b6b7b', fontSize: '0.9rem', marginTop: '24px' }}>
            Remembered your password?{' '}
            <Link to="/login" style={{ color: '#f5c518', fontWeight: 600, textDecoration: 'none' }}>
              Sign In
            </Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
