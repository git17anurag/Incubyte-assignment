import axios from 'axios';
import type {
  AuthRequest,
  RegisterRequest,
  AuthResponse,
  User,
  CreateSweetRequest,
  UpdateSweetRequest,
  SearchSweetQuery,
  SweetsResponse,
  SweetResponse,
  PurchaseRequest,
  RestockRequest,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  login: async (data: AuthRequest): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  getProfile: async (): Promise<{ user: User }> => {
    const response = await api.get('/auth/profile');
    return response.data;
  },
};

// Sweets API
export const sweetsAPI = {
  getAll: async (): Promise<SweetsResponse> => {
    const response = await api.get('/sweets');
    return response.data;
  },

  getById: async (id: string): Promise<SweetResponse> => {
    const response = await api.get(`/sweets/${id}`);
    return response.data;
  },

  search: async (query: SearchSweetQuery): Promise<SweetsResponse> => {
    const params = new URLSearchParams();
    if (query.name) params.append('name', query.name);
    if (query.category) params.append('category', query.category);
    if (query.minPrice !== undefined) params.append('minPrice', query.minPrice.toString());
    if (query.maxPrice !== undefined) params.append('maxPrice', query.maxPrice.toString());

    const response = await api.get(`/sweets/search?${params.toString()}`);
    return response.data;
  },

  create: async (data: CreateSweetRequest, image?: File): Promise<SweetResponse> => {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('category', data.category);
    formData.append('price', data.price.toString());
    formData.append('quantity', data.quantity.toString());
    if (data.description) formData.append('description', data.description);
    if (image) formData.append('image', image);

    const response = await api.post('/sweets', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  update: async (id: string, data: UpdateSweetRequest, image?: File): Promise<SweetResponse> => {
    const formData = new FormData();
    if (data.name) formData.append('name', data.name);
    if (data.category) formData.append('category', data.category);
    if (data.price !== undefined) formData.append('price', data.price.toString());
    if (data.quantity !== undefined) formData.append('quantity', data.quantity.toString());
    if (data.description) formData.append('description', data.description);
    if (image) formData.append('image', image);

    const response = await api.put(`/sweets/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  delete: async (id: string): Promise<{ message: string }> => {
    const response = await api.delete(`/sweets/${id}`);
    return response.data;
  },

  purchase: async (id: string, data: PurchaseRequest): Promise<{ message: string }> => {
    const response = await api.post(`/sweets/${id}/purchase`, data);
    return response.data;
  },

  restock: async (id: string, data: RestockRequest): Promise<{ message: string }> => {
    const response = await api.post(`/sweets/${id}/restock`, data);
    return response.data;
  },
};

export default api;