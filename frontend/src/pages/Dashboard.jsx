import { useState } from 'react';
import { Plus } from 'lucide-react';
import AlertBanner from '../components/AlertBanner';
import FilterBar from '../components/FilterBar';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import ConfirmDialog from '../components/ConfirmDialog';
import { useTasksQuery, useCreateTask, useUpdateTask, useDeleteTask, useToggleTask } from '../hooks/useTasks';

// Tableau de bord : liste + gestion des tâches, route protégée /dashboard (DSF 9)
export default function Dashboard() {
  const [filters, setFilters] = useState({ status: '', priority: '', search: '' });
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const { data: tasks = [], isLoading } = useTasksQuery(filters);
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();
  const toggleTask = useToggleTask();

  const handleSubmit = async (payload) => {
    if (editing) {
      await updateTask.mutateAsync({ id: editing.id, data: payload });
    } else {
      await createTask.mutateAsync(payload);
    }
    setShowForm(false);
    setEditing(null);
  };

  const confirmDelete = async () => {
    await deleteTask.mutateAsync(taskToDelete.id);
    setTaskToDelete(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Mes tâches</h1>
        <button
          onClick={() => { setEditing(null); setShowForm(true); }}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow"
        >
          <Plus size={18} /> Nouvelle tâche
        </button>
      </div>

      <AlertBanner />

      <FilterBar filters={filters} onChange={setFilters} />

      {isLoading ? (
        <p className="text-slate-400 text-center py-10">Chargement...</p>
      ) : (
        <TaskList
          tasks={tasks}
          onEdit={(task) => { setEditing(task); setShowForm(true); }}
          onDelete={(task) => setTaskToDelete(task)}
          onToggle={(task) => toggleTask.mutate(task.id)}
        />
      )}

      {showForm && (
        <TaskForm
          task={editing}
          submitting={createTask.isPending || updateTask.isPending}
          onClose={() => { setShowForm(false); setEditing(null); }}
          onSubmit={handleSubmit}
        />
      )}

      <ConfirmDialog
        open={!!taskToDelete}
        title="Supprimer cette tâche ?"
        description={taskToDelete ? `« ${taskToDelete.title} » sera définitivement supprimée.` : ''}
        onConfirm={confirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  );
}
