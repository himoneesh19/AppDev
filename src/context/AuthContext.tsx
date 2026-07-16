import React, { createContext, useContext, useState, useEffect } from 'react';
import { authStorage } from '../services/authStorage';

interface AuthContextType {
  token: string | null;
  isLoading: boolean;
  login: (email: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Standard baseline email regex pattern
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize and check storage for existing token
  useEffect(() => {
    async function loadStoredToken() {
      try {
        const storedToken = await authStorage.getToken();
        setToken(storedToken);
      } catch (error) {
        console.error('Failed to load auth token:', error);
      } finally {
        setIsLoading(false);
      }
    }
    loadStoredToken();
  }, []);

  const login = async (email: string): Promise<boolean> => {
    // Validate email format
    if (!EMAIL_REGEX.test(email)) {
      return false;
    }

    try {
      setIsLoading(true);
      // Generate a mock token
      const mockToken = `mock_token_${btoa(email).substring(0, 16)}`;
      await authStorage.saveToken(mockToken);
      setToken(mockToken);
      return true;
    } catch (error) {
      console.error('Login storage failure:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    try {
      setIsLoading(true);
      await authStorage.removeToken();
      setToken(null);
    } catch (error) {
      console.error('Logout storage failure:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ token, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
