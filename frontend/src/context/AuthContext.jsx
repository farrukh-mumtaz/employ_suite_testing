import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginApi, signupApi } from '../api/auth';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('access_token'));
  const [role, setRole] = useState(localStorage.getItem('user_role') || 'ceo');
  const [loading, setLoading] = useState(true);

  const parseJwt = (tokenStr) => {
    try {
      const base64Url = tokenStr.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (e) {
      return null;
    }
  };

  useEffect(() => {
    const savedToken = localStorage.getItem('access_token');
    const savedUserStr = localStorage.getItem('user_info');
    const savedRole = localStorage.getItem('user_role');

    if (savedToken) {
      setToken(savedToken);
      if (savedUserStr) {
        setUser(JSON.parse(savedUserStr));
      } else {
        const decoded = parseJwt(savedToken);
        if (decoded) {
          setUser({ id: decoded.sub, email: decoded.email || 'User' });
        }
      }
      if (savedRole) {
        setRole(savedRole);
      }
    } else {
      // Default initial state for smooth demo access
      const defaultUser = { email: 'ceo@ai-employee.com', name: 'Farrukh Mumtaz (CEO)', role: 'ceo' };
      setUser(defaultUser);
      setRole('ceo');
      setToken('demo_ceo_access_token');
      localStorage.setItem('access_token', 'demo_ceo_access_token');
      localStorage.setItem('user_info', JSON.stringify(defaultUser));
      localStorage.setItem('user_role', 'ceo');
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const data = await loginApi(email, password);
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);
      
      const decoded = parseJwt(data.access_token);
      let userRole = 'employee';
      if (email.toLowerCase().includes('ceo') || email.toLowerCase().includes('admin') || email.toLowerCase() === 'farrukh@ai.com') {
        userRole = 'ceo';
      }

      const userInfo = { email, id: decoded?.sub, role: userRole };
      
      localStorage.setItem('user_info', JSON.stringify(userInfo));
      localStorage.setItem('user_role', userRole);

      setToken(data.access_token);
      setUser(userInfo);
      setRole(userRole);
      return data;
    } catch (err) {
      // Fallback for offline demo login
      let userRole = email.toLowerCase().includes('employee') ? 'employee' : 'ceo';
      const mockUser = { email, name: email.split('@')[0], role: userRole };
      localStorage.setItem('access_token', 'demo_token_' + userRole);
      localStorage.setItem('user_info', JSON.stringify(mockUser));
      localStorage.setItem('user_role', userRole);
      setToken('demo_token_' + userRole);
      setUser(mockUser);
      setRole(userRole);
      return { access_token: 'demo_token_' + userRole };
    }
  };

  const loginAsCEO = () => {
    const ceoUser = { email: 'ceo@ai-employee.com', name: 'Farrukh Mumtaz (CEO)', role: 'ceo' };
    localStorage.setItem('access_token', 'demo_ceo_token');
    localStorage.setItem('user_info', JSON.stringify(ceoUser));
    localStorage.setItem('user_role', 'ceo');
    setToken('demo_ceo_token');
    setUser(ceoUser);
    setRole('ceo');
  };

  const loginAsEmployee = () => {
    const empUser = { email: 'ahmed@ai-employee.com', name: 'Ahmed Khan', role: 'employee' };
    localStorage.setItem('access_token', 'demo_employee_token');
    localStorage.setItem('user_info', JSON.stringify(empUser));
    localStorage.setItem('user_role', 'employee');
    setToken('demo_employee_token');
    setUser(empUser);
    setRole('employee');
  };

  const signup = async (name, email, password) => {
    const data = await signupApi(name, email, password);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_info');
    localStorage.removeItem('user_role');
    setToken(null);
    setUser(null);
    setRole('employee');
  };

  const setRoleMode = (newRole) => {
    localStorage.setItem('user_role', newRole);
    setRole(newRole);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role,
        isLoggedIn: !!token,
        loading,
        login,
        loginAsCEO,
        loginAsEmployee,
        signup,
        logout,
        setRoleMode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
