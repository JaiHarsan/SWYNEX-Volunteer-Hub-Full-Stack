import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Pre-configured Axios client for VolunteerHub backend integration.
 */
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const checkApiHealth = async () => {
  const response = await api.get('/health');
  return response.data;
};

export const registerUserApi = async (payload) => {
  const response = await api.post('/auth/register', payload);
  return response.data;
};

export const loginUserApi = async (payload) => {
  const response = await api.post('/auth/login', payload);
  return response.data;
};

export const logoutUserApi = async () => {
  const response = await api.post('/auth/logout');
  return response.data;
};

export const getMeApi = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

export default api;
