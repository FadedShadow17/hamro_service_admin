import { http } from './http';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export interface Provider {
  id: string;
  userId: string;
  name: string;
  email: string;
  verificationStatus: string;
  createdAt: string;
}

export interface Report {
  id: string;
  name: string;
  email: string;
  message: string;
  subject: string;
  category: string;
  status: string;
  createdAt: string;
}

export interface Verification {
  id: string;
  providerId: string;
  userId: string;
  providerName: string;
  email: string;
  citizenshipNumber?: string;
  serviceRole?: string;
  verificationStatus: string;
  documents: {
    citizenshipFront?: string;
    citizenshipBack?: string;
    profileImage?: string;
    selfieImage?: string;
  };
  createdAt: string;
}

export async function getUsers(): Promise<{ users: User[] }> {
  return http<{ users: User[] }>('/api/admin/users');
}

export async function getProviders(): Promise<{ providers: Provider[] }> {
  return http<{ providers: Provider[] }>('/api/admin/providers');
}

export async function getReports(): Promise<{ reports: Report[] }> {
  return http<{ reports: Report[] }>('/api/admin/reports');
}

export async function getVerifications(): Promise<{ verifications: Verification[] }> {
  return http<{ verifications: Verification[] }>('/api/admin/verifications');
}

export async function approveVerification(providerId: string): Promise<{ message: string; provider: { id: string; verificationStatus: string } }> {
  return http<{ message: string; provider: { id: string; verificationStatus: string } }>(`/api/admin/verify/${providerId}`, {
    method: 'PATCH',
  });
}
