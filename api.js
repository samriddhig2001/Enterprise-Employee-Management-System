import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export const login = (data) => API.post('/login', data);
export const getEmployees = (token) => API.get('/employees', {
  headers: { Authorization: `Bearer ${token}` }
});
