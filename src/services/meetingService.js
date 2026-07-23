import { restService } from './api';

export const meetingService = {
  getAll: () => restService.getAll('meetings'),
  getById: (id) => restService.getById('meetings', id),
  create: (data) => restService.create('meetings', data),
  update: (id, data) => restService.update('meetings', id, data),
  delete: (id) => restService.delete('meetings', id)
};
