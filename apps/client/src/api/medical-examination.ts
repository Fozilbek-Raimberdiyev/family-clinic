import apiClient from './client';

export interface MedicalExaminationRequest {
  id: string;
  doctorId: string;
  patientId: string;
  reason?: string;
  notes?: string;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  requestedDate?: string;
  scheduledDate?: string;
  doctor?: any;
  patient?: any;
  createdAt: string;
  updatedAt: string;
}

export interface MedicalExaminationRecord {
  id: string;
  doctorId: string;
  patientId: string;
  requestId?: string;
  diagnosis: string;
  symptoms?: string;
  examinationNotes?: string;
  treatment?: string;
  prescriptions?: string;
  recommendations?: string;
  examinationDate: string;
  bloodPressure?: string;
  temperature?: number;
  weight?: number;
  height?: number;
  doctor?: any;
  patient?: any;
  request?: any;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExaminationRequestDto {
  patientId: string;
  reason?: string;
  notes?: string;
  requestedDate?: string;
  scheduledDate?: string;
}

export interface CreateExaminationRecordDto {
  patientId: string;
  requestId?: string;
  diagnosis: string;
  symptoms?: string;
  examinationNotes?: string;
  treatment?: string;
  prescriptions?: string;
  recommendations?: string;
  examinationDate: string;
  bloodPressure?: string;
  temperature?: number;
  weight?: number;
  height?: number;
}

export const medicalExaminationApi = {
  createRequest: (data: CreateExaminationRequestDto) =>
    apiClient.post<MedicalExaminationRequest>('/medical-examination/requests', data),
  getDoctorRequests: () =>
    apiClient.get<MedicalExaminationRequest[]>('/medical-examination/requests/doctor'),
  getPatientRequests: () =>
    apiClient.get<MedicalExaminationRequest[]>('/medical-examination/requests/patient'),
  updateRequest: (id: string, data: any) =>
    apiClient.patch<MedicalExaminationRequest>(`/medical-examination/requests/${id}`, data),
  createRecord: (data: CreateExaminationRecordDto) =>
    apiClient.post<MedicalExaminationRecord>('/medical-examination/records', data),
  getDoctorRecords: () =>
    apiClient.get<MedicalExaminationRecord[]>('/medical-examination/records/doctor'),
  getPatientRecords: () =>
    apiClient.get<MedicalExaminationRecord[]>('/medical-examination/records/patient'),
  getRecordById: (id: string) =>
    apiClient.get<MedicalExaminationRecord>(`/medical-examination/records/${id}`),
  getDoctorPatients: () =>
    apiClient.get('/portal/doctor/patients'),
  getDoctorFamilies: () =>
    apiClient.get('/portal/doctor/families'),
  getDoctorStats: () =>
    apiClient.get('/medical-examination/stats/doctor'),
  getPatientStats: () =>
    apiClient.get('/medical-examination/stats/patient'),
};

