import React, { createContext, useContext, useEffect, useState } from 'react';
import { login as loginService, register as registerService, setAuthToken } from '@/utils/AuthService';
import { getItem, setItem, removeItem } from '@/utils/storage';

interface AuthContextType {
  user: any;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      const storedToken = await getItem('token');
      const storedUser = await getItem('user');

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        setAuthToken(storedToken);
      }
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    const res = await loginService({ email, password });

    setToken(res.token);
    setUser(res.user);
    setAuthToken(res.token);

    await setItem('token', res.token);
    await setItem('user', JSON.stringify(res.user));
  };

  const register = async (data: any) => {
    const res = await registerService(data);

    setToken(res.token);
    setUser(res.user);
    setAuthToken(res.token);

    await setItem('token', res.token);
    await setItem('user', JSON.stringify(res.user));
  };

  const logout = async () => {
    setUser(null);
    setToken(null);
    setAuthToken(null);

    await removeItem('token');
    await removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
