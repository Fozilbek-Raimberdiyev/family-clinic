<template>
  <div class="doctor-patients-container">
    <a-card>
      <template #title>
        <h2 class="text-2xl font-bold m-0">My Patients</h2>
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
            <template v-else-if="column.key === 'actions'">
              <a-button type="link" @click="viewPatient(record)">
                View Details
              </a-button>
            </template>
          </template>
        </a-table>
      </a-spin>
    </a-card>

    <a-modal
      v-model:open="patientDetailVisible"
      title="Patient Details"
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
        <a-descriptions title="Personal Information" :column="2" bordered class="mb-4">
          <a-descriptions-item label="Name">
            {{ selectedPatient.firstName }} {{ selectedPatient.lastName }}
          </a-descriptions-item>
          <a-descriptions-item label="Relationship">
            {{ selectedPatient.relationshipType || 'N/A' }}
          </a-descriptions-item>
          <a-descriptions-item label="Date of Birth">
            {{ formatDate(selectedPatient.dateOfBirth) }}
          </a-descriptions-item>
          <a-descriptions-item label="Gender">
            {{ selectedPatient.gender }}
          </a-descriptions-item>
        </a-descriptions>

        <a-descriptions title="Contact" :column="2" bordered class="mb-4">
          <a-descriptions-item label="Email">
            {{ selectedPatient.email || 'N/A' }}
          </a-descriptions-item>
          <a-descriptions-item label="Phone">
            {{ selectedPatient.phoneNumber || 'N/A' }}
          </a-descriptions-item>
        </a-descriptions>

        <a-descriptions title="Family Information" :column="1" bordered>
          <a-descriptions-item label="Family">
            {{ selectedPatient.family?.name || 'N/A' }}
          </a-descriptions-item>
          <a-descriptions-item label="Family Members">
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
  { title: 'First Name', dataIndex: 'firstName', key: 'firstName' },
  { title: 'Last Name', dataIndex: 'lastName', key: 'lastName' },
  { title: 'Date of Birth', dataIndex: 'dateOfBirth', key: 'dateOfBirth' },
  { title: 'Gender', dataIndex: 'gender', key: 'gender' },
  { title: 'Family', key: 'family' },
  { title: 'Actions', key: 'actions' },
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

