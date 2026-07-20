import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const USERS_KEY = 'bmt_users';
const SESSION_KEY = 'bmt_session_email';

// Tiny non-cryptographic hash so we don't store plain-text passwords in localStorage.
// (Not real security — this is a demo app — but better than plaintext.)
const hashPassword = (str) => {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return `bmt_${h}_${str.length}`;
};

const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
};

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Restore session on mount
  useEffect(() => {
    const sessionEmail = localStorage.getItem(SESSION_KEY);
    if (sessionEmail) {
      const users = getUsers();
      const found = users.find((u) => u.email.toLowerCase() === sessionEmail.toLowerCase());
      if (found) {
        const { password, ...safeUser } = found;
        setUser(safeUser);
        setIsLoggedIn(true);
      }
    }
  }, []);

  // Register a brand-new user. Returns { success, error }
  const register = (newUser) => {
    if (!newUser?.email || !newUser?.password) {
      return { success: false, error: 'Email and password are required' };
    }
    const users = getUsers();
    const emailLower = newUser.email.toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === emailLower)) {
      return { success: false, error: 'An account with this email already exists' };
    }
    const record = {
      name: newUser.name || newUser.email.split('@')[0],
      email: newUser.email,
      phone: newUser.phone || '',
      password: hashPassword(newUser.password),
      avatar: newUser.avatar || '',
      joinDate: new Date().toISOString().split('T')[0],
      totalBookings: 0,
      loyaltyPoints: 0,
    };
    users.push(record);
    saveUsers(users);

    // Auto-login after register
    localStorage.setItem(SESSION_KEY, record.email);
    const { password, ...safeUser } = record;
    setUser(safeUser);
    setIsLoggedIn(true);
    return { success: true };
  };

  // Login validates credentials. Returns { success, error }
  const login = (email, password) => {
    if (!email || !password) {
      return { success: false, error: 'Email and password are required' };
    }
    const users = getUsers();
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!found) {
      return { success: false, error: 'No account found with this email' };
    }
    if (found.password !== hashPassword(password)) {
      return { success: false, error: 'Incorrect password' };
    }
    localStorage.setItem(SESSION_KEY, found.email);
    const { password: _pw, ...safeUser } = found;
    setUser(safeUser);
    setIsLoggedIn(true);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    setIsLoggedIn(false);
  };

  // Update non-password fields. Persists into the users registry.
  const updateUser = (updates) => {
    if (!user) return;
    const users = getUsers();
    const idx = users.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
    if (idx === -1) return;
    // Never let updateUser change the password through this path
    const { password, ...safeUpdates } = updates || {};
    users[idx] = { ...users[idx], ...safeUpdates };
    saveUsers(users);
    const { password: _pw, ...safeUser } = users[idx];
    setUser(safeUser);
    // If email changed, refresh session pointer
    if (safeUser.email && safeUser.email !== user.email) {
      localStorage.setItem(SESSION_KEY, safeUser.email);
    }
  };

  // Check if an email is registered (used by forgot-password flow)
  const emailExists = (email) => {
    if (!email) return false;
    const users = getUsers();
    return users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  };

  // Reset password without requiring the current one (forgot-password flow).
  // In a real app this would be gated by an emailed token / OTP; for this
  // demo we just verify the email exists in the registry.
  const resetPassword = (email, newPassword) => {
    if (!email || !newPassword) {
      return { success: false, error: 'Email and new password are required' };
    }
    if (newPassword.length < 6) {
      return { success: false, error: 'New password must be at least 6 characters' };
    }
    const users = getUsers();
    const idx = users.findIndex((u) => u.email.toLowerCase() === email.toLowerCase());
    if (idx === -1) {
      return { success: false, error: 'No account found with this email' };
    }
    users[idx].password = hashPassword(newPassword);
    saveUsers(users);
    return { success: true };
  };

  // Change password. Returns { success, error }
  const changePassword = (currentPassword, newPassword) => {
    if (!user) return { success: false, error: 'You must be signed in' };
    if (!currentPassword || !newPassword) {
      return { success: false, error: 'All fields are required' };
    }
    if (newPassword.length < 6) {
      return { success: false, error: 'New password must be at least 6 characters' };
    }
    const users = getUsers();
    const idx = users.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
    if (idx === -1) return { success: false, error: 'User not found' };
    if (users[idx].password !== hashPassword(currentPassword)) {
      return { success: false, error: 'Current password is incorrect' };
    }
    users[idx].password = hashPassword(newPassword);
    saveUsers(users);
    return { success: true };
  };

  const value = {
    user,
    isLoggedIn,
    register,
    login,
    logout,
    updateUser,
    changePassword,
    emailExists,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
