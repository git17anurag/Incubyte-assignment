export interface User {
  id: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;
}

export interface Sweet {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  description?: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends AuthRequest {
  role?: 'user' | 'admin';
}

export interface AuthResponse {
  token: string;
  user: User;
  message: string;
}

export interface CreateSweetRequest {
  name: string;
  category: string;
  price: number;
  quantity: number;
  description?: string;
  imageUrl?: string;
}

export interface UpdateSweetRequest {
  name?: string;
  category?: string;
  price?: number;
  quantity?: number;
  description?: string;
  imageUrl?: string;
}

export interface SearchSweetQuery {
  name?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface ApiResponse<T> {
  message?: string;
  error?: string;
  errors?: Array<{ msg: string; param: string }>;
  data?: T;
}

export interface SweetsResponse {
  sweets: Sweet[];
}

export interface SweetResponse {
  sweet: Sweet;
  message?: string;
}

export interface PurchaseRequest {
  quantity: number;
}

export interface RestockRequest {
  quantity: number;
}