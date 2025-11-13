<template>
  <div class="login-container">
    <a-card class="login-card" :bordered="false">
      <template #title>
        <h2 class="text-center text-2xl font-bold">Login</h2>
      </template>
      <a-form @submit.prevent
        :model="formData"
        :rules="rules"
        @finish="handleSubmit"
        layout="vertical"
      >
        <a-form-item label="Email" name="email">
          <a-input
            v-model:value="formData.email"
            type="email"
            placeholder="Enter your email"
            size="large"
          />
        </a-form-item>
        <a-form-item label="Password" name="password">
          <a-input-password
            v-model:value="formData.password"
            placeholder="Enter your password"
            size="large"
          />
        </a-form-item>
        <a-form-item>
          <a-button
            type="primary"
            html-type="submit"
            size="large"
            block
            :loading="authStore.loading"
          >
            Kirish
          </a-button>
        </a-form-item>
      </a-form>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { message } from 'ant-design-vue';

const router = useRouter();
const authStore = useAuthStore();

const formData = ref({
  email: '',
  password: '',
});

const rules = {
  email: [{ required: true, message: 'Please enter your email', type: 'email' }],
  password: [{ required: true, message: 'Please enter your password' }],
};

const handleSubmit = async () => {
  try {
    await authStore.login(formData.value);
    message.success('Login successful');
    
    // Redirect based on role
    const role = authStore.userRole;
    if (role === 'doctor') {
      router.push('/portal/doctor');
    } else if (role === 'patient') {
      router.push('/portal/patient');
    } else if (role === 'admin') {
      router.push('/portal/admin');
    } else {
      router.push('/');
    }
  } catch (error: any) {
    message.error(error.response?.data?.message || 'Login failed');
  }
};
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  width: 100%;
  max-width: 400px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}
</style>

