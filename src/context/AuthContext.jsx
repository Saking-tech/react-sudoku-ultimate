import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Simple hash function for demo purposes (NOT secure for production)
const simpleHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    // Check for existing session
    const session = localStorage.getItem('sudoku_session');
    if (session) {
      setCurrentUser(session);
    } else {
      setShowAuthModal(true);
    }
  }, []);

  const signup = (username, password) => {
    if (!username || !password) {
      return { success: false, error: 'Username and password are required' };
    }

    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('sudoku_users') || '{}');
    if (users[username]) {
      return { success: false, error: 'Username already exists' };
    }

    // Store new user
    users[username] = simpleHash(password);
    localStorage.setItem('sudoku_users', JSON.stringify(users));
    
    // Auto login
    localStorage.setItem('sudoku_session', username);
    setCurrentUser(username);
    setShowAuthModal(false);
    
    return { success: true };
  };

  const login = (username, password) => {
    if (!username || !password) {
      return { success: false, error: 'Username and password are required' };
    }

    const users = JSON.parse(localStorage.getItem('sudoku_users') || '{}');
    const storedHash = users[username];

    if (!storedHash || storedHash !== simpleHash(password)) {
      return { success: false, error: 'Invalid username or password' };
    }

    localStorage.setItem('sudoku_session', username);
    setCurrentUser(username);
    setShowAuthModal(false);
    
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('sudoku_session');
    setCurrentUser(null);
    setShowAuthModal(true);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, signup, logout, showAuthModal, setShowAuthModal }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
