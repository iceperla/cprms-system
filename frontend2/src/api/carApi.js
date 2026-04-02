import api from './axios';

export const createCar = (data) => api.post('/cars', data);
export const getCars = () => api.get('/cars');
