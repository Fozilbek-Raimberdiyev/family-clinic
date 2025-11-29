<template>
  <div class="patient-requests-container">
    <a-card>
      <template #title>
        <h2 class="text-2xl font-bold m-0">Tibbiy ko'rik so'rovlari</h2>
      </template>
      <a-spin :spinning="loadingRequests">
        <a-table
          :columns="columns"
          :data-source="requests"
          :pagination="{ pageSize: 10 }"
          row-key="id"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'doctor'">
              Dr. {{ record.doctor?.firstName }} {{ record.doctor?.lastName }}
            </template>
            <template v-else-if="column.key === 'status'">
              <a-tag :color="getStatusColor(record.status)">{{ record.status=='pending' ? "Jarayonda" : record.status=='accepted' ? "Qabul qilingan" : record.status=='rejected' ? "Rad qilingan" : record.status=='completed' ? "Tugallangan" : '' }}</a-tag>
            </template>
            <template v-else-if="column.key === 'actions'">
              <a-space>
                <a-button
                  v-if="record.status === 'pending'"
                  type="link"
                  @click="updateRequestStatus(record.id, 'accepted')"
                >
                  Qabul qilish
                </a-button>
                <a-button
                  v-if="record.status === 'pending'"
                  type="link"
                  danger
                  @click="updateRequestStatus(record.id, 'rejected')"
                >
                  Rad qilish
                </a-button>
              </a-space>
            </template>
          </template>
        </a-table>
      </a-spin>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { medicalExaminationApi } from '../../api/medical-examination';
import { message } from 'ant-design-vue';

const requests = ref([]);
const loadingRequests = ref(false);

const columns = [
  { title: 'Shifokor', key: 'doctor' },
  { title: 'Sabab', dataIndex: 'reason', key: 'reason' },
  { title: 'Holat', key: 'status' },
  { title: 'Yuborilgan sana', dataIndex: 'requestedDate', key: 'requestedDate' },
  { title: 'Rejalashtirilgan sana', dataIndex: 'scheduledDate', key: 'scheduledDate' },
  { title: 'Harakatlar', key: 'actions' },
];

onMounted(async () => {
  await loadRequests();
});

const loadRequests = async () => {
  loadingRequests.value = true;
  try {
    const response = await medicalExaminationApi.getPatientRequests();
    requests.value = response.data;
  } catch (error) {
    message.error('Failed to load requests');
  } finally {
    loadingRequests.value = false;
  }
};

const updateRequestStatus = async (id: string, status: string) => {
  try {
    await medicalExaminationApi.updateRequest(id, { status });
    message.success(`Request ${status}`);
    await loadRequests();
  } catch (error) {
    message.error('Failed to update request');
  }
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
</script>

<style scoped>
.patient-requests-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

