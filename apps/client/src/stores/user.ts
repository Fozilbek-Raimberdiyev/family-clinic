import { defineStore } from 'pinia';
import { ref } from 'vue';
import { userApi, type User } from '../api/family';

export const useUserStore = defineStore('user', () => {
  const users = ref<User[]>([]);
  const currentUser = ref<User | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchUsers = async (familyId?: string) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await userApi.getAll(familyId);
      users.value = response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch users';
    } finally {
      loading.value = false;
    }
  };

  const fetchUserById = async (id: string) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await userApi.getById(id);
      currentUser.value = response.data;
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch user';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const createUser = async (data: any) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await userApi.create(data);
      users.value.push(response.data);
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to create user';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateUser = async (id: string, data: any) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await userApi.update(id, data);
      const index = users.value.findIndex((u) => u.id === id);
      if (index !== -1) {
        users.value[index] = response.data;
      }
      if (currentUser.value?.id === id) {
        currentUser.value = response.data;
      }
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to update user';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteUser = async (id: string) => {
    loading.value = true;
    error.value = null;
    try {
      await userApi.delete(id);
      users.value = users.value.filter((u) => u.id !== id);
      if (currentUser.value?.id === id) {
        currentUser.value = null;
      }
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to delete user';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    users,
    currentUser,
    loading,
    error,
    fetchUsers,
    fetchUserById,
    createUser,
    updateUser,
    deleteUser,
  };
});

