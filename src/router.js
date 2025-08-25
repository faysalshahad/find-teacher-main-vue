import { createRouter, createWebHistory } from 'vue-router';
import store from './store/index.js';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/coaches',
    },
    {
      path: '/coaches',
      name: 'Coaches',
      component: () => import('./pages/coaches/CoachList.vue'),
    },
    {
      path: '/coaches/:id',
      name: 'CoachDetail',
      component: () => import('./pages/coaches/CoachDetail.vue'),
      props: true,
      children: [
        {
          path: 'contact',
          name: 'ContactCoach',
          component: () => import('./pages/requests/ContactCoach.vue'),
        },
      ],
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('./pages/coaches/CoachRegistration.vue'),
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/requests',
      name: 'Requests',
      component: () => import('./pages/requests/RequestReceived.vue'),
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/auth',
      name: 'Auth',
      component: () => import('./pages/auth/UserAuth.vue'),
      meta: {
        requiresUnauth: true,
      },
    },
    {
      path: '/:notFound(.*)',
      name: 'NotFound',
      component: () => import('./pages/NotFound.vue'),
    },
  ],
});

router.beforeEach(function (to, _, next) {
  if (to.meta.requiresAuth && !store.getters.isAuthenticated) {
    next({ name: 'Auth' });
  } else if (to.meta.requiresUnauth && store.getters.isAuthenticated) {
    next({ name: 'Coaches' });
  } else {
    next();
  }
});

export default router;
