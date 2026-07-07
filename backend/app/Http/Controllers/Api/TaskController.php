<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Models\Task;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;

class TaskController extends Controller {
    use AuthorizesRequests;

    // Liste des tâches de l'utilisateur connecté, avec filtres (statut, priorité, recherche)
    // Triées par date d'échéance puis priorité, comme défini dans le DSF (4.2)
    public function index(Request $request) {
        $query = Task::where('user_id', $request->user()->id);

        if ($request->filled('status')) {
            if ($request->status === 'late') {
                $query->whereNotNull('due_date')
                    ->where('due_date', '<', Carbon::today())
                    ->where('status', '!=', 'done');
            } else {
                $query->where('status', $request->status);
            }
        }

        if ($request->filled('priority')) {
            $query->where('priority', $request->priority);
        }

        if ($request->filled('search')) {
            $term = $request->search;
            $query->where(function ($q) use ($term) {
                $q->where('title', 'like', "%{$term}%")
                  ->orWhere('description', 'like', "%{$term}%");
            });
        }

        $tasks = $query->orderByRaw('due_date IS NULL, due_date ASC')
            ->orderByRaw("FIELD(priority, 'high', 'medium', 'low')")
            ->get();

        return response()->json($tasks);
    }

    public function store(StoreTaskRequest $request) {
        $task = Task::create([
            ...$request->validated(),
            'user_id' => $request->user()->id,
        ]);
        return response()->json($task, 201);
    }

    public function show(Request $request, Task $task) {
        $this->authorize('view', $task);
        return response()->json($task);
    }

    public function update(UpdateTaskRequest $request, Task $task) {
        $this->authorize('update', $task);
        $task->update($request->validated());
        return response()->json($task);
    }

    public function destroy(Request $request, Task $task) {
        $this->authorize('delete', $task);
        $task->delete();
        return response()->json(['message' => 'Tâche supprimée']);
    }

    // Bascule rapide du statut terminé / à faire depuis la liste (DSF 4.2)
    public function toggle(Request $request, Task $task) {
        $this->authorize('update', $task);
        $task->status = $task->status === 'done' ? 'todo' : 'done';
        $task->save();
        return response()->json($task);
    }

    // Compteurs pour le système d'alertes (DSF 4.4) : tâches en retard / dues aujourd'hui
    public function alerts(Request $request) {
        $userId = $request->user()->id;

        $overdue = Task::where('user_id', $userId)
            ->whereNotNull('due_date')
            ->where('due_date', '<', Carbon::today())
            ->where('status', '!=', 'done')
            ->count();

        $dueToday = Task::where('user_id', $userId)
            ->whereDate('due_date', Carbon::today())
            ->where('status', '!=', 'done')
            ->count();

        return response()->json(['overdue' => $overdue, 'dueToday' => $dueToday]);
    }
}
