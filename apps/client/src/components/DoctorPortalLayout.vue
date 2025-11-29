<template>
  <a-layout class="doctor-portal-layout">
    <a-layout-sider v-model:collapsed="collapsed" :width="250" theme="light">
      <div class="logo" style="padding: 16px; text-align: center; font-weight: bold; border-bottom: 1px solid #f0f0f0;">
       <img src="../assets/images/logo.avif" class="w-40 h-40" alt="">
      </div>
      <a-menu
        v-model:selectedKeys="selectedKeys"
        mode="inline"
        theme="light"
        @click="handleMenuClick"
      >
        <a-menu-item key="doctor-dashboard">
          <template #icon>
            <DashboardOutlined />
          </template>
          Dashboard
        </a-menu-item>
        <a-menu-item key="doctor-patients">
          <template #icon>
            <TeamOutlined />
          </template>
          Be'morlar
        </a-menu-item>
        <a-menu-item key="doctor-families">
          <template #icon>
            <TeamOutlined />
          </template>
          Oilalar
        </a-menu-item>
        <a-menu-item key="doctor-requests">
          <template #icon>
            <FileTextOutlined />
          </template>
          Tibbiy ko'rik so'rovlari
        </a-menu-item>
        <a-menu-item key="doctor-records">
          <template #icon>
            <BookOutlined />
          </template>
          Tibbiy ko'rik qaydlari
        </a-menu-item>
        <a-menu-item key="doctor-settings">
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
            :src="doctorProfilePicture"
            style="margin-right: 8px;"
          >
            <template #icon><UserOutlined /></template>
          </a-avatar>
          <span>Dr. {{ authStore.user?.doctor?.firstName }} {{ authStore.user?.doctor?.lastName }}</span>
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
import { ref, watch, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import {
  DashboardOutlined,
  TeamOutlined,
  FileTextOutlined,
  BookOutlined,
  SettingOutlined,
  UserOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
} from '@ant-design/icons-vue';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const collapsed = ref(false);
const selectedKeys = ref<string[]>([]);

// Map route names to menu keys
const routeToMenuKey: Record<string, string> = {
  'doctor-dashboard': 'doctor-dashboard',
  'doctor-patients': 'doctor-patients',
  'doctor-families': 'doctor-families',
  'doctor-requests': 'doctor-requests',
  'doctor-records': 'doctor-records',
  'doctor-settings': 'doctor-settings',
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

const handleMenuClick = ({ key }: { key: string }) => {
  router.push({ name: key });
};

const handleLogout = () => {
  authStore.logout();
};

const doctorProfilePicture = computed(() => {
  if (authStore.user?.doctor?.profilePicture) {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    return `${apiUrl}${authStore.user.doctor.profilePicture}`;
  }
  return null;
});
</script>

<style scoped>
.doctor-portal-layout {
  min-height: 100vh;
}
</style>

