import React, { useState, useEffect } from 'react';
import { FiUser, FiMail, FiPhone, FiCalendar, FiEdit2, FiCamera, FiLogOut, FiChevronRight, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const UserProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const { user, logout, updateUser, changePassword } = useAuth();
  const [editData, setEditData] = useState(user || {});

  // Change-password state
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });
  const [showPw, setShowPw] = useState({ current: false, next: false, confirm: false });
  const [pwSubmitting, setPwSubmitting] = useState(false);

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!pwForm.current || !pwForm.next || !pwForm.confirm) {
      toast.error('Please fill all password fields');
      return;
    }
    if (pwForm.next.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    if (pwForm.next !== pwForm.confirm) {
      toast.error('New passwords do not match');
      return;
    }
    setPwSubmitting(true);
    const result = changePassword(pwForm.current, pwForm.next);
    setPwSubmitting(false);
    if (result.success) {
      toast.success('Password updated successfully');
      setPwForm({ current: '', next: '', confirm: '' });
    } else {
      toast.error(result.error || 'Could not update password');
    }
  };

  useEffect(() => {
    if (user) {
      setEditData(user);
    }
  }, [user]);

  const handleSave = () => {
    updateUser(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(user);
    setIsEditing(false);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditData({ ...editData, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    logout();
  };

  const recentBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    .filter(booking => booking.contactInfo?.email === user?.email)
    .slice(0, 3);

  if (!user) {
    // Redirect to login if no user data found
    window.location.href = '/login';
    return null;
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', paddingTop: '100px', paddingBottom: '40px' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '8px' }}>My Profile</h1>
          <p style={{ color: '#6b6b7b' }}>Manage your account and preferences</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px' }}>
          {/* Left Column - Profile Card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Profile Info Card */}
            <div style={{
              background: '#1a1a25',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '16px',
              padding: '24px',
              textAlign: 'center'
            }}>
              {/* Avatar */}
              <div style={{ position: 'relative', display: 'inline-block', marginBottom: '20px' }}>
                <div style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: user.avatar 
                    ? `url(${user.avatar}) center/cover` 
                    : 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto',
                  border: '4px solid rgba(245, 197, 24, 0.2)'
                }}>
                  {!user.avatar && (
                    <FiUser size={48} style={{ color: '#0a0a0f' }} />
                  )}
                </div>
                {isEditing && (
                  <label style={{
                    position: 'absolute',
                    bottom: '0',
                    right: '0',
                    width: '36px',
                    height: '36px',
                    background: '#f5c518',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}>
                    <FiCamera size={16} style={{ color: '#0a0a0f' }} />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      style={{ display: 'none' }}
                    />
                  </label>
                )}
              </div>

              <h2 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '8px' }}>
                {user.name}
              </h2>
              <p style={{ color: '#6b6b7b', marginBottom: '20px' }}>
                Member since {new Date(user.joinDate).toLocaleDateString('en-US', { 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </p>

              {/* Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{
                  background: 'rgba(245, 197, 24, 0.1)',
                  borderRadius: '12px',
                  padding: '16px'
                }}>
                  <div style={{ color: '#f5c518', fontSize: '1.5rem', fontWeight: 700, marginBottom: '4px' }}>
                    {user.totalBookings}
                  </div>
                  <div style={{ color: '#6b6b7b', fontSize: '0.875rem' }}>
                    Total Bookings
                  </div>
                </div>
                <div style={{
                  background: 'rgba(34, 197, 94, 0.1)',
                  borderRadius: '12px',
                  padding: '16px'
                }}>
                  <div style={{ color: '#22c55e', fontSize: '1.5rem', fontWeight: 700, marginBottom: '4px' }}>
                    {user.loyaltyPoints}
                  </div>
                  <div style={{ color: '#6b6b7b', fontSize: '0.875rem' }}>
                    Loyalty Points
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{
              background: '#1a1a25',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <h3 style={{ color: '#fff', fontSize: '1.125rem', marginBottom: '16px' }}>Quick Actions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button onClick={() => alert('Booking History feature coming soon!')} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  background: 'transparent',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '8px',
                  color: '#fff',
                  cursor: 'pointer',
                  textDecoration: 'none'
                }}>
                  <span>View Booking History</span>
                  <FiChevronRight />
                </button>
                <button onClick={() => alert('Favorites feature coming soon!')} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  background: 'transparent',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '8px',
                  color: '#fff',
                  cursor: 'pointer',
                  textDecoration: 'none'
                }}>
                  <span>My Favorites</span>
                  <FiChevronRight />
                </button>
                <button onClick={handleLogout} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  borderRadius: '8px',
                  color: '#ef4444',
                  cursor: 'pointer'
                }}>
                  <span>Logout</span>
                  <FiLogOut />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Details & Edit */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Personal Information */}
            <div style={{
              background: '#1a1a25',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 style={{ color: '#fff', fontSize: '1.125rem' }}>Personal Information</h3>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 16px',
                      background: '#f5c518',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#0a0a0f',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    <FiEdit2 size={14} />
                    Edit Profile
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={handleCancel}
                      style={{
                        padding: '8px 16px',
                        background: 'transparent',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '8px',
                        color: '#fff',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      style={{
                        padding: '8px 16px',
                        background: '#f5c518',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#0a0a0f',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      Save Changes
                    </button>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', color: '#6b6b7b', marginBottom: '8px' }}>
                    Full Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        background: '#252532',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '8px',
                        color: '#fff',
                        fontSize: '0.875rem',
                        outline: 'none'
                      }}
                    />
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <FiUser style={{ color: '#f5c518' }} />
                      <span style={{ color: '#fff' }}>{user.name}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', color: '#6b6b7b', marginBottom: '8px' }}>
                    Email Address
                  </label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={editData.email}
                      onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        background: '#252532',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '8px',
                        color: '#fff',
                        fontSize: '0.875rem',
                        outline: 'none'
                      }}
                    />
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <FiMail style={{ color: '#f5c518' }} />
                      <span style={{ color: '#fff' }}>{user.email}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', color: '#6b6b7b', marginBottom: '8px' }}>
                    Phone Number
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editData.phone}
                      onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '12px 16px',
                        background: '#252532',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '8px',
                        color: '#fff',
                        fontSize: '0.875rem',
                        outline: 'none'
                      }}
                    />
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <FiPhone style={{ color: '#f5c518' }} />
                      <span style={{ color: '#fff' }}>{user.phone || 'Not added'}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Change Password */}
            <div style={{
              background: '#1a1a25',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <h3 style={{
                color: '#fff',
                fontSize: '1.125rem',
                marginBottom: '4px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <FiLock /> Change Password
              </h3>
              <p style={{ color: '#6b6b7b', fontSize: '0.85rem', marginBottom: '16px' }}>
                Update the password used to sign in to your account.
              </p>
              <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {[
                  { key: 'current', label: 'Current Password', placeholder: 'Enter current password' },
                  { key: 'next', label: 'New Password', placeholder: 'At least 6 characters' },
                  { key: 'confirm', label: 'Confirm New Password', placeholder: 'Re-enter new password' },
                ].map(({ key, label, placeholder }) => (
                  <div key={key}>
                    <label style={{ display: 'block', color: '#a0a0b0', fontSize: '0.8rem', marginBottom: '6px' }}>{label}</label>
                    <div style={{ position: 'relative' }}>
                      <input
                        type={showPw[key] ? 'text' : 'password'}
                        value={pwForm[key]}
                        onChange={(e) => setPwForm({ ...pwForm, [key]: e.target.value })}
                        placeholder={placeholder}
                        style={{
                          width: '100%',
                          padding: '10px 40px 10px 12px',
                          background: '#252532',
                          border: '1px solid rgba(255,255,255,0.08)',
                          borderRadius: '8px',
                          color: '#fff',
                          fontSize: '0.875rem',
                          outline: 'none'
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPw({ ...showPw, [key]: !showPw[key] })}
                        style={{
                          position: 'absolute', right: '10px', top: '50%',
                          transform: 'translateY(-50%)',
                          background: 'transparent', border: 'none',
                          color: '#6b6b7b', cursor: 'pointer', padding: '4px',
                          display: 'flex', alignItems: 'center'
                        }}
                      >
                        {showPw[key] ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="submit"
                  disabled={pwSubmitting}
                  style={{
                    alignSelf: 'flex-start',
                    padding: '10px 18px',
                    background: 'linear-gradient(135deg, #f5c518 0%, #e6b800 100%)',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#0a0a0f',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    cursor: pwSubmitting ? 'not-allowed' : 'pointer',
                    opacity: pwSubmitting ? 0.7 : 1,
                  }}
                >
                  {pwSubmitting ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            </div>

            {/* Recent Bookings */}
            <div style={{
              background: '#1a1a25',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '16px',
              padding: '24px'
            }}>
              <h3 style={{ color: '#fff', fontSize: '1.125rem', marginBottom: '16px' }}>Recent Bookings</h3>
              {recentBookings.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {recentBookings.map((booking, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '12px',
                      background: '#252532',
                      borderRadius: '8px'
                    }}>
                      <div>
                        <div style={{ color: '#fff', fontSize: '0.875rem', fontWeight: 600 }}>
                          {booking.movieTitle}
                        </div>
                        <div style={{ color: '#6b6b7b', fontSize: '0.75rem' }}>
                          {new Date(booking.showDate).toLocaleDateString()} • {booking.showTime}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ color: '#f5c518', fontSize: '0.875rem', fontWeight: 600 }}>
                          ₹{booking.totalAmount}
                        </div>
                        <div style={{ 
                          color: '#22c55e', 
                          fontSize: '0.75rem',
                          padding: '2px 8px',
                          background: 'rgba(34, 197, 94, 0.1)',
                          borderRadius: '4px',
                          display: 'inline-block'
                        }}>
                          Confirmed
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: '#6b6b7b', textAlign: 'center', padding: '32px 0' }}>
                  No recent bookings
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
