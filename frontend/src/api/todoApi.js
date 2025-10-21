import axios from 'axios';

const API = axios.create({ baseURL: '/api/todos' });

export const todoApi = {
  getAll: () => API.get(''),
  getByStatus: (status) => API.get(`/status/${status}`),
  create: (todo) => API.post('', todo),
  update: (id, todo) => API.put(`/${id}`, todo),
  delete: (id) => API.delete(`/${id}`)
};
