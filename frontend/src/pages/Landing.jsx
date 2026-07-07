import { Link } from 'react-router-dom';
import { CheckSquare, Bell, ShieldCheck } from 'lucide-react';

// Landing page publique : / (DSF 9 - Flux de navigation : non connecté)
export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-indigo-600 flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-xl text-center text-white">
          <div className="flex items-center justify-center gap-2 mb-4">
            <CheckSquare size={36} />
            <h1 className="text-4xl font-bold">TaskFlow</h1>
          </div>
          <p className="text-lg text-blue-100 mb-8">
            Organisez, priorisez et suivez vos tâches avec des alertes intelligentes
            pour ne jamais rater une échéance.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 text-left">
            <div className="bg-white/10 rounded-xl p-4">
              <Bell className="mb-2" size={20} />
              <p className="text-sm">Alertes visuelles pour les tâches en retard ou dues aujourd'hui.</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4">
              <ShieldCheck className="mb-2" size={20} />
              <p className="text-sm">Vos tâches restent privées : chacun ne voit que les siennes.</p>
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <Link to="/login" className="px-6 py-3 bg-white text-blue-700 rounded-lg font-semibold hover:bg-blue-50 transition">
              Se connecter
            </Link>
            <Link to="/register" className="px-6 py-3 bg-blue-700/40 border border-white/40 text-white rounded-lg font-semibold hover:bg-blue-700/60 transition">
              Créer un compte
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
