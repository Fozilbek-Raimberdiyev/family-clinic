<template>
  <div class="admin-portal-container">
    <a-card class="mb-6">
      <template #title>
        <!-- <h2 class="text-2xl font-bold m-0">Admin Portal</h2> -->
      </template>
      <p class="text-gray-600">Tizim boshqaruv sahifasi</p>
    </a-card>

    <a-row :gutter="[16, 16]" class="mb-6">
      <a-col :xs="24" :sm="8">
        <a-statistic title="Jami oilalar" :value="stats.families" />
      </a-col>
      <a-col :xs="24" :sm="8">
        <a-statistic title="Jami be'morlar" :value="stats.users" />
      </a-col>
      <a-col :xs="24" :sm="8">
        <a-statistic title="Jami shifokorlar" :value="stats.doctors" />
      </a-col>
    </a-row>

    <a-row :gutter="[16, 16]">
      <a-col :xs="24" :md="12">
        <a-card title="Tezkor boshlash" class="mb-4">
          <a-space direction="vertical" style="width: 100%">
            <a-button type="primary" block @click="$router.push({ name: 'admin-dashboard' })">
             Dashboard ko'rish
            </a-button>
            <a-button type="primary" block @click="$router.push({ name: 'admin-users' })">
              Be'morlar & Shifokorlar boshqarish
            </a-button>
            <a-button type="primary" block @click="$router.push({ name: 'families' })">
             Oilalarni boshqarish
            </a-button>
            <a-button type="primary" block @click="$router.push({ name: 'users' })">
              Barcha be'morlarni ko'rish
            </a-button>
            <a-button type="primary" block @click="$router.push({ name: 'doctors' })">
             Barcha shifokorlarni ko'rish
            </a-button>
          </a-space>
        </a-card>
      </a-col>

      <a-col :xs="24" :md="12">
        <a-card title="Foydalanuvchi ma'lumoti" class="mb-4">
          <a-descriptions :column="1" bordered>
            <a-descriptions-item label="Rol">
              <a-tag color="red">ADMIN</a-tag>
            </a-descriptions-item>
            <a-descriptions-item label="Elektron pochta">
              {{ authStore.user?.email }}
            </a-descriptions-item>
            <a-descriptions-item label="Boshqarish huquqi">
              To'liq boshqarish
            </a-descriptions-item>
          </a-descriptions>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import apiClient from '../api/client';
import { message } from 'ant-design-vue';

const authStore = useAuthStore();

const stats = ref({
  families: 0,
  users: 0,
  doctors: 0,
});

onMounted(async () => {
  await loadStats();
});

const loadStats = async () => {
  try {
    const response = await apiClient.get('/portal/admin/stats');
    stats.value = response.data;
  } catch (error) {
    message.error('Failed to load statistics');
  }
};
</script>

<style scoped>
.admin-portal-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

