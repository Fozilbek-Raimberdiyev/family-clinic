import apiClient from './client';

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  email: string;
  password: string;
  role: 'admin' | 'doctor' | 'patient';
  userId?: string;
  doctorId?: string;
}

export interface AuthResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    role: string;
    userId?: string;
    doctorId?: string;
    user?: any;
    doctor?: any;
  };
}

export const authApi = {
  login: (data: LoginDto) => apiClient.post<AuthResponse>('/auth/login', data),
  getMe: () => apiClient.get('/auth/me'),
  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    apiClient.patch('/auth/change-password', data),
  changeEmail: (data: { newEmail: string; password: string }) =>
    apiClient.patch('/auth/change-email', data),
};

export const adminApi = {
  createUser: (data: any) => apiClient.post('/admin/users', data),
  attachPatientToDoctor: (data: { patientId: string; doctorId: string }) =>
    apiClient.post('/admin/attach-patient-doctor', data),
  attachFamilyToDoctor: (data: { familyId: string; doctorId: string }) =>
    apiClient.post('/admin/attach-family-doctor', data),
  getAllUsers: () => apiClient.get('/admin/users'),
};

