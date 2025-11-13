import apiClient from './client';

export interface Nation {
  id: string;
  name: string;
  code?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Specialization {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateNationDto {
  name: string;
  code?: string;
  description?: string;
}

export interface UpdateNationDto {
  name?: string;
  code?: string;
  description?: string;
}

export interface CreateSpecializationDto {
  name: string;
  description?: string;
}

export interface UpdateSpecializationDto {
  name?: string;
  description?: string;
}

export const referenceApi = {
  // Nations
  getNations: () => apiClient.get<Nation[]>('/reference/nations'),
  getNation: (id: string) => apiClient.get<Nation>(`/reference/nations/${id}`),
  createNation: (data: CreateNationDto) => apiClient.post<Nation>('/reference/nations', data),
  updateNation: (id: string, data: UpdateNationDto) => apiClient.patch<Nation>(`/reference/nations/${id}`, data),
  deleteNation: (id: string) => apiClient.delete(`/reference/nations/${id}`),

  // Specializations
  getSpecializations: () => apiClient.get<Specialization[]>('/reference/specializations'),
  getSpecialization: (id: string) => apiClient.get<Specialization>(`/reference/specializations/${id}`),
  createSpecialization: (data: CreateSpecializationDto) => apiClient.post<Specialization>('/reference/specializations', data),
  updateSpecialization: (id: string, data: UpdateSpecializationDto) => apiClient.patch<Specialization>(`/reference/specializations/${id}`, data),
  deleteSpecialization: (id: string) => apiClient.delete(`/reference/specializations/${id}`),
};

