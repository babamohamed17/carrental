import axios from 'axios';

const API_BASE_URL = 'http://localhost:8081/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  auth: {
    username: '',
    password: ''
  }
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

export const carAPI = {
  getAll: () => api.get('/cars'),
  getAvailable: () => api.get('/cars/available'),
  getById: (id) => api.get(`/cars/${id}`),
  filter: (params) => api.get('/cars/filter', { params }),
};

export const bookingAPI = {
  create: (userId, bookingData) => api.post(`/bookings/user/${userId}`, bookingData),
  getUserBookings: (userId) => api.get(`/bookings/user/${userId}`),
  getById: (id) => api.get(`/bookings/${id}`),
};

export const adminAPI = {
  // Cars
  createCar: (carData) => api.post('/admin/cars', carData),
  updateCar: (id, carData) => api.put(`/admin/cars/${id}`, carData),
  deleteCar: (id) => api.delete(`/admin/cars/${id}`),

  // Users
  getAllUsers: () => api.get('/admin/users'),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),

  // Bookings
  getAllBookings: () => api.get('/admin/bookings'),
  updateBookingStatus: (id, status) => api.put(`/admin/bookings/${id}/status`, null, { params: { status } }),
  deleteBooking: (id) => api.delete(`/admin/bookings/${id}`),

  // Statistics
  getStatistics: () => api.get('/admin/statistics'),
};

export const setAuthHeader = (email, password) => {
  api.defaults.auth = { username: email, password };
};

export default api;
