<template>
  <a-layout class="patient-portal-layout">
    <a-layout-sider v-model:collapsed="collapsed" :width="250" theme="light">
      <div class="logo" style="padding: 16px; text-align: center; font-weight: bold; border-bottom: 1px solid #f0f0f0;">
        <img class="w-40 h-40" src="../assets/images/logo.avif" alt="">
      </div>
      <a-menu
        v-model:selectedKeys="selectedKeys"
        mode="inline"
        theme="light"
        @click="handleMenuClick"
      >
        <a-menu-item key="patient-dashboard">
          <template #icon>
            <DashboardOutlined />
          </template>
          Dashboard
        </a-menu-item>
        <a-menu-item key="patient-profile">
          <template #icon>
            <UserOutlined />
          </template>
          Profil
        </a-menu-item>
        <a-menu-item key="patient-requests">
          <template #icon>
            <FileTextOutlined />
          </template>
          Tibbiy ko'riklar
        </a-menu-item>
        <a-menu-item key="patient-records">
          <template #icon>
            <BookOutlined />
          </template>
          Tibbiy qaydlar
        </a-menu-item>
        <a-menu-item key="patient-settings">
          <template #icon>
            <SettingOutlined />
          </template>
          Sozlamalar
        </a-menu-item>
      </a-menu>
    </a-layout-sider>
    <a-layout>
      <a-layout-header style="background: #fff; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #f0f0f0;">
        <a-button
          type="text"
          @click="collapsed = !collapsed"
          style="font-size: 16px; width: 64px; height: 64px;"
        >
          <MenuUnfoldOutlined v-if="collapsed" />
          <MenuFoldOutlined v-else />
        </a-button>
        <div style="display: flex; align-items: center; gap: 16px;">
          <a-avatar
            :size="32"
            :src="patientProfilePicture"
            style="margin-right: 8px;"
          >
            <template #icon><UserOutlined /></template>
          </a-avatar>
          <span>{{ patientProfile?.firstName }} {{ patientProfile?.lastName }}</span>
          <a-button type="primary" danger @click="handleLogout">Tizimdan chiqish</a-button>
        </div>
      </a-layout-header>
      <a-layout-content style="margin: 24px; padding: 24px; background: #fff; min-height: calc(100vh - 112px);">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import apiClient from '../api/client';
import { message } from 'ant-design-vue';
import {
  DashboardOutlined,
  UserOutlined,
  FileTextOutlined,
  BookOutlined,
  SettingOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
} from '@ant-design/icons-vue';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const collapsed = ref(false);
const selectedKeys = ref<string[]>([]);
const patientProfile = ref<any>(null);

// Map route names to menu keys
const routeToMenuKey: Record<string, string> = {
  'patient-dashboard': 'patient-dashboard',
  'patient-profile': 'patient-profile',
  'patient-requests': 'patient-requests',
  'patient-records': 'patient-records',
  'patient-settings': 'patient-settings',
};

watch(
  () => route.name,
  (name) => {
    if (name && routeToMenuKey[name as string]) {
      selectedKeys.value = [routeToMenuKey[name as string]];
    }
  },
  { immediate: true }
);

onMounted(async () => {
  await loadProfile();
});

const loadProfile = async () => {
  try {
    const response = await apiClient.get('/portal/patient/profile');
    patientProfile.value = response.data;
  } catch (error) {
    message.error('Failed to load profile');
  }
};

const handleMenuClick = ({ key }: { key: string }) => {
  router.push({ name: key });
};

const handleLogout = () => {
  authStore.logout();
};

const patientProfilePicture = computed(() => {
  if (patientProfile.value?.profilePicture) {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    return `${apiUrl}${patientProfile.value.profilePicture}`;
  }
  return null;
});
</script>

<style scoped>
.patient-portal-layout {
  min-height: 100vh;
}
</style>

