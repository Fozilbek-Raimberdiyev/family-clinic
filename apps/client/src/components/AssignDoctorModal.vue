<template>
  <a-modal
    v-model:open="isOpen"
    title="Assign Doctor to Family"
    @ok="handleSubmit"
    @cancel="handleCancel"
  >
    <a-form layout="vertical">
      <a-form-item label="Select Doctor">
        <a-select
          v-model:value="selectedDoctorId"
          placeholder="Select a doctor"
          :loading="doctorStore.loading"
          show-search
          :filter-option="filterOption"
        >
          <a-select-option
            v-for="doctor in availableDoctors"
            :key="doctor.id"
            :value="doctor.id"
          >
            {{ doctor.firstName }} {{ doctor.lastName }} - {{ doctor.specialization }}
          </a-select-option>
        </a-select>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, watch, computed, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import { useDoctorStore } from '../stores/doctor';
import { useFamilyStore } from '../stores/family';
import { familyApi } from '../api/family';
import type { Doctor } from '../api/family';

const props = defineProps<{
  open: boolean;
  familyId?: string;
  assignedDoctors?: Doctor[];
}>();

const emit = defineEmits<{
  'update:open': [value: boolean];
  success: [];
}>();

const doctorStore = useDoctorStore();
const familyStore = useFamilyStore();
const selectedDoctorId = ref<string | null>(null);

const isOpen = computed({
  get: () => props.open,
  set: (value) => emit('update:open', value),
});

const assignedDoctorIds = computed(() => {
  return props.assignedDoctors?.map((d) => d.id) || [];
});

const availableDoctors = computed(() => {
  return doctorStore.doctors.filter(
    (doctor) => !assignedDoctorIds.value.includes(doctor.id),
  );
});

const filterOption = (input: string, option: any) => {
  const doctor = doctorStore.doctors.find((d) => d.id === option.value);
  if (!doctor) return false;
  const searchText = input.toLowerCase();
  return (
    doctor.firstName.toLowerCase().includes(searchText) ||
    doctor.lastName.toLowerCase().includes(searchText) ||
    doctor.specialization.toLowerCase().includes(searchText)
  );
};

onMounted(() => {
  if (doctorStore.doctors.length === 0) {
    doctorStore.fetchDoctors();
  }
});

watch(
  () => props.open,
  (open) => {
    if (open) {
      selectedDoctorId.value = null;
    }
  },
);

const handleSubmit = async () => {
  if (!selectedDoctorId.value || !props.familyId) {
    message.warning('Please select a doctor');
    return;
  }

  try {
    // Use the API endpoint directly
    await familyApi.assignDoctor(props.familyId, selectedDoctorId.value);
    message.success('Doctor assigned successfully');
    emit('success');
  } catch (error: any) {
    message.error(error.response?.data?.message || 'Failed to assign doctor');
  }
};

const handleCancel = () => {
  isOpen.value = false;
  selectedDoctorId.value = null;
};
</script>

