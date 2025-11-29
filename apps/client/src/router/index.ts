import { createRouter, createWebHistory } from 'vue-router';
import { requireRole } from './guards';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/Login.vue'),
      meta: { public: true },
    },

    // Doctor portal
    {
      path: '/portal/doctor',
      component: () => import('../components/DoctorPortalLayout.vue'),
      beforeEnter: requireRole(['doctor']),
      children: [
        {
          path: '',
          name: 'doctor-dashboard',
          component: () => import('../views/doctor/DoctorDashboard.vue'),
        },
        {
          path: 'patients',
          name: 'doctor-patients',
          component: () => import('../views/doctor/DoctorPatients.vue'),
        },
        {
          path: 'families',
          name: 'doctor-families',
          component: () => import('../views/doctor/DoctorFamilies.vue'),
        },
        {
          path: 'requests',
          name: 'doctor-requests',
          component: () => import('../views/doctor/DoctorRequests.vue'),
        },
        {
          path: 'records',
          name: 'doctor-records',
          component: () => import('../views/doctor/DoctorRecords.vue'),
        },
        {
          path: 'settings',
          name: 'doctor-settings',
          component: () => import('../views/Settings.vue'),
        },
      ],
    },

    // Patient portal
    {
      path: '/portal/patient',
      component: () => import('../components/PatientPortalLayout.vue'),
      beforeEnter: requireRole(['patient']),
      children: [
        {
          path: '',
          name: 'patient-dashboard',
          component: () => import('../views/patient/PatientDashboard.vue'),
        },
        {
          path: 'profile',
          name: 'patient-profile',
          component: () => import('../views/patient/PatientProfile.vue'),
        },
        {
          path: 'requests',
          name: 'patient-requests',
          component: () => import('../views/patient/PatientRequests.vue'),
        },
        {
          path: 'records',
          name: 'patient-records',
          component: () => import('../views/patient/PatientRecords.vue'),
        },
        {
          path: 'settings',
          name: 'patient-settings',
          component: () => import('../views/Settings.vue'),
        },
      ],
    },

    // Admin portal
    {
      path: '/portal/admin',
      component: () => import('../components/AdminPortalLayout.vue'),
      beforeEnter: requireRole(['admin']),
      children: [
        {
          path: '',
          name: 'admin-portal',
          component: () => import('../views/AdminPortal.vue'),
        },
        {
          path: 'dashboard',
          name: 'admin-dashboard',
          component: () => import('../views/AdminDashboard.vue'),
        },
        {
          path: 'settings',
          name: 'admin-settings',
          component: () => import('../views/Settings.vue'),
        },
        {
          path: 'users',
          name: 'admin-users',
          component: () => import('../views/AdminUserManagement.vue'),
        },
        {
          path: 'families',
          name: 'families',
          component: () => import('../views/Families.vue'),
        },
        {
          path: 'families/:id',
          name: 'family-detail',
          component: () => import('../views/FamilyDetail.vue'),
        },
        {
          path: 'users-list',
          name: 'users',
          component: () => import('../views/Users.vue'),
        },
        {
          path: 'doctors',
          name: 'doctors',
          component: () => import('../views/Doctors.vue'),
        },
      ],
    },
  ],
});

export default router;
