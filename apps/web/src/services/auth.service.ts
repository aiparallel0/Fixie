import api from './api';
import { User } from '../types';

export interface LoginCredentials { email: string; password: string; }
export interface RegisterData { email: string; password: string; firstName: string; lastName: string; phone?: string; role?: string; }
export interface AuthResponse { accessToken: string; refreshToken: string; expiresIn: number; user: User; }

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const { data } = await api.post<{ data: AuthResponse }>('/auth/login', credentials);
    return data.data;
  },

  async register(registerData: RegisterData): Promise<AuthResponse> {
    const { data } = await api.post<{ data: AuthResponse }>('/auth/register', registerData);
    return data.data;
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout');
  },

  async getMe(): Promise<User> {
    const { data } = await api.get<{ data: User }>('/users/me');
    return data.data;
  },
};
