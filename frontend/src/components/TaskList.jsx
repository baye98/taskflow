import TaskItem from './TaskItem';

// Liste filtrable des tâches (DSF 4.2 / 4.3)
export default function TaskList({ tasks, onEdit, onDelete, onToggle }) {
  if (!tasks || tasks.length === 0) {
    return <p className="text-slate-500 text-center py-10">Aucune tâche ne correspond à ces filtres.</p>;
  }

  return (
    <div className="grid gap-4">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} onToggle={onToggle} />
      ))}
    </div>
  );
}
