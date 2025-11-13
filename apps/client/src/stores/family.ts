import { defineStore } from 'pinia';
import { ref } from 'vue';
import { familyApi, userApi, type Family, type User, type Doctor } from '../api/family';

export const useFamilyStore = defineStore('family', () => {
  const families = ref<Family[]>([]);
  const currentFamily = ref<Family | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchFamilies = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await familyApi.getAll();
      families.value = response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch families';
    } finally {
      loading.value = false;
    }
  };

  const fetchFamilyById = async (id: string) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await familyApi.getById(id);
      currentFamily.value = response.data;
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch family';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const createFamily = async (data: any) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await familyApi.create(data);
      families.value.push(response.data);
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to create family';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateFamily = async (id: string, data: any) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await familyApi.update(id, data);
      const index = families.value.findIndex((f) => f.id === id);
      if (index !== -1) {
        families.value[index] = response.data;
      }
      if (currentFamily.value?.id === id) {
        currentFamily.value = response.data;
      }
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to update family';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteFamily = async (id: string) => {
    loading.value = true;
    error.value = null;
    try {
      await familyApi.delete(id);
      families.value = families.value.filter((f) => f.id !== id);
      if (currentFamily.value?.id === id) {
        currentFamily.value = null;
      }
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to delete family';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const fetchFamilyMembers = async (familyId: string) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await userApi.getAll(familyId);
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch members';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    families,
    currentFamily,
    loading,
    error,
    fetchFamilies,
    fetchFamilyById,
    createFamily,
    updateFamily,
    deleteFamily,
    fetchFamilyMembers,
  };
});

