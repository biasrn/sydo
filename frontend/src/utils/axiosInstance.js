import axios from 'axios';

// Membuat instance
const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
});

// Menambahkan token otomatis
axiosInstance.interceptors.request.use((config) => {
    // Mengambil token dari local storage
    const token = localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `${token}`;
    }
    
    return config;
}, (error) => {
  return Promise.reject(error);
});

// Global error handler (optional)
axiosInstance.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      // Misal logout atau redirect
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
