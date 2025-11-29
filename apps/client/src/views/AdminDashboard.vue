<template>
  <div class="admin-dashboard-container">
    <a-card class="mb-6">
      <template #title>
        <!-- <h2 class="text-2xl font-bold m-0">Admin Dashboard</h2> -->
      </template>
      <p class="text-gray-600">Tizim ma'lumotlari & Statistika</p>
    </a-card>

    <!-- Statistics Cards -->
    <a-row :gutter="[16, 16]" class="mb-6" v-if="stats">
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Jami oilalar" :value="stats.families" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Jami be'morlar" :value="stats.users" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Jami shifokorlar" :value="stats.doctors" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Jami tibbiy ko'rik so'rovlari" :value="stats.requests" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Jami tibbiy ko'rik qaydlari" :value="stats.records" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Jarayondagi tibbiy ko'rik so'rovlari" :value="stats.requestStatusCounts?.pending || 0" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Qabul qilingan tibbiy ko'rik so'rovlari" :value="stats.requestStatusCounts?.accepted || 0" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Yakunlangan tibbiy ko'rik so'rovlari" :value="stats.requestStatusCounts?.completed || 0" />
      </a-col>
    </a-row>

    <!-- Charts Row 1 -->
    <a-row :gutter="[16, 16]" class="mb-6" v-if="stats">
      <a-col :xs="24" :md="12">
        <a-card title="Tibbiy ko'rik so'rovlari">
          <div ref="requestStatusChartRef" style="height: 300px"></div>
        </a-card>
      </a-col>
      <a-col :xs="24" :md="12">
        <a-card title="Tibbiy ko'rik qaydlari (oy kesimida)">
          <div ref="recordsChartRef" style="height: 300px"></div>
        </a-card>
      </a-col>
    </a-row>

    <!-- Charts Row 2 -->
    <a-row :gutter="[16, 16]" class="mb-6" v-if="stats">
      <a-col :xs="24" :md="12">
        <a-card title="Tibbiy ko'rik so'rovlari (oy kesimida)">
          <div ref="requestsChartRef" style="height: 300px"></div>
        </a-card>
      </a-col>
      <a-col :xs="24" :md="12">
        <a-card title="Yaratilgan oilalar (oy kesimida)">
          <div ref="familiesChartRef" style="height: 300px"></div>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, onUnmounted } from 'vue';
import apiClient from '../api/client';
import { message } from 'ant-design-vue';
import { Pie, Column } from '@antv/g2plot';

const stats = ref<any>(null);
const requestStatusChartRef = ref<HTMLElement | null>(null);
const recordsChartRef = ref<HTMLElement | null>(null);
const requestsChartRef = ref<HTMLElement | null>(null);
const familiesChartRef = ref<HTMLElement | null>(null);
let requestStatusChart: Pie | null = null;
let recordsChart: Column | null = null;
let requestsChart: Column | null = null;
let familiesChart: Column | null = null;

onMounted(async () => {
  await loadStats();
  await nextTick();
  renderCharts();
});

onUnmounted(() => {
  requestStatusChart?.destroy();
  recordsChart?.destroy();
  requestsChart?.destroy();
  familiesChart?.destroy();
});

const loadStats = async () => {
  try {
    const response = await apiClient.get('/portal/admin/stats');
    stats.value = response.data;
    await nextTick();
    renderCharts();
  } catch (error) {
    message.error('Failed to load statistics');
  }
};

const renderCharts = () => {
  if (!stats.value) return;

  // Request Status Pie Chart
  if (requestStatusChartRef.value) {
    if (requestStatusChart) {
      requestStatusChart.destroy();
    }
    requestStatusChart = new Pie(requestStatusChartRef.value, {
      data: [
        { type: 'Jarayonda', value: stats.value.requestStatusCounts?.pending || 0 },
        { type: 'Qabul qilingan', value: stats.value.requestStatusCounts?.accepted || 0 },
        { type: 'Rad qilingan', value: stats.value.requestStatusCounts?.rejected || 0 },
        { type: 'Yakunlangan', value: stats.value.requestStatusCounts?.completed || 0 },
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
  }

  // Records by Month Column Chart
  if (recordsChartRef.value && stats.value.recordsByMonth?.length > 0) {
    if (recordsChart) {
      recordsChart.destroy();
    }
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

  // Requests by Month Column Chart
  if (requestsChartRef.value && stats.value.requestsByMonth?.length > 0) {
    if (requestsChart) {
      requestsChart.destroy();
    }
    requestsChart = new Column(requestsChartRef.value, {
      data: stats.value.requestsByMonth,
      xField: 'month',
      yField: 'count',
      label: {
        position: 'top',
      },
      color: '#52c41a',
    });
    requestsChart.render();
  }

  // Families by Month Column Chart
  if (familiesChartRef.value && stats.value.familiesByMonth?.length > 0) {
    if (familiesChart) {
      familiesChart.destroy();
    }
    familiesChart = new Column(familiesChartRef.value, {
      data: stats.value.familiesByMonth,
      xField: 'month',
      yField: 'count',
      label: {
        position: 'top',
      },
      color: '#faad14',
    });
    familiesChart.render();
  }
};
</script>

<style scoped>
.admin-dashboard-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

