<template>
  <div class="admin-user-management-container">
    <a-card class="mb-6">
      <template #title>
        <h2 class="text-2xl font-bold m-0">Be'mor & Shifokor boshqaruvi</h2>
      </template>
      <a-tabs v-model:activeKey="activeTab">
        <a-tab-pane key="patient" tab="Be'mor qo'shish">
          <a-form
            ref="patientFormRef"
            :model="patientForm"
            :rules="patientRules"
            layout="vertical"
            @finish="handleCreatePatient"
          >
            <a-row :gutter="16">
              <a-col :span="12">
                <a-form-item label="Email" name="email">
                  <a-input v-model:value="patientForm.email" placeholder="Enter email" />
                </a-form-item>
              </a-col>
              <a-col :span="12">
                <a-form-item label="Password" name="password">
                  <a-input-password
                    v-model:value="patientForm.password"
                    placeholder="Enter password"
                  />
                </a-form-item>
              </a-col>
            </a-row>

            <a-row :gutter="16">
              <a-col :span="12">
                <a-form-item label="First Name" name="firstName">
                  <a-input v-model:value="patientForm.firstName" placeholder="First name" />
                </a-form-item>
              </a-col>
              <a-col :span="12">
                <a-form-item label="Last Name" name="lastName">
                  <a-input v-model:value="patientForm.lastName" placeholder="Last name" />
                </a-form-item>
              </a-col>
            </a-row>

            <a-row :gutter="16">
              <a-col :span="12">
                <a-form-item label="Date of Birth" name="dateOfBirth">
                  <a-date-picker
                    v-model:value="patientForm.dateOfBirth"
                    style="width: 100%"
                    format="YYYY-MM-DD"
                  />
                </a-form-item>
              </a-col>
              <a-col :span="12">
                <a-form-item label="Gender" name="gender">
                  <a-select v-model:value="patientForm.gender" placeholder="Select gender">
                    <a-select-option value="male">Male</a-select-option>
                    <a-select-option value="female">Female</a-select-option>
                    <a-select-option value="other">Other</a-select-option>
                  </a-select>
                </a-form-item>
              </a-col>
            </a-row>

            <a-row :gutter="16">
              <a-col :span="12">
                <a-form-item label="National ID" name="nationalId">
                  <a-input v-model:value="patientForm.nationalId" placeholder="National ID" />
                </a-form-item>
              </a-col>
              <a-col :span="12">
                <a-form-item label="Family" name="familyId">
                  <a-select
                    v-model:value="patientForm.familyId"
                    placeholder="Select family"
                    show-search
                    :filter-option="filterFamilyOption"
                  >
                    <a-select-option
                      v-for="family in families"
                      :key="family.id"
                      :value="family.id"
                    >
                      {{ family.name }}
                    </a-select-option>
                  </a-select>
                </a-form-item>
              </a-col>
            </a-row>

            <a-form-item>
              <a-button type="primary" html-type="submit" :loading="loading">
                Be'mor yaratish
              </a-button>
            </a-form-item>
          </a-form>
        </a-tab-pane>

        <a-tab-pane key="doctor" tab="Shifokor qo'shish">
          <a-form
            ref="doctorFormRef"
            :model="doctorForm"
            :rules="doctorRules"
            layout="vertical"
            @finish="handleCreateDoctor"
          >
            <a-row :gutter="16">
              <a-col :span="12">
                <a-form-item label="Email" name="email">
                  <a-input v-model:value="doctorForm.email" placeholder="Enter email" />
                </a-form-item>
              </a-col>
              <a-col :span="12">
                <a-form-item label="Password" name="password">
                  <a-input-password
                    v-model:value="doctorForm.password"
                    placeholder="Enter password"
                  />
                </a-form-item>
              </a-col>
            </a-row>

            <a-row :gutter="16">
              <a-col :span="12">
                <a-form-item label="First Name" name="doctorFirstName">
                  <a-input v-model:value="doctorForm.doctorFirstName" placeholder="First name" />
                </a-form-item>
              </a-col>
              <a-col :span="12">
                <a-form-item label="Last Name" name="doctorLastName">
                  <a-input v-model:value="doctorForm.doctorLastName" placeholder="Last name" />
                </a-form-item>
              </a-col>
            </a-row>

            <a-row :gutter="16">
              <a-col :span="12">
                <a-form-item label="Specialization" name="specialization">
                  <a-input
                    v-model:value="doctorForm.specialization"
                    placeholder="Specialization"
                  />
                </a-form-item>
              </a-col>
              <a-col :span="12">
                <a-form-item label="License Number" name="licenseNumber">
                  <a-input
                    v-model:value="doctorForm.licenseNumber"
                    placeholder="License number"
                  />
                </a-form-item>
              </a-col>
            </a-row>

            <a-form-item label="Bio" name="bio">
              <a-textarea v-model:value="doctorForm.bio" placeholder="Bio" :rows="3" />
            </a-form-item>

            <a-form-item>
              <a-button type="primary" html-type="submit" :loading="loading">
                Shifokor yaratish
              </a-button>
            </a-form-item>
          </a-form>
        </a-tab-pane>

        <a-tab-pane key="attach" tab="Be'morni shifokorga biriktirish">
          <a-form
            ref="attachFormRef"
            :model="attachForm"
            :rules="attachRules"
            layout="vertical"
            @finish="handleAttach"
          >
            <a-form-item label="Patient" name="patientId">
              <a-select
                v-model:value="attachForm.patientId"
                placeholder="Select patient"
                show-search
                :filter-option="filterPatientOption"
              >
                <a-select-option
                  v-for="user in users"
                  :key="user.id"
                  :value="user.id"
                >
                  {{ user.firstName }} {{ user.lastName }} - {{ user.family?.name }}
                </a-select-option>
              </a-select>
            </a-form-item>

            <a-form-item label="Doctor" name="doctorId">
              <a-select
                v-model:value="attachForm.doctorId"
                placeholder="Select doctor"
                show-search
                :filter-option="filterDoctorOption"
              >
                <a-select-option
                  v-for="doctor in doctors"
                  :key="doctor.id"
                  :value="doctor.id"
                >
                  Dr. {{ doctor.firstName }} {{ doctor.lastName }} - {{ doctor.specialization }}
                </a-select-option>
              </a-select>
            </a-form-item>

            <a-form-item>
              <a-button type="primary" html-type="submit" :loading="loading">
                Biriktirish
              </a-button>
            </a-form-item>
          </a-form>
        </a-tab-pane>

        <a-tab-pane key="attach-family" tab="Shifokorni oilaga biriktirish">
          <a-form
            ref="attachFamilyFormRef"
            :model="attachFamilyForm"
            :rules="attachFamilyRules"
            layout="vertical"
            @finish="handleAttachFamily"
          >
            <a-form-item label="Family" name="familyId">
              <a-select
                v-model:value="attachFamilyForm.familyId"
                placeholder="Select family"
                show-search
                :filter-option="filterFamilyOption"
              >
                <a-select-option
                  v-for="family in families"
                  :key="family.id"
                  :value="family.id"
                >
                  {{ family.name }}
                </a-select-option>
              </a-select>
            </a-form-item>

            <a-form-item label="Doctor" name="doctorId">
              <a-select
                v-model:value="attachFamilyForm.doctorId"
                placeholder="Select doctor"
                show-search
                :filter-option="filterDoctorOption"
              >
                <a-select-option
                  v-for="doctor in doctors"
                  :key="doctor.id"
                  :value="doctor.id"
                >
                  Dr. {{ doctor.firstName }} {{ doctor.lastName }} - {{ doctor.specialization }}
                </a-select-option>
              </a-select>
            </a-form-item>

            <a-form-item>
              <a-button type="primary" html-type="submit" :loading="loading">
                Biriktirish
              </a-button>
            </a-form-item>
          </a-form>
        </a-tab-pane>
      </a-tabs>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import { adminApi } from '../api/auth';
