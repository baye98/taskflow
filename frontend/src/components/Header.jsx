import { Link, useNavigate } from 'react-router-dom';
import { CheckSquare, LogOut, User, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAlertsQuery } from '../hooks/useTasks';

// <Header /> : logo, compteur d'alertes, navigation, nom utilisateur, déconnexion
// (regroupe l'ensemble de la barre latérale, cf. Dossier de Conception §5)
export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { data: alerts } = useAlertsQuery();
  const overdue = alerts?.overdue ?? 0;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <CheckSquare className="text-blue-600" size={22} /> TaskFlow
        </h1>
        {overdue > 0 && (
          <span
            title={`${overdue} tâche(s) en retard`}
            className="relative flex items-center justify-center w-7 h-7 rounded-full bg-red-100 text-red-700"
          >
            <Bell size={15} />
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
              {overdue}
            </span>
          </span>
        )}
      </div>

      <nav className="flex-1 p-4">
        <Link
          to="/dashboard"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-700 hover:bg-blue-50 hover:text-blue-700 font-medium"
        >
          <CheckSquare size={18} /> Tâches
        </Link>
      </nav>

      <div className="p-4 border-t">
        <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
          <User size={16} /> {user?.name}
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-sm"
        >
          <LogOut size={16} /> Déconnexion
        </button>
      </div>
    </div>
  );
}
