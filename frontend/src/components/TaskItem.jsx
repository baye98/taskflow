import { Edit2, Trash2, Check } from 'lucide-react';

const STATUS_LABELS = { todo: 'À faire', in_progress: 'En cours', done: 'Terminée' };
const STATUS_COLORS = {
  todo: 'bg-slate-100 text-slate-700',
  in_progress: 'bg-amber-100 text-amber-800',
  done: 'bg-green-100 text-green-800',
};
const PRIORITY_LABELS = { low: 'Basse', medium: 'Moyenne', high: 'Haute' };
const PRIORITY_COLORS = {
  low: 'bg-slate-100 text-slate-600',
  medium: 'bg-blue-100 text-blue-700',
  high: 'bg-red-100 text-red-700',
};

function formatDate(dateStr) {
  if (!dateStr) return null;
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
}

// Ligne d'une tâche : checkbox de bascule, badges priorité/statut/échéance, actions
export default function TaskItem({ task, onEdit, onDelete, onToggle }) {
  const isOverdue = task.is_overdue;
  const isDueToday = task.is_due_today;

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <button
            onClick={() => onToggle(task)}
            aria-label={task.status === 'done' ? 'Marquer à faire' : 'Marquer terminée'}
            className={`mt-1 w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition ${
              task.status === 'done' ? 'bg-green-600 border-green-600 text-white' : 'border-slate-300'
            }`}
          >
            {task.status === 'done' && <Check size={13} />}
          </button>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <h3 className={`text-lg font-semibold ${task.status === 'done' ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                {task.title}
              </h3>
              <span className={`text-xs px-2 py-1 rounded-full ${STATUS_COLORS[task.status]}`}>
                {STATUS_LABELS[task.status]}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full ${PRIORITY_COLORS[task.priority]}`}>
                {PRIORITY_LABELS[task.priority]}
              </span>
              {isOverdue && (
                <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-700 font-medium">En retard</span>
              )}
              {!isOverdue && isDueToday && (
                <span className="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-700 font-medium">Aujourd'hui</span>
              )}
              {task.due_date && (
                <span className="text-xs text-slate-400">Échéance : {formatDate(task.due_date)}</span>
              )}
            </div>
            {task.description && <p className="text-sm text-slate-600">{task.description}</p>}
          </div>
        </div>

        <div className="flex gap-1 shrink-0">
          <button onClick={() => onEdit(task)} aria-label="Modifier la tâche" className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
            <Edit2 size={17} />
          </button>
          <button onClick={() => onDelete(task)} aria-label="Supprimer la tâche" className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}
