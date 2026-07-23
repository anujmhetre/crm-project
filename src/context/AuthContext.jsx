import React, { createContext, useState, useEffect } from 'react';
import { getItem, setItem, removeItem, STORAGE_KEYS } from '../utils/storage';
import { authService } from '../services/authService';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getItem(STORAGE_KEYS.AUTH_USER, null));
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const userSession = await authService.login(email, password);
      setUser(userSession);
      setItem(STORAGE_KEYS.AUTH_USER, userSession);
      return userSession;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const userSession = await authService.register(userData);
      setUser(userSession);
      setItem(STORAGE_KEYS.AUTH_USER, userSession);
      return userSession;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    removeItem(STORAGE_KEYS.AUTH_USER);
  };

  const updateUserProfile = async (profileData) => {
    if (!user) return;
    const updated = await authService.updateProfile(user.id, profileData);
    setUser(updated);
    setItem(STORAGE_KEYS.AUTH_USER, updated);
    return updated;
  };

  const hasRole = (role) => {
    if (!user) return false;
    if (user.role === 'Admin') return true; // Admin has all permissions
    return user.role === role;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateUserProfile,
        hasRole,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
