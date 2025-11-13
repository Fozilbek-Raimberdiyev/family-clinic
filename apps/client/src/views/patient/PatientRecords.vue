<template>
  <div class="patient-records-container">
    <a-card>
      <template #title>
        <h2 class="text-2xl font-bold m-0">Medical Records</h2>
      </template>
      <a-spin :spinning="loadingRecords">
        <a-table
          :columns="columns"
          :data-source="records"
          :pagination="{ pageSize: 10 }"
          row-key="id"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'doctor'">
              Dr. {{ record.doctor?.firstName }} {{ record.doctor?.lastName }}
            </template>
            <template v-else-if="column.key === 'diagnosis'">
              <a-tag color="red">{{ record.diagnosis }}</a-tag>
            </template>
            <template v-else-if="column.key === 'actions'">
              <a-button type="link" @click="viewRecord(record)">
                View Details
              </a-button>
            </template>
          </template>
        </a-table>
      </a-spin>
    </a-card>

    <a-modal
      v-model:open="recordDetailVisible"
      title="Medical Record Details"
      :footer="null"
      width="800px"
      destroy-on-close
    >
      <a-spin :spinning="recordDetailLoading">
        <template v-if="selectedRecord">
          <div style="text-align: center; margin-bottom: 24px;">
            <a-avatar
              :size="120"
              :src="doctorProfilePicture"
            >
              <template #icon><UserOutlined /></template>
            </a-avatar>
          </div>
          <a-descriptions title="Doctor Information" :column="2" bordered class="mb-4">
            <a-descriptions-item label="Doctor">
              Dr. {{ selectedRecord.doctor?.firstName }} {{ selectedRecord.doctor?.lastName }}
            </a-descriptions-item>
            <a-descriptions-item label="Examination Date">
              {{ formatDate(selectedRecord.examinationDate) }}
            </a-descriptions-item>
          </a-descriptions>

          <a-descriptions title="Medical Details" :column="1" bordered class="mb-4">
            <a-descriptions-item label="Diagnosis">
              {{ selectedRecord.diagnosis }}
            </a-descriptions-item>
            <a-descriptions-item label="Symptoms">
              {{ selectedRecord.symptoms || 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="Examination Notes">
              {{ selectedRecord.examinationNotes || 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="Treatment">
              {{ selectedRecord.treatment || 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="Prescriptions">
              {{ selectedRecord.prescriptions || 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="Recommendations">
              {{ selectedRecord.recommendations || 'N/A' }}
            </a-descriptions-item>
          </a-descriptions>

          <a-descriptions title="Vitals" :column="2" bordered>
            <a-descriptions-item label="Blood Pressure">
              {{ selectedRecord.bloodPressure || 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="Temperature">
              {{ selectedRecord.temperature ? `${selectedRecord.temperature} °C` : 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="Weight">
              {{ selectedRecord.weight ? `${selectedRecord.weight} kg` : 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="Height">
              {{ selectedRecord.height ? `${selectedRecord.height} cm` : 'N/A' }}
            </a-descriptions-item>
          </a-descriptions>
        </template>
      </a-spin>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { medicalExaminationApi } from '../../api/medical-examination';
import { message } from 'ant-design-vue';
import dayjs from 'dayjs';
import { UserOutlined } from '@ant-design/icons-vue';

const records = ref([]);
const loadingRecords = ref(false);
const recordDetailVisible = ref(false);
const recordDetailLoading = ref(false);
const selectedRecord = ref<any>(null);

const columns = [
  { title: 'Doctor', key: 'doctor' },
  { title: 'Diagnosis', key: 'diagnosis' },
  { title: 'Examination Date', dataIndex: 'examinationDate', key: 'examinationDate' },
  { title: 'Treatment', dataIndex: 'treatment', key: 'treatment' },
  { title: 'Actions', key: 'actions' },
];

onMounted(async () => {
  await loadRecords();
});

const loadRecords = async () => {
  loadingRecords.value = true;
  try {
    const response = await medicalExaminationApi.getPatientRecords();
    records.value = response.data;
  } catch (error) {
    message.error('Failed to load records');
  } finally {
    loadingRecords.value = false;
  }
};

const viewRecord = async (record: any) => {
  recordDetailVisible.value = true;
  recordDetailLoading.value = true;
  try {
    const response = await medicalExaminationApi.getRecordById(record.id);
    selectedRecord.value = response.data;
  } catch (error) {
    message.error('Failed to load record details');
    recordDetailVisible.value = false;
  } finally {
    recordDetailLoading.value = false;
  }
};

const formatDate = (date?: string) => {
  if (!date) return 'N/A';
  return dayjs(date).format('YYYY-MM-DD HH:mm');
};

const doctorProfilePicture = computed(() => {
  if (selectedRecord.value?.doctor?.profilePicture) {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    return `${apiUrl}${selectedRecord.value.doctor.profilePicture}`;
  }
  return null;
});
</script>

<style scoped>
.patient-records-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

