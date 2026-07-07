import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Garde d'accès : redirige vers /login si aucun utilisateur authentifié (DSF 9 - Flux de Navigation)
export default function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}
