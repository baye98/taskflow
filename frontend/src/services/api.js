import axios from 'axios';
import { toast } from 'sonner';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
});

// Ajoute automatiquement le token à chaque requête
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Déconnecte l'utilisateur si le token expire, et affiche un toast d'erreur réseau/API (DSF 4.4)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') window.location.href = '/login';
    } else if (err.response?.status === 403) {
      toast.error("Vous n'êtes pas autorisé à effectuer cette action.");
    } else if (!err.response) {
      toast.error('Erreur réseau : impossible de contacter le serveur.');
    } else if (err.response.status >= 500) {
      toast.error('Erreur serveur, merci de réessayer.');
    }
    return Promise.reject(err);
  }
);

export default api;
