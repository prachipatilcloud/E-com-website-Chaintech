import { createContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import {
  saveUser,
  getUsers,
  saveSession,
  getSession,
  clearSession,
  updateUserInStorage,
} from '../utils/localStorage';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize user from session on mount
  useEffect(() => {
    const session = getSession();
    if (session) {
      setUser(session);
    }
    setLoading(false);
  }, []);

  const login = (email, password, navigate) => {
    const users = getUsers();
    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      return { success: false, message: 'Invalid email or password' };
    }

    saveSession(found);
    setUser(found);
    toast.success(`Welcome back, ${found.name}!`);
    navigate('/dashboard');
    return { success: true };
  };

  const logout = (navigate) => {
    clearSession();
    setUser(null);
    toast.success('Logged out successfully');
    if (navigate) navigate('/login');
  };

  const register = (name, email, password, navigate) => {
    const users = getUsers();
    const exists = users.find((u) => u.email === email);

    if (exists) {
      return { success: false, message: 'Email already registered' };
    }

    const newUser = { name, email, password };
    saveUser(newUser);
    toast.success('Account created successfully!');
    navigate('/login');
    return { success: true };
  };

  const updateProfile = (updatedUser) => {
    updateUserInStorage(updatedUser);
    const session = getSession();
    if (session) {
      setUser({ ...session, ...updatedUser });
    }
    toast.success('Profile updated successfully!');
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, logout, register, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};
