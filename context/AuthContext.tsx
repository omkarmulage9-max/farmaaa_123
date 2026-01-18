
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, role: UserRole) => void;
  logout: () => void;
  toggleLike: (productId: string) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('farmaa_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email: string, role: UserRole) => {
    const newUser: User = {
      id: 'u1',
      name: email.split('@')[0],
      email,
      role,
      likedItems: []
    };
    setUser(newUser);
    localStorage.setItem('farmaa_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('farmaa_user');
  };

  const toggleLike = (productId: string) => {
    if (!user) return;
    const isLiked = user.likedItems.includes(productId);
    const newLiked = isLiked 
      ? user.likedItems.filter(id => id !== productId)
      : [...user.likedItems, productId];
    
    const updatedUser = { ...user, likedItems: newLiked };
    setUser(updatedUser);
    localStorage.setItem('farmaa_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, toggleLike, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
