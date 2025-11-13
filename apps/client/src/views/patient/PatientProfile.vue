<template>
  <div class="patient-profile-container">
    <a-row :gutter="[16, 16]">
      <a-col :xs="24" :md="12">
        <a-card title="My Information">
          <a-spin :spinning="loading">
            <div style="text-align: center; margin-bottom: 24px;" v-if="patientProfile">
              <a-avatar
                :size="120"
                :src="profilePictureUrl"
              >
                <template #icon><UserOutlined /></template>
              </a-avatar>
            </div>
            <a-descriptions :column="1" bordered v-if="patientProfile">
              <a-descriptions-item label="Name">
                {{ patientProfile.firstName }} {{ patientProfile.lastName }}
              </a-descriptions-item>
              <a-descriptions-item label="Date of Birth">
                {{ patientProfile.dateOfBirth }}
              </a-descriptions-item>
              <a-descriptions-item label="Gender">
                {{ patientProfile.gender }}
              </a-descriptions-item>
              <a-descriptions-item label="National ID">
                {{ patientProfile.nationalId }}
              </a-descriptions-item>
              <a-descriptions-item label="Phone">
                {{ patientProfile.phoneNumber || 'N/A' }}
              </a-descriptions-item>
              <a-descriptions-item label="Email">
                {{ patientProfile.email || 'N/A' }}
              </a-descriptions-item>
            </a-descriptions>
          </a-spin>
        </a-card>
      </a-col>

      <a-col :xs="24" :md="12">
        <a-card title="Family Information" v-if="patientProfile?.family">
          <a-descriptions :column="1" bordered>
            <a-descriptions-item label="Family Name">
              {{ patientProfile.family.name }}
            </a-descriptions-item>
            <a-descriptions-item label="Phone">
              {{ patientProfile.family.phoneNumber || 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="Address">
              {{ patientProfile.family.address || 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="City">
              {{ patientProfile.family.city || 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="Assigned Doctors">
              <a-tag v-for="doctor in patientProfile.family.doctors" :key="doctor.id" class="mr-2">
                Dr. {{ doctor.firstName }} {{ doctor.lastName }}
              </a-tag>
            </a-descriptions-item>
          </a-descriptions>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import apiClient from '../../api/client';
import { message } from 'ant-design-vue';
import { UserOutlined } from '@ant-design/icons-vue';
import { useAuthStore } from '../../stores/auth';

const authStore = useAuthStore();

const patientProfile = ref<any>(null);
const loading = ref(false);

const profilePictureUrl = computed(() => {
  if (patientProfile.value?.profilePicture) {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    return `${apiUrl}${patientProfile.value.profilePicture}`;
  }
  return null;
});

onMounted(async () => {
  await loadProfile();
});

const loadProfile = async () => {
  loading.value = true;
  try {
    const response = await apiClient.get('/portal/patient/profile');
    patientProfile.value = response.data;
  } catch (error) {
    message.error('Failed to load profile');
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.patient-profile-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

