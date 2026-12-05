import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Pre-configured Axios client for VolunteerHub backend integration (Phases 2-6).
 * Task 1 frontend interactions run against the local prototype DataContext.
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

export default api;
