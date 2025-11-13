<template>
  <a-config-provider :theme="themeConfig">
    <a-layout class="min-h-screen" v-if="authStore.isAuthenticated && !isPortalRoute">
      <a-layout-header class="bg-white shadow-sm px-6">
        <div class="flex items-center justify-between h-full">
          <div class="flex items-center gap-4">
            <h1 class="text-xl font-bold text-blue-600 m-0">Family Polyclinic</h1>
            <a-tag :color="getRoleColor(authStore.userRole)">
              {{ authStore.userRole?.toUpperCase() }}
            </a-tag>
          </div>
          <div class="flex items-center gap-4">
            <a-menu
              mode="horizontal"
              :selected-keys="[currentRoute]"
              :items="menuItems"
              class="border-0"
              @click="handleMenuClick"
            />
            <a-button @click="handleLogout">Logout</a-button>
          </div>
        </div>
      </a-layout-header>
      <a-layout-content class="p-6">
        <router-view />
      </a-layout-content>
    </a-layout>
    <router-view v-else-if="authStore.isAuthenticated && isPortalRoute" />
    <router-view v-else />
  </a-config-provider>
</template>

<script setup lang="ts">
import { computed, h } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from './stores/auth';
import type { MenuProps } from 'ant-design-vue';
import { HomeOutlined, TeamOutlined, UserOutlined, MedicineBoxOutlined, DashboardOutlined } from '@ant-design/icons-vue';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const themeConfig = {
  token: {
    colorPrimary: '#1890ff',
  },
};

const currentRoute = computed(() => route.name);

const isPortalRoute = computed(() => {
  return route.path.startsWith('/portal/doctor') || route.path.startsWith('/portal/patient') || route.path.startsWith('/portal/admin');
});

const menuItems = computed(() => {
  const items: any[] = [];
  
  if (authStore.isAdmin) {
    items.push(
      { key: 'admin-portal', icon: () => h(DashboardOutlined), label: 'Admin Portal' },
      { key: 'admin-dashboard', icon: () => h(DashboardOutlined), label: 'Dashboard' },
      { key: 'admin-users', icon: () => h(UserOutlined), label: 'Manage Users' },
      { key: 'families', icon: () => h(TeamOutlined), label: 'Families' },
      { key: 'users', icon: () => h(UserOutlined), label: 'Users' },
      { key: 'doctors', icon: () => h(MedicineBoxOutlined), label: 'Doctors' },
    );
  } else if (authStore.isDoctor) {
    items.push(
      { key: 'doctor-dashboard', icon: () => h(DashboardOutlined), label: 'My Portal' },
    );
  } else if (authStore.isPatient) {
    items.push(
      { key: 'patient-dashboard', icon: () => h(DashboardOutlined), label: 'My Portal' },
    );
  } else {
    items.push(
      { key: 'home', icon: () => h(HomeOutlined), label: 'Home' },
      { key: 'families', icon: () => h(TeamOutlined), label: 'Families' },
      { key: 'users', icon: () => h(UserOutlined), label: 'Users' },
      { key: 'doctors', icon: () => h(MedicineBoxOutlined), label: 'Doctors' },
    );
  }
  
  return items;
});

const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
  router.push({ name: key as string });
};

const handleLogout = () => {
  authStore.logout();
};

const getRoleColor = (role: string) => {
  const colors: Record<string, string> = {
    admin: 'red',
    doctor: 'blue',
    patient: 'green',
  };
  return colors[role] || 'default';
};
</script>

