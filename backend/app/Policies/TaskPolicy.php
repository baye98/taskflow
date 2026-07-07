<?php
namespace App\Policies;

use App\Models\Task;
use App\Models\User;

class TaskPolicy {
    // Un utilisateur ne peut voir, modifier ou supprimer que ses propres tâches
    public function view(User $user, Task $task): bool {
        return $user->id === $task->user_id;
    }

    public function update(User $user, Task $task): bool {
        return $user->id === $task->user_id;
    }

    public function delete(User $user, Task $task): bool {
        return $user->id === $task->user_id;
    }
}
