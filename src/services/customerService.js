import { restService } from './api';

export const customerService = {
  getAll: () => restService.getAll('customers'),
  getById: (id) => restService.getById('customers', id),
  create: (data) => restService.create('customers', data),
  update: (id, data) => restService.update('customers', id, data),
  delete: (id) => restService.delete('customers', id)
};
