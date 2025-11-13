<template>
  <div class="doctor-portal-container">
    <a-card class="mb-6">
      <template #title>
        <h2 class="text-2xl font-bold m-0">Doctor Portal</h2>
      </template>
      <p class="text-gray-600">Welcome, Dr. {{ authStore.user?.doctor?.firstName }} {{ authStore.user?.doctor?.lastName }}</p>
    </a-card>

    <!-- Dashboard Statistics -->
    <a-row :gutter="[16, 16]" class="mb-6" v-if="stats">
      <a-col :xs="24" :sm="6">
        <a-statistic title="Total Patients" :value="stats.totalPatients" />
      </a-col>
      <a-col :xs="24" :sm="6">
        <a-statistic title="Total Requests" :value="stats.totalRequests" />
      </a-col>
      <a-col :xs="24" :sm="6">
        <a-statistic title="Total Records" :value="stats.totalRecords" />
      </a-col>
      <a-col :xs="24" :sm="6">
        <a-statistic title="Pending Requests" :value="stats.statusCounts?.pending || 0" />
      </a-col>
    </a-row>

    <!-- Charts -->
    <a-row :gutter="[16, 16]" class="mb-6" v-if="stats">
      <a-col :xs="24" :md="12">
        <a-card title="Request Status Distribution">
          <div ref="requestStatusChartRef" style="height: 300px"></div>
        </a-card>
      </a-col>
      <a-col :xs="24" :md="12">
        <a-card title="Records by Month">
          <div ref="recordsChartRef" style="height: 300px"></div>
        </a-card>
      </a-col>
    </a-row>

    <a-row :gutter="[16, 16]">
      <a-col :xs="24" :md="12">
        <a-card title="My Patients" class="mb-4">
          <a-spin :spinning="loadingPatients">
            <a-list
              :data-source="patients"
              :pagination="{ pageSize: 5 }"
            >
              <template #renderItem="{ item }">
                <a-list-item>
                  <a-list-item-meta>
                    <template #title>
                      {{ item.firstName }} {{ item.lastName }}
                    </template>
                    <template #description>
                      Family: {{ item.family?.name }}
                    </template>
                  </a-list-item-meta>
                  <template #actions>
                    <a-button type="link" @click="viewPatient(item.id)">
                      View
                    </a-button>
                  </template>
                </a-list-item>
              </template>
            </a-list>
          </a-spin>
        </a-card>
      </a-col>

      <a-col :xs="24" :md="12">
        <a-card title="Examination Requests" class="mb-4">
          <a-button type="primary" @click="showCreateRequestModal" class="mb-4">
            Create Request
          </a-button>
          <a-spin :spinning="loadingRequests">
            <a-list
              :data-source="requests"
              :pagination="{ pageSize: 5 }"
            >
              <template #renderItem="{ item }">
                <a-list-item>
                  <a-list-item-meta>
                    <template #title>
                      Patient: {{ item.patient?.firstName }} {{ item.patient?.lastName }}
                    </template>
                    <template #description>
                      Status: <a-tag :color="getStatusColor(item.status)">{{ item.status }}</a-tag>
                      <br />
                      Reason: {{ item.reason || 'N/A' }}
                    </template>
                  </a-list-item-meta>
                  <template #actions>
                    <a-button
                      v-if="item.status === 'pending' || item.status === 'accepted'"
                      type="link"
                      @click="createRecord(item)"
                    >
                      Create Record
                    </a-button>
                  </template>
                </a-list-item>
              </template>
            </a-list>
          </a-spin>
        </a-card>
      </a-col>
    </a-row>

    <a-card title="Examination Records (Journal)">
      <a-table
        :columns="recordColumns"
        :data-source="records"
        :pagination="{ pageSize: 10 }"
        row-key="id"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'patient'">
            {{ record.patient?.firstName }} {{ record.patient?.lastName }}
          </template>
          <template v-else-if="column.key === 'diagnosis'">
            <a-tag color="red">{{ record.diagnosis }}</a-tag>
          </template>
          <template v-else-if="column.key === 'actions'">
            <a-button type="link" @click="viewRecord(record.id)">
              View Details
            </a-button>
          </template>
        </template>
      </a-table>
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
import { ref, onMounted, nextTick, onUnmounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { medicalExaminationApi } from '../api/medical-examination';
import { message } from 'ant-design-vue';
import { Pie, Column } from '@antv/g2plot';
import ExaminationRequestModal from '../components/ExaminationRequestModal.vue';
import ExaminationRecordModal from '../components/ExaminationRecordModal.vue';

const authStore = useAuthStore();

const patients = ref([]);
const requests = ref([]);
const records = ref([]);
const stats = ref<any>(null);
const loadingPatients = ref(false);
const loadingRequests = ref(false);
const requestModalVisible = ref(false);
const recordModalVisible = ref(false);
const selectedRequest = ref(null);
const requestStatusChartRef = ref<HTMLElement | null>(null);
const recordsChartRef = ref<HTMLElement | null>(null);
let requestStatusChart: Pie | null = null;
let recordsChart: Column | null = null;

const recordColumns = [
  { title: 'Patient', key: 'patient' },
  { title: 'Diagnosis', key: 'diagnosis' },
  { title: 'Examination Date', dataIndex: 'examinationDate', key: 'examinationDate' },
  { title: 'Actions', key: 'actions' },
];

onMounted(async () => {
  await loadData();
  await nextTick();
  renderCharts();
});

onUnmounted(() => {
  requestStatusChart?.destroy();
  recordsChart?.destroy();
});

const loadData = async () => {
  await Promise.all([
    loadPatients(),
    loadRequests(),
    loadRecords(),
    loadStats(),
  ]);
};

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

const loadRecords = async () => {
  try {
    const response = await medicalExaminationApi.getDoctorRecords();
    records.value = response.data;
  } catch (error) {
    message.error('Failed to load records');
  }
};

const loadStats = async () => {
  try {
    const response = await medicalExaminationApi.getDoctorStats();
    stats.value = response.data;
    await nextTick();
    renderCharts();
  } catch (error) {
    message.error('Failed to load statistics');
  }
};

const renderCharts = () => {
  if (!stats.value || !requestStatusChartRef.value || !recordsChartRef.value) {
    return;
  }

  // Request Status Pie Chart
  if (requestStatusChart) {
    requestStatusChart.destroy();
  }
  requestStatusChart = new Pie(requestStatusChartRef.value, {
    data: [
      { type: 'Pending', value: stats.value.statusCounts?.pending || 0 },
      { type: 'Accepted', value: stats.value.statusCounts?.accepted || 0 },
      { type: 'Rejected', value: stats.value.statusCounts?.rejected || 0 },
      { type: 'Completed', value: stats.value.statusCounts?.completed || 0 },
    ],
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    label: {
      type: 'outer',
      content: '{name}: {value}',
    },
    interactions: [{ type: 'element-active' }],
  });
  requestStatusChart.render();

  // Records by Month Column Chart
  if (recordsChart) {
    recordsChart.destroy();
  }
  if (stats.value.recordsByMonth && stats.value.recordsByMonth.length > 0) {
    recordsChart = new Column(recordsChartRef.value, {
      data: stats.value.recordsByMonth,
      xField: 'month',
      yField: 'count',
      label: {
        position: 'top',
      },
      color: '#1890ff',
    });
    recordsChart.render();
  }
};

const showCreateRequestModal = () => {
  requestModalVisible.value = true;
};

const createRecord = (request: any) => {
  selectedRequest.value = request;
  recordModalVisible.value = true;
};

const viewPatient = (id: string) => {
  // Navigate to patient view
  console.log('View patient', id);
};

const viewRecord = (id: string) => {
  // Show record details
  console.log('View record', id);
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
  loadRecords();
  loadRequests();
  loadStats();
};
</script>

<style scoped>
.doctor-portal-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

