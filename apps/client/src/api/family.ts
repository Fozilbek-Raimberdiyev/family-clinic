import apiClient from './client';

// Forward declarations
export interface Doctor {
  id: string;
  firstName: string;
  lastName: string;
  specialization: string;
  licenseNumber: string;
  phoneNumber?: string;
  email?: string;
  address?: string;
  bio?: string;
  families?: Family[];
  createdAt: string;
  updatedAt: string;
}

export interface Family {
  id: string;
  name: string;
  phoneNumber?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  members?: User[];
  doctors?: Doctor[];
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  nationalId: string;
  phoneNumber?: string;
  email?: string;
  address?: string;
  relationshipType: 'head' | 'spouse' | 'child' | 'parent' | 'sibling' | 'other';
  medicalHistory?: string;
  allergies?: string;
  medications?: string;
  familyId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateFamilyDto {
  name: string;
  phoneNumber?: string;
  address?: string;
  city?: string;
  postalCode?: string;
}

export interface UpdateFamilyDto extends Partial<CreateFamilyDto> {}

export const familyApi = {
  getAll: () => apiClient.get<Family[]>('/families'),
  getById: (id: string) => apiClient.get<Family>(`/families/${id}`),
  create: (data: CreateFamilyDto) => apiClient.post<Family>('/families', data),
  update: (id: string, data: UpdateFamilyDto) =>
    apiClient.patch<Family>(`/families/${id}`, data),
  delete: (id: string) => apiClient.delete(`/families/${id}`),
  assignDoctor: (id: string, doctorId: string) =>
    apiClient.post<Family>(`/families/${id}/doctors`, { doctorId }),
  removeDoctor: (id: string, doctorId: string) =>
    apiClient.delete(`/families/${id}/doctors/${doctorId}`),
};

export const userApi = {
  getAll: (familyId?: string) =>
    apiClient.get<User[]>(`/users${familyId ? `?familyId=${familyId}` : ''}`),
  getById: (id: string) => apiClient.get<User>(`/users/${id}`),
  create: (data: any) => apiClient.post<User>('/users', data),
  update: (id: string, data: any) =>
    apiClient.patch<User>(`/users/${id}`, data),
  delete: (id: string) => apiClient.delete(`/users/${id}`),
};

export interface CreateDoctorDto {
  firstName: string;
  lastName: string;
  specialization: string;
  licenseNumber: string;
  phoneNumber?: string;
  email?: string;
  address?: string;
  bio?: string;
}

export interface UpdateDoctorDto extends Partial<CreateDoctorDto> {}

export const doctorApi = {
  getAll: () => apiClient.get<Doctor[]>('/doctors'),
  getById: (id: string) => apiClient.get<Doctor>(`/doctors/${id}`),
  create: (data: CreateDoctorDto) => apiClient.post<Doctor>('/doctors', data),
  update: (id: string, data: UpdateDoctorDto) =>
    apiClient.patch<Doctor>(`/doctors/${id}`, data),
  delete: (id: string) => apiClient.delete(`/doctors/${id}`),
  getFamilies: (id: string) => apiClient.get<Family[]>(`/doctors/${id}/families`),
  assignToFamily: (id: string, familyId: string) =>
    apiClient.post<Doctor>(`/doctors/${id}/families`, { familyId }),
  removeFromFamily: (id: string, familyId: string) =>
    apiClient.delete(`/doctors/${id}/families/${familyId}`),
};

