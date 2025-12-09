import React, { useState, useContext, createContext, useEffect } from 'react';
import { getAuthData, saveAuthData, clearAuthData } from '../utils/helpers';

/**
 * Create Auth Context
 */
const AuthContext = createContext();

/**
 * Auth Provider Component
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize from localStorage
  useEffect(() => {
    const { user: savedUser, token: savedToken } = getAuthData();
    if (savedUser && savedToken) {
      setUser(savedUser);
      setToken(savedToken);
    }
    setLoading(false);
  }, []);

  const login = (userData, authToken) => {
    saveAuthData(authToken, userData);
    setUser(userData);
    setToken(authToken);
  };

  const logout = () => {
    clearAuthData();
    setUser(null);
    setToken(null);
  };

  const updateUser = (userData) => {
    const updatedUser = { ...user, ...userData };
    saveAuthData(token, updatedUser);
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook to use Auth Context
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
