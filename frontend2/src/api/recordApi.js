import api from './axios';

export const createRecord = (data) => api.post('/records', data);
export const getRecords = () => api.get('/records');
export const updateRecord = (id, data) => api.put(`/records/${id}`, data);
export const deleteRecord = (id) => api.delete(`/records/${id}`);
