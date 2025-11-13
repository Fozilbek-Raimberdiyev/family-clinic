<template>
  <a-modal
    v-model:open="isOpen"
    :title="family ? 'Edit Family' : 'Create Family'"
    @ok="handleSubmit"
    @cancel="handleCancel"
  >
    <a-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      layout="vertical"
    >
      <a-form-item label="Family Name" name="name">
        <a-input v-model:value="formData.name" placeholder="Enter family name" />
      </a-form-item>

      <a-form-item label="Phone Number" name="phoneNumber">
        <a-input
          v-model:value="formData.phoneNumber"
          placeholder="Enter phone number"
        />
      </a-form-item>

      <a-form-item label="Address" name="address">
        <a-textarea
          v-model:value="formData.address"
          placeholder="Enter address"
          :rows="2"
        />
      </a-form-item>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="City" name="city">
            <a-input v-model:value="formData.city" placeholder="Enter city" />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="Postal Code" name="postalCode">
            <a-input
              v-model:value="formData.postalCode"
              placeholder="Enter postal code"
            />
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { message } from 'ant-design-vue';
import { useFamilyStore } from '../stores/family';
import type { Family } from '../api/family';

const props = defineProps<{
  open: boolean;
  family?: Family | null;
}>();

const emit = defineEmits<{
  'update:open': [value: boolean];
  success: [];
}>();

const familyStore = useFamilyStore();
const formRef = ref();

const isOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value),
});

const formData = ref({
  name: '',
  phoneNumber: '',
  address: '',
  city: '',
  postalCode: '',
});

const rules = {
  name: [{ required: true, message: 'Please enter family name' }],
};

watch(
  () => props.family,
  (family) => {
    if (family) {
      formData.value = {
        name: family.name || '',
        phoneNumber: family.phoneNumber || '',
        address: family.address || '',
        city: family.city || '',
        postalCode: family.postalCode || '',
      };
    } else {
      formData.value = {
        name: '',
        phoneNumber: '',
        address: '',
        city: '',
        postalCode: '',
      };
    }
  },
  { immediate: true },
);

const handleSubmit = async () => {
  try {
    await formRef.value.validate();
    if (props.family) {
      await familyStore.updateFamily(props.family.id, formData.value);
      message.success('Family updated successfully');
    } else {
      await familyStore.createFamily(formData.value);
      message.success('Family created successfully');
    }
    emit('success');
  } catch (error: any) {
    if (error?.errorFields) {
      return;
    }
    message.error('Failed to save family');
  }
};

const handleCancel = () => {
  isOpen.value = false;
};
</script>

