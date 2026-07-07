import api from './api';

// status accepte : '', 'todo', 'in_progress', 'done', 'late' (DSF 4.3)
export const taskService = {
  list: (params = {}) => api.get('/tasks', { params }).then((r) => r.data),
  get: (id) => api.get(`/tasks/${id}`).then((r) => r.data),
  create: (data) => api.post('/tasks', data).then((r) => r.data),
  update: (id, data) => api.put(`/tasks/${id}`, data).then((r) => r.data),
  remove: (id) => api.delete(`/tasks/${id}`).then((r) => r.data),
  toggle: (id) => api.patch(`/tasks/${id}/toggle`).then((r) => r.data),
  alerts: () => api.get('/tasks/alerts').then((r) => r.data),
};
