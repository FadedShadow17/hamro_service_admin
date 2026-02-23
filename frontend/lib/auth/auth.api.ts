import { http, HttpError } from '@/lib/api/http';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface Admin {
  username: string;
  email: string;
  role: 'admin';
}

export interface AuthResponse {
  message: string;
  admin: Admin;
}

export async function login(data: LoginRequest): Promise<AuthResponse> {
  try {
    return await http<AuthResponse>('/api/admin/login', {
      method: 'POST',
      body: data,
    });
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }
    throw new HttpError(500, 'Login failed');
  }
}

export async function logout(): Promise<{ message: string }> {
  try {
    return await http<{ message: string }>('/api/admin/logout', {
      method: 'POST',
    });
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }
    throw new HttpError(500, 'Logout failed');
  }
}
