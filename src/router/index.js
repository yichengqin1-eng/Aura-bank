import { createRouter, createWebHistory } from 'vue-router';
const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('../views/DashboardPage.vue'),
    meta: { title: '全景概览' },
  },
  {
    path: '/assets',
    name: 'assets',
    component: () => import('../views/AssetsPage.vue'),
    meta: { title: '我的资产' },
  },
  {
    path: '/investments',
    name: 'investments',
    component: () => import('../views/InvestmentsPage.vue'),
    meta: { title: '财富投资' },
  },
  {
    path: '/transfer',
    name: 'transfer',
    component: () => import('../views/TransferPage.vue'),
    meta: { title: '转账汇款' },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = `${to.meta.title} | Aura Private Banking`;
  }
});

export default router;
