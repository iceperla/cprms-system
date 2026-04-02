import api from './axios';

export const loginUser = (data) => api.post('/users/login', data);
