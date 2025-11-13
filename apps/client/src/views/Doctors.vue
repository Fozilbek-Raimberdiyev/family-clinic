<template>
  <div class="doctors-container">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold m-0">Doctors</h2>
      <a-button type="primary" size="large" @click="showCreateModal">
        <template #icon><PlusOutlined /></template>
        Add Doctor
      </a-button>
    </div>

    <a-spin :spinning="doctorStore.loading">
      <a-table
        :columns="columns"
        :data-source="doctorStore.doctors"
        :pagination="{ pageSize: 10 }"
        row-key="id"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'name'">
            {{ record.firstName }} {{ record.lastName }}
          </template>
          <template v-else-if="column.key === 'specialization'">
            <a-tag color="blue">{{ record.specialization }}</a-tag>
          </template>
          <template v-else-if="column.key === 'families'">
            <a-tag>{{ record.families?.length || 0 }} families</a-tag>
          </template>
          <template v-else-if="column.key === 'actions'">
            <a-space>
              <a-button type="link" @click="editDoctor(record)">
                Edit
              </a-button>
              <a-popconfirm
                title="Are you sure you want to delete this doctor?"
                @confirm="deleteDoctor(record.id)"
              >
                <a-button type="link" danger>Delete</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-spin>

    <DoctorModal
      v-model:open="modalVisible"
      :doctor="selectedDoctor"
      @success="handleModalSuccess"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useDoctorStore } from '../stores/doctor';
import { PlusOutlined } from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
import DoctorModal from '../components/DoctorModal.vue';
import type { Doctor } from '../api/family';

const doctorStore = useDoctorStore();

const modalVisible = ref(false);
const selectedDoctor = ref<Doctor | null>(null);

const columns = [
  {
    title: 'Name',
    key: 'name',
  },
  {
    title: 'Specialization',
    key: 'specialization',
  },
  {
    title: 'License Number',
    dataIndex: 'licenseNumber',
    key: 'licenseNumber',
  },
  {
    title: 'Phone',
    dataIndex: 'phoneNumber',
    key: 'phoneNumber',
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email',
  },
  {
    title: 'Families',
    key: 'families',
  },
  {
    title: 'Actions',
    key: 'actions',
    width: 150,
  },
];

onMounted(() => {
  doctorStore.fetchDoctors();
});

const showCreateModal = () => {
  selectedDoctor.value = null;
  modalVisible.value = true;
};

const editDoctor = (doctor: Doctor) => {
  selectedDoctor.value = doctor;
  modalVisible.value = true;
};

const deleteDoctor = async (id: string) => {
  try {
    await doctorStore.deleteDoctor(id);
    message.success('Doctor deleted successfully');
  } catch (error) {
    message.error('Failed to delete doctor');
  }
};

const handleModalSuccess = () => {
  modalVisible.value = false;
  selectedDoctor.value = null;
  doctorStore.fetchDoctors();
};
</script>

<style scoped>
.doctors-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

