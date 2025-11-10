import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Mock user data
const MOCK_USERS = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@truelens.ai',
    password: 'admin123',
    role: 'admin'
  },
  {
    id: 2,
    name: 'Demo User',
    email: 'user@truelens.ai',
    password: 'password123',
    role: 'user'
  },
  {
    id: 3,
    name: 'Expert User',
    email: 'expert@truelens.ai',
    password: 'expert123',
    role: 'expert'
  }
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('mockUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Find user in mock data
      const foundUser = MOCK_USERS.find(u => u.email === email && u.password === password);
      
      if (foundUser) {
        const { password: _, ...userWithoutPassword } = foundUser;
        setUser(userWithoutPassword);
        localStorage.setItem('mockUser', JSON.stringify(userWithoutPassword));
        toast.success('Login successful!');
        return { success: true };
      } else {
        toast.error('Invalid email or password');
        return { success: false, error: 'Invalid credentials' };
      }
    } catch (error) {
      toast.error('Login failed');
      return { success: false, error: 'Login failed' };
    }
  };

  const register = async (name, email, password) => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if user already exists
      const existingUser = MOCK_USERS.find(u => u.email === email);
      if (existingUser) {
        toast.error('Email already registered');
        return { success: false, error: 'Email already exists' };
      }
      
      // Create new user
      const newUser = {
        id: MOCK_USERS.length + 1,
        name,
        email,
        role: 'user'
      };
      
      // In a real app, this would be saved to the backend
      MOCK_USERS.push({ ...newUser, password });
      
      toast.success('Registration successful! Please login.');
      return { success: true };
    } catch (error) {
      toast.error('Registration failed');
      return { success: false, error: 'Registration failed' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mockUser');
    toast.success('Logged out successfully');
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
