<template>
  <a-modal
    v-model:open="isOpen"
    :title="doctor ? 'Edit Doctor' : 'Create Doctor'"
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
          <a-form-item label="Specialization" name="specialization">
            <a-input
              v-model:value="formData.specialization"
              placeholder="Enter specialization"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="License Number" name="licenseNumber">
            <a-input
              v-model:value="formData.licenseNumber"
              placeholder="Enter license number"
            />
          </a-form-item>
        </a-col>
      </a-row>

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

      <a-form-item label="Bio" name="bio">
        <a-textarea
          v-model:value="formData.bio"
          placeholder="Enter bio"
          :rows="3"
        />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { message } from 'ant-design-vue';
import { useDoctorStore } from '../stores/doctor';
import type { Doctor } from '../api/family';

const props = defineProps<{
  open: boolean;
  doctor?: Doctor | null;
}>();

const emit = defineEmits<{
  'update:open': [value: boolean];
  success: [];
}>();

const doctorStore = useDoctorStore();
const formRef = ref();

const isOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value),
});

const formData = ref({
  firstName: '',
  lastName: '',
  specialization: '',
  licenseNumber: '',
  phoneNumber: '',
  email: '',
  address: '',
  bio: '',
});

const rules = {
  firstName: [{ required: true, message: 'Please enter first name' }],
  lastName: [{ required: true, message: 'Please enter last name' }],
  specialization: [{ required: true, message: 'Please enter specialization' }],
  licenseNumber: [{ required: true, message: 'Please enter license number' }],
};

watch(
  () => props.doctor,
  (doctor) => {
    if (doctor) {
      formData.value = {
        firstName: doctor.firstName || '',
        lastName: doctor.lastName || '',
        specialization: doctor.specialization || '',
        licenseNumber: doctor.licenseNumber || '',
        phoneNumber: doctor.phoneNumber || '',
        email: doctor.email || '',
        address: doctor.address || '',
        bio: doctor.bio || '',
      };
    } else {
      formData.value = {
        firstName: '',
        lastName: '',
        specialization: '',
        licenseNumber: '',
        phoneNumber: '',
        email: '',
        address: '',
        bio: '',
      };
    }
  },
  { immediate: true },
);

const handleSubmit = async () => {
  try {
    await formRef.value.validate();
    if (props.doctor) {
      await doctorStore.updateDoctor(props.doctor.id, formData.value);
      message.success('Doctor updated successfully');
    } else {
      await doctorStore.createDoctor(formData.value);
      message.success('Doctor created successfully');
    }
    emit('success');
  } catch (error: any) {
    if (error?.errorFields) {
      return;
    }
    message.error('Failed to save doctor');
  }
};

const handleCancel = () => {
  isOpen.value = false;
};
</script>

