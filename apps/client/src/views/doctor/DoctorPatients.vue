<template>
  <div class="doctor-patients-container">
    <a-card>
      <template #title>
        <h2 class="text-2xl font-bold m-0">Be'morlar</h2>
      </template>
      <a-spin :spinning="loadingPatients">
        <a-table
          :columns="columns"
          :data-source="patients"
          :pagination="{ pageSize: 10 }"
          row-key="id"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'family'">
              {{ record.family?.name || 'N/A' }}
            </template>
            <template v-if="column.key === 'gender'">
              {{ record.gender ==='male' ? 'Erkak' : 'Ayol' }}
            </template>
            <template v-else-if="column.key === 'actions'">
              <a-button type="link" @click="viewPatient(record)">
                Ko'rish
              </a-button>
            </template>
          </template>
        </a-table>
      </a-spin>
    </a-card>

    <a-modal
      v-model:open="patientDetailVisible"
      title="Be'mor ma'lumotlari"
      :footer="null"
      width="700px"
      destroy-on-close
    >
      <template v-if="selectedPatient">
        <div style="text-align: center; margin-bottom: 24px;">
          <a-avatar
            :size="120"
            :src="selectedPatientProfilePicture"
          >
            <template #icon><UserOutlined /></template>
          </a-avatar>
        </div>
        <a-descriptions title="Shaxsiy ma'lumotlar" :column="2" bordered class="mb-4">
          <a-descriptions-item label="Ism sharifi">
            {{ selectedPatient.firstName }} {{ selectedPatient.lastName }}
          </a-descriptions-item>
          <!-- <a-descriptions-item label="Relationship">
            {{ selectedPatient.relationshipType || 'N/A' }}
          </a-descriptions-item> -->
          <a-descriptions-item label="Tug'ilgan sanasi">
            {{ formatDate(selectedPatient.dateOfBirth) }}
          </a-descriptions-item>
          <a-descriptions-item label="Jinsi">
            {{ selectedPatient.gender ==='male' ? 'Erkak' : 'Ayol' }}
          </a-descriptions-item>
        </a-descriptions>

        <a-descriptions title="Bog'lanish" :column="2" bordered class="mb-4">
          <a-descriptions-item label="Elektron pochta">
            {{ selectedPatient.email || 'N/A' }}
          </a-descriptions-item>
          <a-descriptions-item label="Telefon raqam">
            {{ selectedPatient.phoneNumber || 'N/A' }}
          </a-descriptions-item>
        </a-descriptions>

        <a-descriptions title="Oila ma'lumotlari" :column="1" bordered>
          <a-descriptions-item label="Oila">
            {{ selectedPatient.family?.name || 'N/A' }}
          </a-descriptions-item>
          <a-descriptions-item label="Oila a'zolari">
            <a-tag
              v-for="member in selectedPatient.family?.members || []"
              :key="member.id"
              class="mr-2"
            >
              {{ member.firstName }} {{ member.lastName }}
            </a-tag>
          </a-descriptions-item>
        </a-descriptions>
      </template>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { medicalExaminationApi } from '../../api/medical-examination';
import { message } from 'ant-design-vue';
import dayjs from 'dayjs';
import { UserOutlined } from '@ant-design/icons-vue';

const patients = ref([]);
const loadingPatients = ref(false);
const patientDetailVisible = ref(false);
const selectedPatient = ref<any>(null);

const columns = [
  { title: 'Ismi', dataIndex: 'firstName', key: 'firstName' },
  { title: 'Familiyasi', dataIndex: 'lastName', key: 'lastName' },
  { title: "Tug'ilgan sanasi", dataIndex: 'dateOfBirth', key: 'dateOfBirth' },
  { title: 'Jinsi', dataIndex: 'gender', key: 'gender' },
  { title: 'Oila', key: 'family' },
  { title: 'Harakatlar', key: 'actions' },
];

onMounted(async () => {
  await loadPatients();
});

const loadPatients = async () => {
  loadingPatients.value = true;
  try {
    const response = await medicalExaminationApi.getDoctorPatients();
    patients.value = response.data;
  } catch (error) {
    message.error('Failed to load patients');
  } finally {
    loadingPatients.value = false;
  }
};

const viewPatient = (patient: any) => {
  selectedPatient.value = {
    ...patient,
    family: patient.family,
  };
  patientDetailVisible.value = true;
};

const formatDate = (date?: string) => {
  if (!date) return 'N/A';
  return dayjs(date).format('YYYY-MM-DD');
};

const selectedPatientProfilePicture = computed(() => {
  if (selectedPatient.value?.profilePicture) {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    return `${apiUrl}${selectedPatient.value.profilePicture}`;
  }
  return null;
});
</script>

<style scoped>
.doctor-patients-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

