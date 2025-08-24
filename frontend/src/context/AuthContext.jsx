import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api/axios';

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    api.get('/auth/me').then(res => setUser(res.data)).finally(() => setReady(true));
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    setUser(data);
  };
  const register = async (email, password) => {
    await api.post('/auth/register', { email, password });
    // optional auto-login:
    await login(email, password);
  };
  const logout = async () => {
    await api.post('/auth/logout');
    setUser(null);
  };

  return <AuthCtx.Provider value={{ user, ready, login, register, logout }}>
    {children}
  </AuthCtx.Provider>;
}
