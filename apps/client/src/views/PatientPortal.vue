<template>
  <div class="patient-portal-container">
    <a-card class="mb-6">
      <template #title>
        <h2 class="text-2xl font-bold m-0">Patient Portal</h2>
      </template>
      <p class="text-gray-600">Welcome, {{ patientProfile?.firstName }} {{ patientProfile?.lastName }}</p>
    </a-card>

    <!-- Dashboard Statistics -->
    <a-row :gutter="[16, 16]" class="mb-6" v-if="stats">
      <a-col :xs="24" :sm="8">
        <a-statistic title="Total Requests" :value="stats.totalRequests" />
      </a-col>
      <a-col :xs="24" :sm="8">
        <a-statistic title="Total Records" :value="stats.totalRecords" />
      </a-col>
      <a-col :xs="24" :sm="8">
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
        <a-card title="My Information" class="mb-4">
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
        </a-card>
      </a-col>

      <a-col :xs="24" :md="12">
        <a-card title="Family Information" class="mb-4" v-if="patientProfile?.family">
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

    <a-card title="Examination Requests">
      <a-spin :spinning="loadingRequests">
        <a-list
          :data-source="requests"
          :pagination="{ pageSize: 5 }"
        >
          <template #renderItem="{ item }">
            <a-list-item>
              <a-list-item-meta>
                <template #title>
                  Request from Dr. {{ item.doctor?.firstName }} {{ item.doctor?.lastName }}
                </template>
                <template #description>
                  Status: <a-tag :color="getStatusColor(item.status)">{{ item.status }}</a-tag>
                  <br />
                  Reason: {{ item.reason || 'N/A' }}
                  <br />
                  Scheduled: {{ item.scheduledDate || 'Not scheduled' }}
                </template>
              </a-list-item-meta>
              <template #actions>
                <a-button
                  v-if="item.status === 'pending'"
                  type="link"
                  @click="updateRequestStatus(item.id, 'accepted')"
                >
                  Accept
                </a-button>
                <a-button
                  v-if="item.status === 'pending'"
                  type="link"
                  danger
                  @click="updateRequestStatus(item.id, 'rejected')"
                >
                  Reject
                </a-button>
              </template>
            </a-list-item>
          </template>
        </a-list>
      </a-spin>
    </a-card>

    <a-card title="Medical Records" class="mt-4">
      <a-table
        :columns="recordColumns"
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
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, onUnmounted } from 'vue';
import { medicalExaminationApi } from '../api/medical-examination';
import { message } from 'ant-design-vue';
import apiClient from '../api/client';
import { Pie, Column } from '@antv/g2plot';

const patientProfile = ref<any>(null);
const requests = ref([]);
const records = ref([]);
const stats = ref<any>(null);
const loadingRequests = ref(false);
const requestStatusChartRef = ref<HTMLElement | null>(null);
const recordsChartRef = ref<HTMLElement | null>(null);
let requestStatusChart: Pie | null = null;
let recordsChart: Column | null = null;

const recordColumns = [
  { title: 'Doctor', key: 'doctor' },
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
    loadProfile(),
    loadRequests(),
    loadRecords(),
    loadStats(),
  ]);
};

const loadProfile = async () => {
  try {
    const response = await apiClient.get('/portal/patient/profile');
    patientProfile.value = response.data;
  } catch (error) {
    message.error('Failed to load profile');
  }
};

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

const loadRecords = async () => {
  try {
    const response = await medicalExaminationApi.getPatientRecords();
    records.value = response.data;
  } catch (error) {
    message.error('Failed to load records');
  }
};

const loadStats = async () => {
  try {
    const response = await medicalExaminationApi.getPatientStats();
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
      color: '#52c41a',
    });
    recordsChart.render();
  }
};

const updateRequestStatus = async (id: string, status: string) => {
  try {
    await medicalExaminationApi.updateRequest(id, { status });
    message.success(`Request ${status}`);
    await loadRequests();
    await loadStats();
  } catch (error) {
    message.error('Failed to update request');
  }
};

const viewRecord = (record: any) => {
  // Show record details in a modal
  message.info(`Viewing record: ${record.diagnosis}`);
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
.patient-portal-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

