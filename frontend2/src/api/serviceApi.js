import api from './axios';

export const createService = (data) => api.post('/services', data);
export const getServices = () => api.get('/services');
