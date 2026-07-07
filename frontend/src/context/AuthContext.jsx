import { createContext, useContext, useState } from 'react';
import { toast } from 'sonner';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    const { user, token } = await authService.login({ email, password });
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    toast.success(`Bienvenue, ${user.name} !`);
  };

  const register = async (payload) => {
    const { user, token } = await authService.register(payload);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
    toast.success('Compte créé avec succès !');
  };

  const logout = async () => {
    try { await authService.logout(); } catch { /* le token est peut-être déjà expiré */ }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    toast.info('Vous avez été déconnecté.');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
