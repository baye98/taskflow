<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Task extends Model {
    use HasFactory;

    protected $fillable = ['user_id', 'title', 'description', 'priority', 'status', 'due_date'];

    protected $casts = [
        'due_date' => 'date:Y-m-d',
    ];

    public function user() { return $this->belongsTo(User::class); }

    // Vrai si la tâche est en retard : échéance dépassée et non terminée
    public function getIsOverdueAttribute(): bool {
        return $this->due_date !== null
            && $this->due_date->isPast()
            && !$this->due_date->isToday()
            && $this->status !== 'done';
    }

    // Vrai si la tâche est due aujourd'hui et non terminée
    public function getIsDueTodayAttribute(): bool {
        return $this->due_date !== null
            && $this->due_date->isToday()
            && $this->status !== 'done';
    }

    protected $appends = ['is_overdue', 'is_due_today'];
}
