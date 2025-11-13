<template>
  <a-modal
    v-model:open="isOpen"
    :title="user ? 'Edit User' : 'Add Family Member'"
    width="800px"
    @ok="handleSubmit"
    @cancel="handleCancel"
  >
    <a-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      layout="vertical"
    >
      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="First Name" name="firstName">
            <a-input
              v-model:value="formData.firstName"
              placeholder="Enter first name"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="Last Name" name="lastName">
            <a-input
              v-model:value="formData.lastName"
              placeholder="Enter last name"
            />
          </a-form-item>
        </a-col>
      </a-row>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Date of Birth" name="dateOfBirth">
            <a-date-picker
              v-model:value="formData.dateOfBirth"
              style="width: 100%"
              format="YYYY-MM-DD"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="Gender" name="gender">
            <a-select v-model:value="formData.gender" placeholder="Select gender">
              <a-select-option value="male">Male</a-select-option>
              <a-select-option value="female">Female</a-select-option>
              <a-select-option value="other">Other</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Nation" name="nationId">
            <a-select
              v-model:value="formData.nationId"
              placeholder="Select nation"
              :loading="loadingNations"
              show-search
              :filter-option="filterNationOption"
            >
              <a-select-option
                v-for="nation in nations"
                :key="nation.id"
                :value="nation.id"
              >
                {{ nation.name }} {{ nation.code ? `(${nation.code})` : '' }}
              </a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="National ID" name="nationalId">
            <a-input
              v-model:value="formData.nationalId"
              placeholder="Enter national ID (optional)"
            />
          </a-form-item>
        </a-col>
      </a-row>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Relationship" name="relationshipType">
            <a-select
              v-model:value="formData.relationshipType"
              placeholder="Select relationship"
            >
              <a-select-option value="head">Head</a-select-option>
              <a-select-option value="spouse">Spouse</a-select-option>
              <a-select-option value="child">Child</a-select-option>
              <a-select-option value="parent">Parent</a-select-option>
              <a-select-option value="sibling">Sibling</a-select-option>
              <a-select-option value="other">Other</a-select-option>
            </a-select>
          </a-form-item>
        </a-col>
      </a-row>

      <a-form-item
        v-if="!familyId"
        label="Family"
        name="familyId"
      >
        <a-select
          v-model:value="formData.familyId"
          placeholder="Select family"
          :loading="familyStore.loading"
        >
          <a-select-option
            v-for="family in familyStore.families"
            :key="family.id"
            :value="family.id"
          >
            {{ family.name }}
          </a-select-option>
        </a-select>
      </a-form-item>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Phone Number" name="phoneNumber">
            <a-input
              v-model:value="formData.phoneNumber"
              placeholder="Enter phone number"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="Email" name="email">
            <a-input
              v-model:value="formData.email"
              placeholder="Enter email"
              type="email"
            />
          </a-form-item>
        </a-col>
      </a-row>

      <a-form-item label="Address" name="address">
        <a-textarea
          v-model:value="formData.address"
          placeholder="Enter address"
          :rows="2"
        />
      </a-form-item>

      <a-form-item label="Medical History" name="medicalHistory">
        <a-textarea
          v-model:value="formData.medicalHistory"
          placeholder="Enter medical history"
          :rows="3"
        />
      </a-form-item>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Allergies" name="allergies">
            <a-textarea
              v-model:value="formData.allergies"
              placeholder="Enter allergies"
              :rows="2"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="Medications" name="medications">
            <a-textarea
              v-model:value="formData.medications"
              placeholder="Enter current medications"
              :rows="2"
            />
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, watch, computed, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import { useUserStore } from '../stores/user';
import { useFamilyStore } from '../stores/family';
import { referenceApi, type Nation } from '../api/reference';
import dayjs, { type Dayjs } from 'dayjs';
import type { User } from '../api/family';

const props = defineProps<{
  open: boolean;
  user?: User | null;
  familyId?: string;
}>();

const emit = defineEmits<{
  'update:open': [value: boolean];
  success: [];
}>();

const userStore = useUserStore();
const familyStore = useFamilyStore();
const formRef = ref();
const nations = ref<Nation[]>([]);
const loadingNations = ref(false);

const isOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value),
});

const formData = ref({
  firstName: '',
  lastName: '',
  dateOfBirth: null as Dayjs | null,
  gender: 'male' as 'male' | 'female' | 'other',
  nationId: '',
  nationalId: '',
  phoneNumber: '',
  email: '',
  address: '',
  relationshipType: 'head' as string,
  medicalHistory: '',
  allergies: '',
  medications: '',
  familyId: '',
});

const rules = {
  firstName: [{ required: true, message: 'Please enter first name' }],
  lastName: [{ required: true, message: 'Please enter last name' }],
  dateOfBirth: [{ required: true, message: 'Please select date of birth' }],
  gender: [{ required: true, message: 'Please select gender' }],
  nationId: [{ required: true, message: 'Please select nation' }],
  familyId: [{ required: true, message: 'Please select family' }],
};

watch(
  () => [props.user, props.familyId],
  ([user, familyId]) => {
    if (user) {
      formData.value = {
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        dateOfBirth: user.dateOfBirth ? dayjs(user.dateOfBirth) : null,
        gender: user.gender,
        nationId: (user as any).nationId || '',
        nationalId: user.nationalId || '',
        phoneNumber: user.phoneNumber || '',
        email: user.email || '',
        address: user.address || '',
        relationshipType: user.relationshipType || 'head',
        medicalHistory: user.medicalHistory || '',
        allergies: user.allergies || '',
        medications: user.medications || '',
        familyId: user.familyId || '',
      };
    } else {
      formData.value = {
        firstName: '',
        lastName: '',
        dateOfBirth: null,
        gender: 'male',
        nationId: '',
        nationalId: '',
        phoneNumber: '',
        email: '',
        address: '',
        relationshipType: 'head',
        medicalHistory: '',
        allergies: '',
        medications: '',
        familyId: familyId || '',
      };
    }
  },
  { immediate: true },
);

const handleSubmit = async () => {
  try {
    await formRef.value.validate();
    const submitData = {
      ...formData.value,
      dateOfBirth: formData.value.dateOfBirth?.format('YYYY-MM-DD'),
    };

    if (props.user) {
      await userStore.updateUser(props.user.id, submitData);
      message.success('User updated successfully');
    } else {
      await userStore.createUser(submitData);
      message.success('User created successfully');
    }
    emit('success');
  } catch (error: any) {
    if (error?.errorFields) {
      return;
    }
    message.error('Failed to save user');
  }
};

const handleCancel = () => {
  isOpen.value = false;
};

const filterNationOption = (input: string, option: any) => {
  const nation = nations.value.find((n) => n.id === option.value);
  if (!nation) return false;
  const searchText = input.toLowerCase();
  return (
    nation.name.toLowerCase().includes(searchText) ||
    (nation.code && nation.code.toLowerCase().includes(searchText))
  );
};

const loadNations = async () => {
  try {
    loadingNations.value = true;
    const response = await referenceApi.getNations();
    nations.value = response.data;
  } catch (error) {
    message.error('Failed to load nations');
  } finally {
    loadingNations.value = false;
  }
};

onMounted(() => {
  if (!props.familyId) {
    familyStore.fetchFamilies();
  }
  loadNations();
});
</script>

