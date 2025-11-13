<template>
  <div class="admin-dashboard-container">
    <a-card class="mb-6">
      <template #title>
        <h2 class="text-2xl font-bold m-0">Admin Dashboard</h2>
      </template>
      <p class="text-gray-600">System Overview & Statistics</p>
    </a-card>

    <!-- Statistics Cards -->
    <a-row :gutter="[16, 16]" class="mb-6" v-if="stats">
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Total Families" :value="stats.families" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Total Users" :value="stats.users" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Total Doctors" :value="stats.doctors" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Total Requests" :value="stats.requests" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Total Records" :value="stats.records" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Pending Requests" :value="stats.requestStatusCounts?.pending || 0" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Accepted Requests" :value="stats.requestStatusCounts?.accepted || 0" />
      </a-col>
      <a-col :xs="24" :sm="12" :md="6">
        <a-statistic title="Completed Requests" :value="stats.requestStatusCounts?.completed || 0" />
      </a-col>
    </a-row>

    <!-- Charts Row 1 -->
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

    <!-- Charts Row 2 -->
    <a-row :gutter="[16, 16]" class="mb-6" v-if="stats">
      <a-col :xs="24" :md="12">
        <a-card title="Requests by Month">
          <div ref="requestsChartRef" style="height: 300px"></div>
        </a-card>
      </a-col>
      <a-col :xs="24" :md="12">
        <a-card title="Families Created by Month">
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
        { type: 'Pending', value: stats.value.requestStatusCounts?.pending || 0 },
        { type: 'Accepted', value: stats.value.requestStatusCounts?.accepted || 0 },
        { type: 'Rejected', value: stats.value.requestStatusCounts?.rejected || 0 },
        { type: 'Completed', value: stats.value.requestStatusCounts?.completed || 0 },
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

