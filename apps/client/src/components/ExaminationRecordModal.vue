<template>
  <a-modal
    v-model:open="isOpen"
    title="Create Examination Record"
    @ok="handleSubmit"
    @cancel="handleCancel"
    width="800px"
  >
    <a-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      layout="vertical"
    >
      <a-form-item label="Patient" name="patientId">
        <a-select
          v-model:value="formData.patientId"
          placeholder="Select patient"
          :disabled="!!request"
        >
          <a-select-option
            v-for="patient in patients"
            :key="patient.id"
            :value="patient.id"
          >
            {{ patient.firstName }} {{ patient.lastName }}
          </a-select-option>
        </a-select>
      </a-form-item>

      <a-row :gutter="16">
        <a-col :span="12">
          <a-form-item label="Examination Date" name="examinationDate">
            <a-date-picker
              v-model:value="formData.examinationDate"
              style="width: 100%"
              format="YYYY-MM-DD"
              show-time
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item label="Blood Pressure" name="bloodPressure">
            <a-input v-model:value="formData.bloodPressure" placeholder="e.g., 120/80" />
          </a-form-item>
        </a-col>
      </a-row>

      <a-row :gutter="16">
        <a-col :span="8">
          <a-form-item label="Temperature (°C)" name="temperature">
            <a-input-number
              v-model:value="formData.temperature"
              style="width: 100%"
              :min="30"
              :max="45"
              :step="0.1"
            />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="Weight (kg)" name="weight">
            <a-input-number
              v-model:value="formData.weight"
              style="width: 100%"
              :min="0"
              :step="0.1"
            />
          </a-form-item>
        </a-col>
        <a-col :span="8">
          <a-form-item label="Height (cm)" name="height">
            <a-input-number
              v-model:value="formData.height"
              style="width: 100%"
              :min="0"
              :step="0.1"
            />
          </a-form-item>
        </a-col>
      </a-row>

      <a-form-item label="Symptoms" name="symptoms">
        <a-textarea
          v-model:value="formData.symptoms"
          placeholder="Describe symptoms"
          :rows="3"
        />
      </a-form-item>

      <a-form-item label="Diagnosis" name="diagnosis">
        <a-textarea
          v-model:value="formData.diagnosis"
          placeholder="Enter diagnosis"
          :rows="3"
        />
      </a-form-item>

      <a-form-item label="Examination Notes" name="examinationNotes">
        <a-textarea
          v-model:value="formData.examinationNotes"
          placeholder="Examination notes"
          :rows="3"
        />
      </a-form-item>

      <a-form-item label="Treatment" name="treatment">
        <a-textarea
          v-model:value="formData.treatment"
          placeholder="Treatment plan"
          :rows="3"
        />
      </a-form-item>

      <a-form-item label="Prescriptions" name="prescriptions">
        <a-textarea
          v-model:value="formData.prescriptions"
          placeholder="Prescribed medications"
          :rows="2"
        />
      </a-form-item>

      <a-form-item label="Recommendations" name="recommendations">
        <a-textarea
          v-model:value="formData.recommendations"
          placeholder="Recommendations for patient"
          :rows="2"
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
  request?: any;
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
  requestId: '',
  diagnosis: '',
  symptoms: '',
  examinationNotes: '',
  treatment: '',
  prescriptions: '',
  recommendations: '',
  examinationDate: dayjs() as Dayjs | null,
  bloodPressure: '',
  temperature: null as number | null,
  weight: null as number | null,
  height: null as number | null,
});

const rules = {
  patientId: [{ required: true, message: 'Please select a patient' }],
  diagnosis: [{ required: true, message: 'Please enter diagnosis' }],
  examinationDate: [{ required: true, message: 'Please select examination date' }],
};

watch(
  () => [props.open, props.request],
  ([open, request]) => {
    if (open) {
      if (request) {
        formData.value = {
          patientId: request.patientId,
          requestId: request.id,
          diagnosis: '',
          symptoms: '',
          examinationNotes: '',
          treatment: '',
          prescriptions: '',
          recommendations: '',
          examinationDate: dayjs(),
          bloodPressure: '',
          temperature: null,
          weight: null,
          height: null,
        };
      } else {
        formData.value = {
          patientId: '',
          requestId: '',
          diagnosis: '',
          symptoms: '',
          examinationNotes: '',
          treatment: '',
          prescriptions: '',
          recommendations: '',
          examinationDate: dayjs(),
          bloodPressure: '',
          temperature: null,
          weight: null,
          height: null,
        };
      }
    }
  },
);

const handleSubmit = async () => {
  try {
    await formRef.value.validate();
    const submitData = {
      ...formData.value,
      examinationDate: formData.value.examinationDate?.format('YYYY-MM-DD HH:mm:ss'),
    };
    await medicalExaminationApi.createRecord(submitData);
    message.success('Examination record created successfully');
    emit('success');
  } catch (error: any) {
    if (error?.errorFields) {
      return;
    }
    message.error('Failed to create examination record');
  }
};

const handleCancel = () => {
  isOpen.value = false;
};
</script>

