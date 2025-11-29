<template>
  <div class="doctor-dashboard-container">
    <a-card class="mb-6">
      <template #title>
        <h2 class="text-2xl font-bold m-0">Dashboard</h2>
      </template>
      <p class="text-gray-600">Xush kelibsiz, Dr. {{ authStore.user?.doctor?.firstName }} {{ authStore.user?.doctor?.lastName }}</p>
    </a-card>

    <!-- Dashboard Statistics -->
    <a-row :gutter="[16, 16]" class="mb-6" v-if="stats">
      <a-col :xs="24" :sm="6">
        <a-statistic title="Jami be'morlar" :value="stats.totalPatients" />
      </a-col>
      <a-col :xs="24" :sm="6">
        <a-statistic title="Jami oilalar" :value="stats.totalFamilies" />
      </a-col>
      <a-col :xs="24" :sm="6">
        <a-statistic title="Jami tibbiy ko'rik so'rovlari" :value="stats.totalRequests" />
      </a-col>
      <a-col :xs="24" :sm="6">
        <a-statistic title="Jami tibbiy ko'rik qaydlari" :value="stats.totalRecords" />
      </a-col>
      <a-col :xs="24" :sm="6">
        <a-statistic title="Jarayondagi tibbiy ko'rik so'rovlari" :value="stats.statusCounts?.pending || 0" />
      </a-col>
    </a-row>

    <!-- Charts -->
    <a-row :gutter="[16, 16]" class="mb-6" v-if="stats">
      <a-col :xs="24" :md="12">
        <a-card title="Tibbiy ko'rik so'rovlari (holatlar kesimida)">
          <div ref="requestStatusChartRef" style="height: 300px"></div>
        </a-card>
      </a-col>
      <a-col :xs="24" :md="12">
        <a-card title="Tibbiy ko'rik qaydlari (oy kesimida)">
          <div ref="recordsChartRef" style="height: 300px"></div>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, onUnmounted } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { medicalExaminationApi } from '../../api/medical-examination';
import { message } from 'ant-design-vue';
import { Pie, Column } from '@antv/g2plot';

const authStore = useAuthStore();

const stats = ref<any>(null);
const requestStatusChartRef = ref<HTMLElement | null>(null);
const recordsChartRef = ref<HTMLElement | null>(null);
let requestStatusChart: Pie | null = null;
let recordsChart: Column | null = null;

onMounted(async () => {
  await loadStats();
  await nextTick();
  renderCharts();
});

onUnmounted(() => {
  requestStatusChart?.destroy();
  recordsChart?.destroy();
});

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
      { type: 'Jarayonda', value: stats.value.statusCounts?.pending || 0 },
      { type: 'Qabul qilingan', value: stats.value.statusCounts?.accepted || 0 },
      { type: 'Rad qilingan', value: stats.value.statusCounts?.rejected || 0 },
      { type: 'Yakunlangan', value: stats.value.statusCounts?.completed || 0 },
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
</script>

<style scoped>
.doctor-dashboard-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

