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
      path: '/',
      name: 'home',
      component: Home,
      beforeEnter: requireAuth,
    },
    {
      path: '/families',
      name: 'families',
      component: Families,
      beforeEnter: requireAuth,
    },
    {
      path: '/families/:id',
      name: 'family-detail',
      component: FamilyDetail,
      beforeEnter: requireAuth,
    },
    {
      path: '/users',
      name: 'users',
      component: Users,
      beforeEnter: requireAuth,
    },
    {
      path: '/doctors',
      name: 'doctors',
      component: Doctors,
      beforeEnter: requireAuth,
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
      ],
    },
    {
      path: '/portal/admin',
      name: 'admin-portal',
      component: AdminPortal,
      beforeEnter: requireRole(['admin']),
    },
    {
      path: '/portal/admin/dashboard',
      name: 'admin-dashboard',
      component: AdminDashboard,
      beforeEnter: requireRole(['admin']),
    },
    {
      path: '/admin/users',
      name: 'admin-users',
      component: AdminUserManagement,
      beforeEnter: requireRole(['admin']),
    },
  ],
});

export default router;

