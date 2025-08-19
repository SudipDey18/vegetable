// src/context/AuthContext.js (updated to handle JWT token and roles)
import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Function to decode JWT token
  const parseJwt = (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error parsing JWT token:', error);
      return null;
    }
  };

  // Function to get JWT token from cookies
  const getJwtToken = () => {
    const name = "jwtToken=";
    const decodedCookie = decodeURIComponent(document.cookie);
    const cookies = decodedCookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      let cookie = cookies[i];
      while (cookie.charAt(0) === ' ') {
        cookie = cookie.substring(1);
      }
      if (cookie.indexOf(name) === 0) {
        return cookie.substring(name.length, cookie.length);
      }
    }
    return "";
  };

  // Function to set JWT token in cookies
  const setJwtToken = (token) => {
    const expires = new Date();
    expires.setTime(expires.getTime() + (24 * 60 * 60 * 1000)); // 24 hours
    document.cookie = `jwtToken=${token};expires=${expires.toUTCString()};path=/`;
  };

  // Function to remove JWT token
  const removeJwtToken = () => {
    document.cookie = 'jwtToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  };

  // Function to check if user is blocked
  const isUserBlocked = () => {
    const token = getJwtToken();
    if (!token) return false;
    
    const decodedToken = parseJwt(token);
    return decodedToken && decodedToken.Blocked;
  };

  // Initialize authentication state
  useEffect(() => {
    const token = getJwtToken();
    if (token) {
      const decodedToken = parseJwt(token);
      if (decodedToken && !decodedToken.Blocked) {
        setCurrentUser({
          name: decodedToken.Name,
          mobile: decodedToken.Mobile,
          role: decodedToken.Role,
          blocked: decodedToken.Blocked
        });
        setUserRole(decodedToken.Role);
        setIsAuthenticated(true);
      } else {
        // If user is blocked, log them out
        logout();
      }
    }
    setIsLoading(false);
  }, []);

  const login = (mobileNumber, token) => {
    setJwtToken(token);
    const decodedToken = parseJwt(token);
    if (decodedToken && !decodedToken.Blocked) {
      setCurrentUser({
        name: decodedToken.Name,
        mobile: decodedToken.Mobile,
        role: decodedToken.Role,
        blocked: decodedToken.Blocked
      });
      setUserRole(decodedToken.Role);
      setIsAuthenticated(true);
    } else {
      // If user is blocked, log them out
      logout();
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    setUserRole(null);
    removeJwtToken();
  };

  const value = {
    currentUser,
    isAuthenticated,
    userRole,
    isLoading,
    isUserBlocked,
    login,
    logout,
    getJwtToken
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}