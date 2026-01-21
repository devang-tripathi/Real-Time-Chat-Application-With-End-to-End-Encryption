import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000 // 10 second timeout
});

// Add request logging and token
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`, {
      data: config.data ? { ...config.data, password: config.data.password ? '***' : undefined, publicKey: config.data.publicKey ? config.data.publicKey.substring(0, 20) + '...' : undefined } : undefined
    });
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Handle token expiration and add response logging
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.config.method?.toUpperCase()} ${response.config.url}`, response.status);
    return response;
  },
  (error) => {
    console.error('API Response Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
      code: error.code
    });
    
    // Enhanced error handling for network errors
    if (!error.response) {
      // Network error - backend not reachable
      if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        console.error('❌ Backend server is not running or not reachable!');
        console.error('   Please start the backend server: cd backend && npm run dev');
        console.error(`   Expected API URL: ${API_URL}`);
      } else if (error.code === 'ETIMEDOUT' || error.message.includes('timeout')) {
        console.error('❌ Request timeout - backend server may be slow or not responding');
      }
    }
    
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/landing';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  changePassword: (currentPassword, newPassword) => api.put('/auth/change-password', { currentPassword, newPassword })
};

export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  getMe: () => api.get('/users/me'),
  updatePublicKey: (publicKey) => api.put('/users/public-key', { publicKey }),
  updateProfile: (profileData) => {
    // Use longer timeout for profile updates (especially with images)
    return api.put('/users/profile', profileData, {
      timeout: 30000 // 30 seconds for large base64 images
    });
  }
};

export const messagesAPI = {
  getMessages: (userId) => api.get(`/messages/${userId}`),
  sendMessage: (messageData) => api.post('/messages', messageData),
  updateStatus: (messageId, status) => api.put(`/messages/${messageId}/status`, { status })
};

export const settingsAPI = {
  getSettings: () => api.get('/settings'),
  updateSettings: (settings) => api.put('/settings', { settings }),
  toggleTwoFactor: (enabled) => api.put('/settings/two-factor', { enabled }),
  getSessions: () => api.get('/settings/sessions'),
  revokeSession: (sessionId) => api.delete(`/settings/sessions/${sessionId}`),
  blockUser: (userId) => api.post(`/settings/block/${userId}`),
  unblockUser: (userId) => api.delete(`/settings/block/${userId}`)
};

export default api;
