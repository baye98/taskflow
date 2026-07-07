import { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { useAlertsQuery } from '../hooks/useTasks';

// Bandeau d'alerte global en haut du tableau de bord (DSF 4.4)
// "Vous avez X tâche(s) en retard" — peut être masqué pour la session en cours
export default function AlertBanner() {
  const { data: alerts } = useAlertsQuery();
  const [dismissed, setDismissed] = useState(false);
  const overdue = alerts?.overdue ?? 0;

  if (dismissed || overdue === 0) return null;

  return (
    <div className="flex items-center justify-between gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
      <div className="flex items-center gap-2 text-sm">
        <AlertTriangle size={18} />
        <span>
          Vous avez <strong>{overdue}</strong> tâche{overdue > 1 ? 's' : ''} en retard.
        </span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Masquer l'alerte"
        className="text-red-500 hover:text-red-700"
      >
        <X size={16} />
      </button>
    </div>
  );
}
