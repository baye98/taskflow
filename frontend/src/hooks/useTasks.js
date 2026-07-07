import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { taskService } from '../services/taskService';

// Liste des tâches filtrée par statut / priorité / recherche
export function useTasksQuery(filters) {
  return useQuery({
    queryKey: ['tasks', filters],
    queryFn: () => taskService.list(filters),
    staleTime: 30_000,
  });
}

// Compteurs d'alertes (tâches en retard / dues aujourd'hui), rafraîchis toutes les 60s (DSF 4.4)
export function useAlertsQuery() {
  return useQuery({
    queryKey: ['tasks', 'alerts'],
    queryFn: () => taskService.alerts(),
    refetchInterval: 60_000,
    staleTime: 30_000,
  });
}

function useInvalidateTasks() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: ['tasks'] });
  };
}

export function useCreateTask() {
  const invalidate = useInvalidateTasks();
  return useMutation({
    mutationFn: (data) => taskService.create(data),
    onSuccess: () => {
      invalidate();
      toast.success('Tâche créée avec succès');
    },
    onError: () => toast.error("Impossible de créer la tâche"),
  });
}

export function useUpdateTask() {
  const invalidate = useInvalidateTasks();
  return useMutation({
    mutationFn: ({ id, data }) => taskService.update(id, data),
    onSuccess: () => {
      invalidate();
      toast.success('Tâche mise à jour');
    },
    onError: () => toast.error('Impossible de mettre à jour la tâche'),
  });
}

export function useDeleteTask() {
  const invalidate = useInvalidateTasks();
  return useMutation({
    mutationFn: (id) => taskService.remove(id),
    onSuccess: () => {
      invalidate();
      toast.success('Tâche supprimée');
    },
    onError: () => toast.error('Impossible de supprimer la tâche'),
  });
}

export function useToggleTask() {
  const invalidate = useInvalidateTasks();
  return useMutation({
    mutationFn: (id) => taskService.toggle(id),
    onSuccess: () => {
      invalidate();
      toast.info('Statut mis à jour');
    },
    onError: () => toast.error('Impossible de changer le statut'),
  });
}