import apiClient from '../api/client';
import dayjs, { type Dayjs } from 'dayjs';

const activeTab = ref('patient');
const loading = ref(false);
const families = ref([]);
const users = ref([]);
const doctors = ref([]);

const patientFormRef = ref();
const doctorFormRef = ref();
const attachFormRef = ref();
const attachFamilyFormRef = ref();

const patientForm = ref({
  email: '',
  password: '',
  firstName: '',
  lastName: '',
  dateOfBirth: null as Dayjs | null,
  gender: 'male',
  nationalId: '',
  familyId: '',
});

const doctorForm = ref({
  email: '',
  password: '',
  doctorFirstName: '',
  doctorLastName: '',
  specialization: '',
  licenseNumber: '',
  bio: '',
});

const attachForm = ref({
  patientId: '',
  doctorId: '',
});

const attachFamilyForm = ref({
  familyId: '',
  doctorId: '',
});

const patientRules = {
  email: [{ required: true, message: 'Please enter email', type: 'email' }],
  password: [{ required: true, message: 'Please enter password', min: 6 }],
  firstName: [{ required: true, message: 'Please enter first name' }],
  lastName: [{ required: true, message: 'Please enter last name' }],
  dateOfBirth: [{ required: true, message: 'Please select date of birth' }],
  gender: [{ required: true, message: 'Please select gender' }],
  nationalId: [{ required: true, message: 'Please enter national ID' }],
  familyId: [{ required: true, message: 'Please select family' }],
};

