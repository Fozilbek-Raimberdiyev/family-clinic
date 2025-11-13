<template>
  <div class="home-container">
    <a-card class="mb-6">
      <template #title>
        <h2 class="text-2xl font-bold m-0">Welcome to Family Polyclinic</h2>
      </template>
      <p class="text-gray-600 text-lg">
        Manage family profiles and medical records for polyclinic patients.
      </p>
    </a-card>

    <a-row :gutter="[16, 16]">
      <a-col :xs="24" :sm="12" :md="8">
        <a-card class="text-center hover:shadow-lg transition-shadow">
          <template #cover>
            <div class="p-8 bg-blue-50">
              <TeamOutlined class="text-6xl text-blue-500" />
            </div>
          </template>
          <a-card-meta>
            <template #title>
              <h3 class="text-xl font-semibold">Families</h3>
            </template>
            <template #description>
              <p>View and manage family profiles</p>
            </template>
          </a-card-meta>
          <template #actions>
            <a-button type="primary" @click="$router.push({ name: 'families' })">
              View Families
            </a-button>
          </template>
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="12" :md="8">
        <a-card class="text-center hover:shadow-lg transition-shadow">
          <template #cover>
            <div class="p-8 bg-green-50">
              <UserOutlined class="text-6xl text-green-500" />
            </div>
          </template>
          <a-card-meta>
            <template #title>
              <h3 class="text-xl font-semibold">Users</h3>
            </template>
            <template #description>
              <p>Manage individual user profiles</p>
            </template>
          </a-card-meta>
          <template #actions>
            <a-button type="primary" @click="$router.push({ name: 'users' })">
              View Users
            </a-button>
          </template>
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="12" :md="8">
        <a-card class="text-center hover:shadow-lg transition-shadow">
          <template #cover>
            <div class="p-8 bg-purple-50">
              <FileTextOutlined class="text-6xl text-purple-500" />
            </div>
          </template>
          <a-card-meta>
            <template #title>
              <h3 class="text-xl font-semibold">Records</h3>
            </template>
            <template #description>
              <p>Access medical records and history</p>
            </template>
          </a-card-meta>
          <template #actions>
            <a-button type="primary" disabled>
              Coming Soon
            </a-button>
          </template>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { TeamOutlined, UserOutlined, FileTextOutlined } from '@ant-design/icons-vue';
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
}
</style>

