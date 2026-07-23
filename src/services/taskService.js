import { restService } from './api';

export const taskService = {
  getAll: () => restService.getAll('tasks'),
  getById: (id) => restService.getById('tasks', id),
  create: (data) => restService.create('tasks', data),
  update: (id, data) => restService.update('tasks', id, data),
  delete: (id) => restService.delete('tasks', id),
  toggleComplete: async (id) => {
    const task = await restService.getById('tasks', id);
    return restService.update('tasks', id, { ...task, completed: !task.completed });
  }
};
