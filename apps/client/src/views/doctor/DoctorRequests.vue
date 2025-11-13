<template>
  <div class="doctor-requests-container">
    <a-card>
      <template #title>
        <h2 class="text-2xl font-bold m-0">Examination Requests</h2>
      </template>
      <a-button type="primary" @click="showCreateRequestModal" class="mb-4">
        Create Request
      </a-button>
      <a-spin :spinning="loadingRequests">
        <a-table
          :columns="columns"
          :data-source="requests"
          :pagination="{ pageSize: 10 }"
          row-key="id"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'patient'">
              {{ record.patient?.firstName }} {{ record.patient?.lastName }}
            </template>
            <template v-else-if="column.key === 'status'">
              <a-tag :color="getStatusColor(record.status)">{{ record.status }}</a-tag>
            </template>
            <template v-else-if="column.key === 'actions'">
              <a-button
                v-if="record.status === 'pending' || record.status === 'accepted'"
                type="link"
                @click="createRecord(record)"
              >
                Create Record
              </a-button>
            </template>
          </template>
        </a-table>
      </a-spin>
    </a-card>

    <ExaminationRequestModal
      v-model:open="requestModalVisible"
      :patients="patients"
      @success="handleRequestSuccess"
    />

    <ExaminationRecordModal
      v-model:open="recordModalVisible"
      :request="selectedRequest"
      :patients="patients"
      @success="handleRecordSuccess"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { medicalExaminationApi } from '../../api/medical-examination';
import { message } from 'ant-design-vue';
import ExaminationRequestModal from '../../components/ExaminationRequestModal.vue';
import ExaminationRecordModal from '../../components/ExaminationRecordModal.vue';

const requests = ref([]);
const patients = ref([]);
const loadingRequests = ref(false);
const requestModalVisible = ref(false);
const recordModalVisible = ref(false);
const selectedRequest = ref(null);

const columns = [
  { title: 'Patient', key: 'patient' },
  { title: 'Reason', dataIndex: 'reason', key: 'reason' },
  { title: 'Status', key: 'status' },
  { title: 'Requested Date', dataIndex: 'requestedDate', key: 'requestedDate' },
  { title: 'Scheduled Date', dataIndex: 'scheduledDate', key: 'scheduledDate' },
  { title: 'Actions', key: 'actions' },
];

onMounted(async () => {
  await Promise.all([loadRequests(), loadPatients()]);
});

const loadRequests = async () => {
  loadingRequests.value = true;
  try {
    const response = await medicalExaminationApi.getDoctorRequests();
    requests.value = response.data;
  } catch (error) {
    message.error('Failed to load requests');
  } finally {
    loadingRequests.value = false;
  }
};

const loadPatients = async () => {
  try {
    const response = await medicalExaminationApi.getDoctorPatients();
    patients.value = response.data;
  } catch (error) {
    message.error('Failed to load patients');
  }
};

const showCreateRequestModal = () => {
  requestModalVisible.value = true;
};

const createRecord = (request: any) => {
  selectedRequest.value = request;
  recordModalVisible.value = true;
};

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    pending: 'orange',
    accepted: 'blue',
    rejected: 'red',
    completed: 'green',
  };
  return colors[status] || 'default';
};

const handleRequestSuccess = () => {
  requestModalVisible.value = false;
  loadRequests();
};

const handleRecordSuccess = () => {
  recordModalVisible.value = false;
  selectedRequest.value = null;
  loadRequests();
};
</script>

<style scoped>
.doctor-requests-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

