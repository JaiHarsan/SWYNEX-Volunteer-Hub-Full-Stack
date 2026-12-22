import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const extractApiError = (error, fallbackMessage = 'An unexpected error occurred.') => {
  if (!error) return fallbackMessage;
  if (!error.response) {
    return 'Unable to reach the server. Please check your connection and ensure the backend is running.';
  }
  const data = error.response.data;
  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    return data.errors[0].message || data.message || fallbackMessage;
  }
  return data?.message || fallbackMessage;
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || '';

    // Notify AuthContext when an authenticated session expires (skip /auth/me & /auth/login)
    if (
      status === 401 &&
      !requestUrl.includes('/auth/me') &&
      !requestUrl.includes('/auth/login')
    ) {
      window.dispatchEvent(new CustomEvent('volunteerhub:unauthorized'));
    }

    return Promise.reject(error);
  }
);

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
