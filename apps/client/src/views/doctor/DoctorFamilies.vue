<template>
  <div class="doctor-families-container">
    <a-card>
      <template #title>
        <h2 class="text-2xl font-bold m-0">Oilalar</h2>
      </template>
      <a-spin :spinning="loadingFamilies">
        <a-table
          :columns="columns"
          :data-source="families"
          :pagination="{ pageSize: 6 }"
          row-key="id"
          :expand-icon-column-index="0"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'membersCount'">
              {{ record.members?.length || 0 }}
            </template>
          </template>

          <template #expandedRowRender="{ record }">
            <div class="family-members">
              <h3 class="text-lg font-semibold mb-2">Oila a'zolari</h3>
              <a-empty v-if="!record.members || record.members.length === 0" />
              <a-list v-else :data-source="record.members">
                <template #renderItem="{ item }">
                  <a-list-item>
                    <a-list-item-meta>
                      <template #title>
                        {{ item.firstName }} {{ item.lastName }}
                      </template>
                      <template #description>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-y-1">
                          <span><strong>Relationship:</strong> {{ item.relationshipType }}</span>
                          <span><strong>Tug'ilgan sanasi:</strong> {{ item.dateOfBirth || 'N/A' }}</span>
                          <span><strong>Elektron pochta:</strong> {{ item.email || 'N/A' }}</span>
                          <span><strong>Telefon raqami:</strong> {{ item.phoneNumber || 'N/A' }}</span>
                        </div>
                      </template>
                    </a-list-item-meta>
                  </a-list-item>
                </template>
              </a-list>
            </div>
          </template>
        </a-table>
      </a-spin>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import { medicalExaminationApi } from '../../api/medical-examination';

const families = ref<any[]>([]);
const loadingFamilies = ref(false);

const columns = [
  { title: 'Oila nomi', dataIndex: 'name', key: 'name' },
  { title: 'Telefon raqami', dataIndex: 'phoneNumber', key: 'phoneNumber' },
  { title: 'Shahar/tuman', dataIndex: 'city', key: 'city' },
  { title: "A'zolari", key: 'membersCount' },
];

onMounted(async () => {
  await loadFamilies();
});

const loadFamilies = async () => {
  loadingFamilies.value = true;
  try {
    const response = await medicalExaminationApi.getDoctorFamilies();
    families.value = response.data || [];
  } catch (error) {
    message.error('Failed to load families');
  } finally {
    loadingFamilies.value = false;
  }
};
</script>

<style scoped>
.doctor-families-container {
  max-width: 1400px;
  margin: 0 auto;
}

.family-members {
  background: #fafafa;
  padding: 16px;
  border-radius: 8px;
}
</style>


