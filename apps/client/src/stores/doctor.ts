import { defineStore } from 'pinia';
import { ref } from 'vue';
import { doctorApi, type Doctor, type CreateDoctorDto, type UpdateDoctorDto } from '../api/family';

export const useDoctorStore = defineStore('doctor', () => {
  const doctors = ref<Doctor[]>([]);
  const currentDoctor = ref<Doctor | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchDoctors = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await doctorApi.getAll();
      doctors.value = response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch doctors';
    } finally {
      loading.value = false;
    }
  };

  const fetchDoctorById = async (id: string) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await doctorApi.getById(id);
      currentDoctor.value = response.data;
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch doctor';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const createDoctor = async (data: CreateDoctorDto) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await doctorApi.create(data);
      doctors.value.push(response.data);
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to create doctor';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateDoctor = async (id: string, data: UpdateDoctorDto) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await doctorApi.update(id, data);
      const index = doctors.value.findIndex((d) => d.id === id);
      if (index !== -1) {
        doctors.value[index] = response.data;
      }
      if (currentDoctor.value?.id === id) {
        currentDoctor.value = response.data;
      }
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to update doctor';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteDoctor = async (id: string) => {
    loading.value = true;
    error.value = null;
    try {
      await doctorApi.delete(id);
      doctors.value = doctors.value.filter((d) => d.id !== id);
      if (currentDoctor.value?.id === id) {
        currentDoctor.value = null;
      }
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to delete doctor';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const assignToFamily = async (doctorId: string, familyId: string) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await doctorApi.assignToFamily(doctorId, familyId);
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to assign doctor to family';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const removeFromFamily = async (doctorId: string, familyId: string) => {
    loading.value = true;
    error.value = null;
    try {
      await doctorApi.removeFromFamily(doctorId, familyId);
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to remove doctor from family';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    doctors,
    currentDoctor,
    loading,
    error,
    fetchDoctors,
    fetchDoctorById,
    createDoctor,
    updateDoctor,
    deleteDoctor,
    assignToFamily,
    removeFromFamily,
  };
});

