import React, { createContext, useContext, useState, useCallback } from 'react';
import { User } from '@/types';
import { toast } from '@/hooks/use-toast';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers: (User & { password: string })[] = [
  { id: '1', name: 'Admin User', email: 'admin@gs.com', role: 'admin', password: 'admin123' },
  { id: '2', name: 'John Doe', email: 'user@gs.com', role: 'user', password: 'user123' },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    const foundUser = mockUsers.find(
      (u) => u.email === email && u.password === password
    );
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      toast({
        title: 'Welcome back!',
        description: `Logged in as ${foundUser.name}`,
      });
      return true;
    }
    
    toast({
      title: 'Login failed',
      description: 'Invalid email or password',
      variant: 'destructive',
    });
    return false;
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string): Promise<boolean> => {
    const exists = mockUsers.some((u) => u.email === email);
    if (exists) {
      toast({
        title: 'Signup failed',
        description: 'Email already registered',
        variant: 'destructive',
      });
      return false;
    }

    const newUser: User = {
      id: String(mockUsers.length + 1),
      name,
      email,
      role: 'user',
    };
    mockUsers.push({ ...newUser, password });
    setUser(newUser);
    toast({
      title: 'Account created!',
      description: 'Welcome to GS Supermarket',
    });
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    toast({
      title: 'Logged out',
      description: 'See you soon!',
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
      }}
    >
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
