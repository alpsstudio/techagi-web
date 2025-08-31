import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { supabase } from '../lib/supabaseClient'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/login', name: 'login', component: () => import('../views/Login.vue') },
    { path: '/blog/:slug', name: 'post-detail', component: () => import('../views/PostDetailView.vue') },
    {
      path: '/admin',
      component: () => import('../views/AdminDashboard.vue'),
      meta: { requiresAuth: true },
      children: [
        { path: '', name: 'admin-dashboard', component: () => import('../views/admin/DashboardSummary.vue') },
        { path: 'portfolio', name: 'admin-portfolio', component: () => import('../views/admin/PortfolioAdmin.vue') },
        { path: 'testimonials', name: 'admin-testimonials', component: () => import('../views/admin/TestimonialsAdmin.vue') },
        { path: 'pricing', name: 'admin-pricing', component: () => import('../views/admin/PricingAdmin.vue') },
        { path: 'blog', name: 'admin-blog', component: () => import('../views/admin/BlogAdmin.vue') },
        { path: 'ads', name: 'admin-ads', component: () => import('../views/admin/AdsAdmin.vue') }
      ]
    }
  ]
})

// Navigation Guard (Proteksi Rute)
router.beforeEach(async (to, from, next) => {
  if (to.meta.requiresAuth) {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      next();
    } else {
      alert('Anda harus login untuk mengakses halaman ini.');
      next('/login');
    }
  } else {
    next();
  }
})

export default router