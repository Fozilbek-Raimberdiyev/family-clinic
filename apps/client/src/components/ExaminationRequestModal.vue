<template>
  <a-modal
    v-model:open="isOpen"
    title="Tibbiy ko'rik so'rovi yaratish"
    @ok="handleSubmit"
    @cancel="handleCancel"
    okText="Yaratish"
    cancelText="Bekor qilish"
    width="600px"
  >
    <a-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      layout="vertical"
    >
      <a-form-item label="Be'mor" name="patientId">
        <a-select
          v-model:value="formData.patientId"
          placeholder="Be'morni tanlang"
          show-search
          :filter-option="filterOption"
        >
          <a-select-option
            v-for="patient in patients"
            :key="patient.id"
            :value="patient.id"
          >
            {{ patient.firstName }} {{ patient.lastName }} - {{ patient.family?.name }}
          </a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Sabab" name="reason">
        <a-textarea
          v-model:value="formData.reason"
          placeholder="Tibbiy ko'rik uchun sabab"
          :rows="3"
        />
      </a-form-item>

      <a-form-item label="Izoh" name="notes">
        <a-textarea
          v-model:value="formData.notes"
          placeholder="Qo'shimcha qaydlar"
          :rows="2"
        />
      </a-form-item>

      <a-form-item label="Rejalashtirilgan sana" name="scheduledDate">
        <a-date-picker
          v-model:value="formData.scheduledDate"
          style="width: 100%"
          format="YYYY-MM-DD"
          show-time
          placeholder="Sana tanlang"
        />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { message } from 'ant-design-vue';
import { medicalExaminationApi } from '../api/medical-examination';
import dayjs, { type Dayjs } from 'dayjs';

const props = defineProps<{
  open: boolean;
  patients: any[];
}>();

const emit = defineEmits<{
  'update:open': [value: boolean];
  success: [];
}>();

const formRef = ref();

const isOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value),
});

const formData = ref({
  patientId: '',
  reason: '',
  notes: '',
  scheduledDate: null as Dayjs | null,
});

const rules = {
  patientId: [{ required: true, message: 'Please select a patient' }],
};

watch(
  () => props.open,
  (open) => {
    if (open) {
      formData.value = {
        patientId: '',
        reason: '',
        notes: '',
        scheduledDate: null,
      };
    }
  },
);

const filterOption = (input: string, option: any) => {
  const patient = props.patients.find((p) => p.id === option.value);
  if (!patient) return false;
  const searchText = input.toLowerCase();
  return (
    patient.firstName.toLowerCase().includes(searchText) ||
    patient.lastName.toLowerCase().includes(searchText) ||
    patient.family?.name.toLowerCase().includes(searchText)
  );
};

const handleSubmit = async () => {
  try {
    await formRef.value.validate();
    const submitData = {
      ...formData.value,
      scheduledDate: formData.value.scheduledDate?.format('YYYY-MM-DD HH:mm:ss'),
    };
    await medicalExaminationApi.createRequest(submitData);
    message.success('Examination request created successfully');
    emit('success');
  } catch (error: any) {
    if (error?.errorFields) {
      return;
    }
    message.error('Failed to create examination request');
  }
};

const handleCancel = () => {
  isOpen.value = false;
};
</script>

