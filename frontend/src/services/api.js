import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const studentService = {
  getAll: () => api.get('/estudiantes/'),
  getById: (id) => api.get(`/estudiantes/${id}/`),
  create: (data) => api.post('/estudiantes/', data),
  update: (id, data) => api.put(`/estudiantes/${id}/`, data),
  delete: (id) => api.delete(`/estudiantes/${id}/`),
};

export const courseService = {
  getAll: () => api.get('/cursos/'),
  getById: (id) => api.get(`/cursos/${id}/`),
  create: (data) => api.post('/cursos/', data),
  update: (id, data) => api.put(`/cursos/${id}/`, data),
  delete: (id) => api.delete(`/cursos/${id}/`),
};

export const subjectService = {
  getAll: () => api.get('/asignaturas/'),
  getById: (id) => api.get(`/asignaturas/${id}/`),
  create: (data) => api.post('/asignaturas/', data),
  update: (id, data) => api.put(`/asignaturas/${id}/`, data),
  delete: (id) => api.delete(`/asignaturas/${id}/`),
};

export const teacherService = {
  getAll: () => api.get('/docentes/'),
  getById: (id) => api.get(`/docentes/${id}/`),
  create: (data) => api.post('/docentes/', data),
  update: (id, data) => api.put(`/docentes/${id}/`, data),
  delete: (id) => api.delete(`/docentes/${id}/`),
};

export const gradeService = {
  getAll: () => api.get('/calificaciones/'),
  getById: (id) => api.get(`/calificaciones/${id}/`),
  getByStudent: (studentId) => api.get(`/calificaciones/?estudiante=${studentId}`),
  create: (data) => api.post('/calificaciones/', data),
  update: (id, data) => api.put(`/calificaciones/${id}/`, data),
  delete: (id) => api.delete(`/calificaciones/${id}/`),
};

export const configService = {
  get: () => api.get('/configuracion/'),
  update: (data) => api.put('/configuracion/', data),
};

export default api;