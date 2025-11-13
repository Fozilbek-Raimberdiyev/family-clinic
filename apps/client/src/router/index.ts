import { createRouter, createWebHistory } from 'vue-router';
import { requireAuth, requireRole } from './guards';
import Home from '../views/Home.vue';
import Login from '../views/Login.vue';
import Families from '../views/Families.vue';
import FamilyDetail from '../views/FamilyDetail.vue';
import Users from '../views/Users.vue';
import Doctors from '../views/Doctors.vue';
import AdminPortal from '../views/AdminPortal.vue';
import AdminDashboard from '../views/AdminDashboard.vue';
import AdminUserManagement from '../views/AdminUserManagement.vue';
import AdminPortalLayout from '../components/AdminPortalLayout.vue';
import DoctorPortalLayout from '../components/DoctorPortalLayout.vue';
import PatientPortalLayout from '../components/PatientPortalLayout.vue';
import DoctorDashboard from '../views/doctor/DoctorDashboard.vue';
import DoctorPatients from '../views/doctor/DoctorPatients.vue';
import DoctorRequests from '../views/doctor/DoctorRequests.vue';
import DoctorRecords from '../views/doctor/DoctorRecords.vue';
import DoctorFamilies from '../views/doctor/DoctorFamilies.vue';
import PatientDashboard from '../views/patient/PatientDashboard.vue';
import PatientProfile from '../views/patient/PatientProfile.vue';
import PatientRequests from '../views/patient/PatientRequests.vue';
import PatientRecords from '../views/patient/PatientRecords.vue';
import Settings from '../views/Settings.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: Login,
      meta: { public: true },
    },
    {
      path: '/portal/doctor',
      component: DoctorPortalLayout,
      beforeEnter: requireRole(['doctor']),
      children: [
        {
          path: '',
          name: 'doctor-dashboard',
          component: DoctorDashboard,
        },
        {
          path: 'patients',
          name: 'doctor-patients',
          component: DoctorPatients,
        },
        {
          path: 'families',
          name: 'doctor-families',
          component: DoctorFamilies,
        },
        {
          path: 'requests',
          name: 'doctor-requests',
          component: DoctorRequests,
        },
        {
          path: 'records',
          name: 'doctor-records',
          component: DoctorRecords,
        },
        {
          path: 'settings',
          name: 'doctor-settings',
          component: Settings,
        },
      ],
    },
    {
      path: '/portal/patient',
      component: PatientPortalLayout,
      beforeEnter: requireRole(['patient']),
      children: [
        {
          path: '',
          name: 'patient-dashboard',
          component: PatientDashboard,
        },
        {
          path: 'profile',
          name: 'patient-profile',
          component: PatientProfile,
        },
        {
          path: 'requests',
          name: 'patient-requests',
          component: PatientRequests,
        },
        {
          path: 'records',
          name: 'patient-records',
          component: PatientRecords,
        },
        {
          path: 'settings',
          name: 'patient-settings',
          component: Settings,
        },
      ],
    },
    {
      path: '/portal/admin',
      component: AdminPortalLayout,
      beforeEnter: requireRole(['admin']),
      children: [
        {
          path: '',
          name: 'admin-portal',
          component: AdminPortal,
        },
        {
          path: 'dashboard',
          name: 'admin-dashboard',
          component: AdminDashboard,
        },
        {
          path: 'settings',
          name: 'admin-settings',
          component: Settings,
        },
        {
          path: 'users',
          name: 'admin-users',
          component: AdminUserManagement,
        },
        {
          path: 'families',
          name: 'families',
          component: Families,
        },
        {
          path: 'families/:id',
          name: 'family-detail',
          component: FamilyDetail,
        },
        {
          path: 'users-list',
          name: 'users',
          component: Users,
        },
        {
          path: 'doctors',
          name: 'doctors',
          component: Doctors,
        },
      ],
    },
  ],
});

export default router;

