<template>
  <div class="families-container">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-2xl font-bold m-0">Oilalar</h2>
      <a-button type="primary" size="large" @click="showCreateModal">
        <template #icon><PlusOutlined /></template>
        Oila qo'shish
      </a-button>
    </div>

    <a-spin :spinning="familyStore.loading">
      <a-table
        :columns="columns"
        :data-source="familyStore.families"
        :pagination="{ pageSize: 10 }"
        row-key="id"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'actions'">
            <a-space>
              <a-button type="link" @click="viewFamily(record.id)">
                Ko'rish
              </a-button>
              <a-button type="link" @click="editFamily(record)">
                Tahrirlash
              </a-button>
              <a-popconfirm
              okText="Ha"
              cancelText="Yo'q"
                title="Haqiqatan ham ushbu oilani o'chirmoqchimisiz?"
                @confirm="deleteFamily(record.id)"
              >
                <a-button type="link" danger>O'chirish</a-button>
              </a-popconfirm>
            </a-space>
          </template>
          <template v-else-if="column.key === 'members'">
            <a-tag>{{ record.members?.length || 0 }} members</a-tag>
          </template>
        </template>
      </a-table>
    </a-spin>

    <FamilyModal
      v-model:open="modalVisible"
      :family="selectedFamily"
      @success="handleModalSuccess"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useFamilyStore } from '../stores/family';
import { PlusOutlined } from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
import FamilyModal from '../components/FamilyModal.vue';
import type { Family } from '../api/family';

const router = useRouter();
const familyStore = useFamilyStore();

const modalVisible = ref(false);
const selectedFamily = ref<Family | null>(null);

const columns = [
  {
    title: 'Oila nomi',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Telefon raqami',
    dataIndex: 'phoneNumber',
    key: 'phoneNumber',
  },
  {
    title: 'Shahar/tuman',
    dataIndex: 'city',
    key: 'city',
  },
  {
    title: 'A\'zolari',
    key: 'members',
  },
  {
    title: 'Harakat',
    key: 'actions',
    width: 200,
  },
];

onMounted(() => {
  familyStore.fetchFamilies();
});

const showCreateModal = () => {
  selectedFamily.value = null;
  modalVisible.value = true;
};

const editFamily = (family: Family) => {
  selectedFamily.value = family;
  modalVisible.value = true;
};

const viewFamily = (id: string) => {
  router.push({ name: 'family-detail', params: { id } });
};

const deleteFamily = async (id: string) => {
  try {
    await familyStore.deleteFamily(id);
    message.success('Family deleted successfully');
  } catch (error) {
    message.error('Failed to delete family');
  }
};

const handleModalSuccess = () => {
  modalVisible.value = false;
  selectedFamily.value = null;
  familyStore.fetchFamilies();
};
</script>

<style scoped>
.families-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

