<template>
  <div class="users-container">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold m-0">Be'morlar</h2>
      <a-button type="primary" size="large" @click="showCreateModal">
        <template #icon><PlusOutlined /></template>
        Be'mor qo'shish
      </a-button>
    </div>

    <a-spin :spinning="userStore.loading">
      <a-table
        :columns="columns"
        :data-source="userStore.users"
        :pagination="{ pageSize: 10 }"
        row-key="id"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'name'">
            {{ record.firstName }} {{ record.lastName }}
          </template>
          <template v-else-if="column.key === 'age'">
            {{ calculateAge(record.dateOfBirth) }} years
          </template>
          <template v-else-if="column.key === 'family'">
            <a-button type="link" @click="viewFamily(record.familyId)">
              Oilani ko'rish
            </a-button>
          </template>
          <template v-else-if="column.key === 'actions'">
            <a-space>
              <a-button type="link" @click="editUser(record)">
                Tahrirlash
              </a-button>
              <a-popconfirm
                title="Are you sure you want to delete this user?"
                @confirm="deleteUser(record.id)"
              >
                <a-button type="link" danger>O'chirish</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-spin>

    <UserModal
      v-model:open="modalVisible"
      :user="selectedUser"
      @success="handleModalSuccess"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '../stores/user';
import { PlusOutlined } from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
import UserModal from '../components/UserModal.vue';
import dayjs from 'dayjs';
import type { User } from '../api/family';

const router = useRouter();
const userStore = useUserStore();

const modalVisible = ref(false);
const selectedUser = ref<User | null>(null);

const columns = [
  {
    title: 'Ismi',
    key: 'name',
  },
  {
    title: 'Tug\'ilgan sanasi',
    dataIndex: 'dateOfBirth',
    key: 'dateOfBirth',
  },
  {
    title: 'Yoshi',
    key: 'age',
  },
  {
    title: 'Jinsi',
    dataIndex: 'gender',
    key: 'gender',
  },
  {
    title: 'Millati',
    dataIndex: 'nationalId',
    key: 'nationalId',
  },
  {
    title: 'Oilasi',
    key: 'family',
  },
  {
    title: 'Harakatlar',
    key: 'actions',
    width: 150,
  },
];

onMounted(() => {
  userStore.fetchUsers();
});

const showCreateModal = () => {
  selectedUser.value = null;
  modalVisible.value = true;
};

const editUser = (user: User) => {
  selectedUser.value = user;
  modalVisible.value = true;
};

const viewFamily = (familyId: string) => {
  router.push({ name: 'family-detail', params: { id: familyId } });
};

const deleteUser = async (id: string) => {
  try {
    await userStore.deleteUser(id);
    message.success('User deleted successfully');
  } catch (error) {
    message.error('Failed to delete user');
  }
};

const calculateAge = (dateOfBirth: string) => {
  return dayjs().diff(dayjs(dateOfBirth), 'year');
};

const handleModalSuccess = () => {
  modalVisible.value = false;
  selectedUser.value = null;
  userStore.fetchUsers();
};
</script>

<style scoped>
.users-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

