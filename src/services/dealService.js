import { restService } from './api';

export const dealService = {
  getAll: () => restService.getAll('deals'),
  getById: (id) => restService.getById('deals', id),
  create: (data) => restService.create('deals', data),
  update: (id, data) => restService.update('deals', id, data),
  delete: (id) => restService.delete('deals', id)
};
