import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { authApi, type LoginDto, type RegisterDto } from '../api/auth';
import router from '../router';

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'));
  const user = ref<any | null>(null);
  const loading = ref(false);

  const isAuthenticated = computed(() => !!token.value);
  const userRole = computed(() => user.value?.role);
  const isAdmin = computed(() => userRole.value === 'admin');
  const isDoctor = computed(() => userRole.value === 'doctor');
  const isPatient = computed(() => userRole.value === 'patient');

  const setAuth = (authToken: string, userData: any) => {
    token.value = authToken;
    user.value = userData;
    localStorage.setItem('token', authToken);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const clearAuth = () => {
    token.value = null;
    user.value = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const login = async (loginDto: LoginDto) => {
    loading.value = true;
    try {
      const response = await authApi.login(loginDto);
      setAuth(response.data.access_token, response.data.user);
      return response.data;
    } catch (error: any) {
      throw error;
    } finally {
      loading.value = false;
    }
  };

  // Register is now admin-only, removed from public API

  const logout = () => {
    clearAuth();
    router.push('/login');
  };

  const checkAuth = async () => {
    if (!token.value) return false;
    
    try {
      const response = await authApi.getMe();
      user.value = response.data;
      return true;
    } catch (error) {
      clearAuth();
      return false;
    }
  };

  // Initialize from localStorage
  const initAuth = async () => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (storedToken && storedUser) {
      token.value = storedToken;
      user.value = JSON.parse(storedUser);
      // Refresh user data from server to get latest profile picture
      try {
        const response = await authApi.getMe();
        if (response.data) {
          user.value = response.data;
          localStorage.setItem('user', JSON.stringify(response.data));
        }
      } catch (error) {
        // If refresh fails, keep stored user data
        console.warn('Failed to refresh user data:', error);
      }
    }
  };

  return {
    token,
    user,
    loading,
    isAuthenticated,
    userRole,
    isAdmin,
    isDoctor,
    isPatient,
    login,
    logout,
    checkAuth,
    initAuth,
    setAuth,
    clearAuth,
  };
});