const doctorRules = {
  email: [{ required: true, message: 'Please enter email', type: 'email' }],
  password: [{ required: true, message: 'Please enter password', min: 6 }],
  doctorFirstName: [{ required: true, message: 'Please enter first name' }],
  doctorLastName: [{ required: true, message: 'Please enter last name' }],
  specialization: [{ required: true, message: 'Please enter specialization' }],
  licenseNumber: [{ required: true, message: 'Please enter license number' }],
};

const attachRules = {
  patientId: [{ required: true, message: 'Please select patient' }],
  doctorId: [{ required: true, message: 'Please select doctor' }],
};

const attachFamilyRules = {
  familyId: [{ required: true, message: 'Please select family' }],
  doctorId: [{ required: true, message: 'Please select doctor' }],
};

onMounted(async () => {
  await loadData();
});

const loadData = async () => {
  try {
    const [familiesRes, adminRes] = await Promise.all([
      apiClient.get('/families'),
      adminApi.getAllUsers(),
    ]);
    families.value = familiesRes.data;
    users.value = adminRes.data.users || [];
    doctors.value = adminRes.data.doctors || [];
  } catch (error) {
    message.error('Failed to load data');
  }
};

const handleCreatePatient = async () => {
  try {
    await patientFormRef.value.validate();
    loading.value = true;

    const submitData = {
      ...patientForm.value,
      role: 'patient',
      dateOfBirth: patientForm.value.dateOfBirth?.format('YYYY-MM-DD'),
    };

    await adminApi.createUser(submitData);
    message.success('Patient created successfully');
    patientFormRef.value.resetFields();
    await loadData();
  } catch (error: any) {
    message.error(error.response?.data?.message || 'Failed to create patient');
  } finally {
    loading.value = false;
  }
};

const handleCreateDoctor = async () => {
  try {
    await doctorFormRef.value.validate();
    loading.value = true;

    const submitData = {
      ...doctorForm.value,
      role: 'doctor',
    };

    await adminApi.createUser(submitData);
    message.success('Doctor created successfully');
    doctorFormRef.value.resetFields();
    await loadData();
  } catch (error: any) {
    message.error(error.response?.data?.message || 'Failed to create doctor');
  } finally {
    loading.value = false;
  }
};

const handleAttach = async () => {
  try {
    await attachFormRef.value.validate();
    loading.value = true;

    await adminApi.attachPatientToDoctor(attachForm.value);
    message.success('Patient attached to doctor successfully');
    attachFormRef.value.resetFields();
    await loadData();
  } catch (error: any) {
    message.error(error.response?.data?.message || 'Failed to attach patient to doctor');
  } finally {
    loading.value = false;
  }
};

const handleAttachFamily = async () => {
  try {
    await attachFamilyFormRef.value.validate();
    loading.value = true;

    await adminApi.attachFamilyToDoctor(attachFamilyForm.value);
    message.success('Family attached to doctor successfully');
    attachFamilyFormRef.value.resetFields();
    await loadData();
  } catch (error: any) {
    message.error(error.response?.data?.message || 'Failed to attach family to doctor');
  } finally {
    loading.value = false;
  }
};

const filterFamilyOption = (input: string, option: any) => {
  const family = families.value.find((f: any) => f.id === option.value);
  return family?.name.toLowerCase().includes(input.toLowerCase());
};

const filterPatientOption = (input: string, option: any) => {
  const user = users.value.find((u: any) => u.id === option.value);
  if (!user) return false;
  const searchText = input.toLowerCase();
  return (
    user.firstName.toLowerCase().includes(searchText) ||
    user.lastName.toLowerCase().includes(searchText) ||
    user.family?.name.toLowerCase().includes(searchText)
  );
};

const filterDoctorOption = (input: string, option: any) => {
  const doctor = doctors.value.find((d: any) => d.id === option.value);
  if (!doctor) return false;
  const searchText = input.toLowerCase();
  return (
    doctor.firstName.toLowerCase().includes(searchText) ||
    doctor.lastName.toLowerCase().includes(searchText) ||
    doctor.specialization.toLowerCase().includes(searchText)
  );
};
</script>

<style scoped>
.admin-user-management-container {
  max-width: 1200px;
  margin: 0 auto;
}
</style>

