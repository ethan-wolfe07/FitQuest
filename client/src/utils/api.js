import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Add JWT token to request headers
 */
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Handle response errors
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired, redirect to login
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

/**
 * Auth API calls
 */
export const authAPI = {
  signup: (data) => apiClient.post('/auth/signup', data),
  login: (data) => apiClient.post('/auth/login', data),
};

/**
 * User API calls
 */
export const userAPI = {
  getStats: (userId) => apiClient.get(`/users/${userId}`),
  updateProfile: (userId, data) => apiClient.put(`/users/${userId}`, data),
  getLeaderboard: () => apiClient.get('/users/leaderboard'),
  getUserQuests: (userId) => apiClient.get(`/users/${userId}/quests`),
};

/**
 * Quest API calls
 */
export const questAPI = {
  getRandomQuest: () => apiClient.get('/quests/random'),
  completeQuest: (data) => apiClient.post('/quests/complete', data),
  getQuestTemplates: (params) => apiClient.get('/quests', { params }),
};

export default apiClient;
