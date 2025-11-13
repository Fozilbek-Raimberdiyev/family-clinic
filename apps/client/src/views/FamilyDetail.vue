<template>
  <div class="family-detail-container">
    <a-spin :spinning="loading">
      <div v-if="family" class="space-y-6">
        <a-card>
          <template #title>
            <div class="flex justify-between items-center">
              <h2 class="text-2xl font-bold m-0">{{ family.name }}</h2>
              <a-space>
                <a-button @click="showEditModal">Edit Family</a-button>
                <a-button @click="$router.push({ name: 'families' })">
                  Back to Families
                </a-button>
              </a-space>
            </div>
          </template>

          <a-descriptions :column="2" bordered>
            <a-descriptions-item label="Phone Number">
              {{ family.phoneNumber || 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="City">
              {{ family.city || 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="Address" :span="2">
              {{ family.address || 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="Postal Code">
              {{ family.postalCode || 'N/A' }}
            </a-descriptions-item>
            <a-descriptions-item label="Total Members">
              {{ family.members?.length || 0 }}
            </a-descriptions-item>
          </a-descriptions>
        </a-card>

        <a-card>
          <template #title>
            <div class="flex justify-between items-center">
              <h3 class="text-xl font-semibold m-0">Family Members</h3>
              <a-button type="primary" @click="showAddMemberModal">
                <template #icon><PlusOutlined /></template>
                Add Member
              </a-button>
            </div>
          </template>

          <a-table
            :columns="memberColumns"
            :data-source="family.members || []"
            :pagination="false"
            row-key="id"
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'name'">
                {{ record.firstName }} {{ record.lastName }}
              </template>
              <template v-else-if="column.key === 'age'">
                {{ calculateAge(record.dateOfBirth) }} years
              </template>
              <template v-else-if="column.key === 'relationship'">
                <a-tag :color="getRelationshipColor(record.relationshipType)">
                  {{ record.relationshipType }}
                </a-tag>
              </template>
              <template v-else-if="column.key === 'actions'">
                <a-space>
                  <a-button type="link" @click="editMember(record)">
                    Edit
                  </a-button>
                  <a-popconfirm
                    title="Are you sure you want to delete this member?"
                    @confirm="deleteMember(record.id)"
                  >
                    <a-button type="link" danger>Delete</a-button>
                  </a-popconfirm>
                </a-space>
              </template>
            </template>
          </a-table>
        </a-card>

        <a-card>
          <template #title>
            <div class="flex justify-between items-center">
              <h3 class="text-xl font-semibold m-0">Assigned Doctors</h3>
              <a-button type="primary" @click="showAssignDoctorModal">
                <template #icon><PlusOutlined /></template>
                Assign Doctor
              </a-button>
            </div>
          </template>

          <a-table
            :columns="doctorColumns"
            :data-source="family.doctors || []"
            :pagination="false"
            row-key="id"
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'name'">
                {{ record.firstName }} {{ record.lastName }}
              </template>
              <template v-else-if="column.key === 'specialization'">
                <a-tag color="blue">{{ record.specialization }}</a-tag>
              </template>
              <template v-else-if="column.key === 'actions'">
                <a-popconfirm
                  title="Are you sure you want to remove this doctor?"
                  @confirm="removeDoctor(record.id)"
                >
                  <a-button type="link" danger>Remove</a-button>
                </a-popconfirm>
              </template>
            </template>
          </a-table>
        </a-card>
      </div>
    </a-spin>

    <FamilyModal
      v-model:open="familyModalVisible"
      :family="family"
      @success="handleFamilyUpdate"
    />

    <UserModal
      v-model:open="userModalVisible"
      :user="selectedUser"
      :family-id="family?.id"
      @success="handleMemberUpdate"
    />

    <AssignDoctorModal
      v-model:open="assignDoctorModalVisible"
      :family-id="family?.id"
      :assigned-doctors="family?.doctors || []"
      @success="handleDoctorAssign"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useFamilyStore } from '../stores/family';
import { useUserStore } from '../stores/user';
import { useDoctorStore } from '../stores/doctor';
import { familyApi } from '../api/family';
import { PlusOutlined } from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
import FamilyModal from '../components/FamilyModal.vue';
import UserModal from '../components/UserModal.vue';
import AssignDoctorModal from '../components/AssignDoctorModal.vue';
import dayjs from 'dayjs';
import type { User } from '../api/family';

const route = useRoute();
const router = useRouter();
const familyStore = useFamilyStore();
const userStore = useUserStore();
const doctorStore = useDoctorStore();

const loading = ref(false);
const familyModalVisible = ref(false);
const userModalVisible = ref(false);
const assignDoctorModalVisible = ref(false);
const selectedUser = ref<User | null>(null);

const family = computed(() => familyStore.currentFamily);

const memberColumns = [
  {
    title: 'Name',
    key: 'name',
  },
  {
    title: 'Date of Birth',
    dataIndex: 'dateOfBirth',
    key: 'dateOfBirth',
  },
  {
    title: 'Age',
    key: 'age',
  },
  {
    title: 'Gender',
    dataIndex: 'gender',
    key: 'gender',
  },
  {
    title: 'National ID',
    dataIndex: 'nationalId',
    key: 'nationalId',
  },
  {
    title: 'Relationship',
    key: 'relationship',
  },
  {
    title: 'Actions',
    key: 'actions',
    width: 150,
  },
];

const doctorColumns = [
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
    title: 'Actions',
    key: 'actions',
    width: 100,
  },
];

onMounted(async () => {
  await loadFamily();
  await doctorStore.fetchDoctors();
});

const loadFamily = async () => {
  loading.value = true;
  try {
    const id = route.params.id as string;
    await familyStore.fetchFamilyById(id);
  } catch (error) {
    message.error('Failed to load family');
    router.push({ name: 'families' });
  } finally {
    loading.value = false;
  }
};

const showEditModal = () => {
  familyModalVisible.value = true;
};

const showAddMemberModal = () => {
  selectedUser.value = null;
  userModalVisible.value = true;
};

const showAssignDoctorModal = () => {
  assignDoctorModalVisible.value = true;
};

const editMember = (user: User) => {
  selectedUser.value = user;
  userModalVisible.value = true;
};

const deleteMember = async (id: string) => {
  try {
    await userStore.deleteUser(id);
    message.success('Member deleted successfully');
    await loadFamily();
  } catch (error) {
    message.error('Failed to delete member');
  }
};

const calculateAge = (dateOfBirth: string) => {
  return dayjs().diff(dayjs(dateOfBirth), 'year');
};

const getRelationshipColor = (type: string) => {
  const colors: Record<string, string> = {
    head: 'blue',
    spouse: 'purple',
    child: 'green',
    parent: 'orange',
    sibling: 'cyan',
    other: 'default',
  };
  return colors[type] || 'default';
};

const handleFamilyUpdate = async () => {
  familyModalVisible.value = false;
  await loadFamily();
};

const handleMemberUpdate = async () => {
  userModalVisible.value = false;
  selectedUser.value = null;
  await loadFamily();
};

const removeDoctor = async (doctorId: string) => {
  try {
    if (!family.value?.id) return;
    // Use API to remove the relationship
    await familyApi.removeDoctor(family.value.id, doctorId);
    message.success('Doctor removed successfully');
    await loadFamily();
  } catch (error) {
    message.error('Failed to remove doctor');
  }
};

const handleDoctorAssign = async () => {
  assignDoctorModalVisible.value = false;
  await loadFamily();
};
</script>

<style scoped>
.family-detail-container {
  max-width: 1400px;
  margin: 0 auto;
}
</style>

