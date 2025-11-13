<template>
  <div class="settings-container">
    <a-card>
      <template #title>
        <h2 class="text-2xl font-bold m-0">Account Settings</h2>
      </template>

      <a-tabs v-model:activeKey="activeTab">
        <a-tab-pane key="password" tab="Change Password">
          <a-form
            ref="passwordFormRef"
            :model="passwordForm"
            :rules="passwordRules"
            layout="vertical"
            @finish="handleChangePassword"
            style="max-width: 500px;"
          >
            <a-form-item label="Current Password" name="currentPassword">
              <a-input-password
                v-model:value="passwordForm.currentPassword"
                placeholder="Enter current password"
              />
            </a-form-item>
            <a-form-item label="New Password" name="newPassword">
              <a-input-password
                v-model:value="passwordForm.newPassword"
                placeholder="Enter new password"
              />
            </a-form-item>
            <a-form-item label="Confirm New Password" name="confirmPassword">
              <a-input-password
                v-model:value="passwordForm.confirmPassword"
                placeholder="Confirm new password"
              />
            </a-form-item>
            <a-form-item>
              <a-button type="primary" html-type="submit" :loading="loading">
                Change Password
              </a-button>
            </a-form-item>
          </a-form>
        </a-tab-pane>

        <a-tab-pane key="email" tab="Change Email">
          <a-form
            ref="emailFormRef"
            :model="emailForm"
            :rules="emailRules"
            layout="vertical"
            @finish="handleChangeEmail"
            style="max-width: 500px;"
          >
            <a-form-item label="Current Email">
              <a-input :value="authStore.user?.email" disabled />
            </a-form-item>
            <a-form-item label="New Email" name="newEmail">
              <a-input
                v-model:value="emailForm.newEmail"
                type="email"
                placeholder="Enter new email"
              />
            </a-form-item>
            <a-form-item label="Password" name="password">
              <a-input-password
                v-model:value="emailForm.password"
                placeholder="Enter your password to confirm"
              />
            </a-form-item>
            <a-form-item>
              <a-button type="primary" html-type="submit" :loading="loading">
                Change Email
              </a-button>
            </a-form-item>
          </a-form>
        </a-tab-pane>

        <a-tab-pane key="profile" tab="Profile Picture">
          <div style="max-width: 500px;">
            <a-upload
              :before-upload="beforeUpload"
              :custom-request="handleUpload"
              :show-upload-list="false"
              accept="image/*"
              :max-count="1"
            >
              <div style="text-align: center;">
                <a-avatar
                  :size="120"
                  :src="profilePictureUrl"
                  style="margin-bottom: 16px;"
                >
                  <template #icon><UserOutlined /></template>
                </a-avatar>
                <div>
                  <a-button type="primary">
                    <UploadOutlined /> Upload Picture
                  </a-button>
                </div>
                <div style="margin-top: 8px; color: #999; font-size: 12px;">
                  JPG, PNG or GIF. Max size: 5MB
                </div>
              </div>
            </a-upload>
          </div>
        </a-tab-pane>
      </a-tabs>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { message } from 'ant-design-vue';
import { useAuthStore } from '../stores/auth';
import { authApi } from '../api/auth';
import { UploadOutlined, UserOutlined } from '@ant-design/icons-vue';
import type { UploadProps } from 'ant-design-vue';
import apiClient from '../api/client';

const authStore = useAuthStore();
const activeTab = ref('password');
const loading = ref(false);
const passwordFormRef = ref();
const emailFormRef = ref();

const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
});

const emailForm = ref({
  newEmail: '',
  password: '',
});

const passwordRules = {
  currentPassword: [{ required: true, message: 'Please enter current password' }],
  newPassword: [
    { required: true, message: 'Please enter new password' },
    { min: 6, message: 'Password must be at least 6 characters' },
  ],
  confirmPassword: [
    { required: true, message: 'Please confirm new password' },
    {
      validator: (_rule: any, value: string) => {
        if (value !== passwordForm.value.newPassword) {
          return Promise.reject('Passwords do not match');
        }
        return Promise.resolve();
      },
    },
  ],
};

const emailRules = {
  newEmail: [
    { required: true, message: 'Please enter new email' },
    { type: 'email', message: 'Please enter a valid email' },
  ],
  password: [{ required: true, message: 'Please enter your password' }],
};

const profilePictureUrl = computed(() => {
  const user = authStore.user;
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
  if (user?.user?.profilePicture) {
    // Profile picture path already includes /api/uploads, so use base URL
    return `${apiUrl}${user.user.profilePicture}`;
  }
  if (user?.doctor?.profilePicture) {
    return `${apiUrl}${user.doctor.profilePicture}`;
  }
  return null;
});

const handleChangePassword = async () => {
  try {
    await passwordFormRef.value.validate();
    loading.value = true;
    await authApi.changePassword({
      currentPassword: passwordForm.value.currentPassword,
      newPassword: passwordForm.value.newPassword,
    });
    message.success('Password changed successfully');
    passwordFormRef.value.resetFields();
  } catch (error: any) {
    if (error?.errorFields) {
      return;
    }
    message.error(error.response?.data?.message || 'Failed to change password');
  } finally {
    loading.value = false;
  }
};

const handleChangeEmail = async () => {
  try {
    await emailFormRef.value.validate();
    loading.value = true;
    const response = await authApi.changeEmail({
      newEmail: emailForm.value.newEmail,
      password: emailForm.value.password,
    });
    message.success('Email changed successfully');
    // Update auth store
    if (authStore.user) {
      authStore.user.email = response.data.email;
    }
    emailFormRef.value.resetFields();
  } catch (error: any) {
    if (error?.errorFields) {
      return;
    }
    message.error(error.response?.data?.message || 'Failed to change email');
  } finally {
    loading.value = false;
  }
};

const beforeUpload: UploadProps['beforeUpload'] = (file) => {
  const isImage = file.type.startsWith('image/');
  if (!isImage) {
    message.error('You can only upload image files!');
    return false;
  }
  const isLt5M = file.size / 1024 / 1024 < 5;
  if (!isLt5M) {
    message.error('Image must be smaller than 5MB!');
    return false;
  }
  // Return true to allow upload, custom-request will handle it
  return true;
};

const handleUpload = async (options: any) => {
  const formData = new FormData();
  formData.append('file', options.file);

  try {
    loading.value = true;
    // The interceptor will handle Content-Type removal for FormData
    const response = await apiClient.post('/upload/profile-picture', formData);
    message.success('Profile picture uploaded successfully');
    // Refresh user data to get updated profile picture
    await authStore.initAuth();
  } catch (error: any) {
    console.error('Upload error:', error);
    const errorMessage = error.response?.data?.message || error.response?.data?.error || error.message || 'Failed to upload profile picture';
    message.error(errorMessage);
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.settings-container {
  max-width: 1200px;
  margin: 0 auto;
}
</style>

