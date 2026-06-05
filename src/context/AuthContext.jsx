import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockDb } from '../api/mockDb';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if session exists
    const storedUser = localStorage.getItem('ocean_hr_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Verify against database
    const team = mockDb.getTeam();
    const foundMember = team.find(
      t => t.email.toLowerCase() === email.toLowerCase() && t.status === 'Active'
    );

    // For demo convenience, let any active team member or specific dummy login pass
    if (foundMember && password === 'password') {
      const userData = {
        id: foundMember.id,
        name: foundMember.name,
        email: foundMember.email,
        role: foundMember.role // 'Admin' or 'Recruiter'
      };
      setUser(userData);
      localStorage.setItem('ocean_hr_user', JSON.stringify(userData));
      setIsLoading(false);
      return { success: true, message: 'Welcome back!' };
    }

    // Default fallback admin user for easy testing
    if (email === 'admin@iriscoders.com' && password === 'admin123') {
      const userData = {
        id: 'admin-default',
        name: 'Iris Admin',
        email: 'admin@iriscoders.com',
        role: 'Admin'
      };
      setUser(userData);
      localStorage.setItem('ocean_hr_user', JSON.stringify(userData));
      setIsLoading(false);
      return { success: true, message: 'Welcome back, Administrator!' };
    } else if (email === 'recruiter@iriscoders.com' && password === 'recruiter123') {
      const userData = {
        id: 'recruiter-default',
        name: 'Abitha Recruiter',
        email: 'recruiter@iriscoders.com',
        role: 'Recruiter'
      };
      setUser(userData);
      localStorage.setItem('ocean_hr_user', JSON.stringify(userData));
      setIsLoading(false);
      return { success: true, message: 'Welcome back, Recruiter!' };
    }

    setIsLoading(false);
    return { success: false, message: 'Invalid email or password. Hint: admin@iriscoders.com / admin123 or recruiter@iriscoders.com / recruiter123' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ocean_hr_user');
  };

  const hasPermission = (moduleName) => {
    if (!user) return false;
    if (user.role === 'Admin') return true;

    // Recruiter limits
    const recruiterModules = ['dashboard', 'jobs', 'applicants'];
    return recruiterModules.includes(moduleName);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, isAuthenticated: !!user, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
