<script setup>
import { RouterLink, RouterView, useRouter } from 'vue-router';
import { supabase } from '../lib/supabaseClient';
import ThemeSwitcher from '../components/ThemeSwitcher.vue';

const router = useRouter();

const handleLogout = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    router.push('/login');
  } catch (error) {
    alert('Gagal Logout: ' + error.message);
  }
};
</script>

<template>
  <div class="admin-layout">
    <aside class="admin-sidebar">
      <div>
        <div class="sidebar-header">
           <h1 class="logo">TechAGI</h1>
           <ThemeSwitcher />
        </div>
        <h3 class="menu-title">Menu</h3>
        <nav>
          <RouterLink to="/admin">Dashboard</RouterLink>
          <RouterLink to="/admin/portfolio">Kelola Portofolio</RouterLink>
          <RouterLink to="/admin/testimonials">Kelola Testimoni</RouterLink>
          <RouterLink to="/admin/pricing">Kelola Harga</RouterLink>
          <RouterLink to="/admin/blog">Kelola Blog</RouterLink>
          <RouterLink to="/admin/ads">Kelola Iklan</RouterLink>
        </nav>
      </div>
      <button @click="handleLogout" class="btn-logout">Logout</button>
    </aside>

    <main class="admin-main-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.admin-layout { display: flex; min-height: 100vh; }
.admin-sidebar {
  width: 250px; background-color: var(--bg-secondary-color);
  border-right: 1px solid var(--border-color); padding: 1.5rem;
  display: flex; flex-direction: column; justify-content: space-between;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}
.sidebar-header {
  display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;
}
.logo { font-size: 1.8rem; font-weight: bold; color: var(--primary-color); margin: 0; }
.menu-title {
  padding-left: 10px; color: var(--text-secondary-color);
  font-size: 0.8rem; font-weight: 600; text-transform: uppercase;
}
.admin-sidebar nav { margin-top: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }
.admin-sidebar a {
  text-decoration: none; color: var(--text-secondary-color);
  padding: 10px 12px; border-radius: 5px; font-weight: 500;
  transition: all 0.2s ease;
}
.admin-sidebar a:hover { background-color: var(--bg-color); color: var(--text-color); }
.admin-sidebar a.router-link-exact-active { background-color: var(--primary-color); color: white; }
.btn-logout {
  width: 100%; background-color: var(--bg-color); color: var(--text-secondary-color);
  border: 1px solid var(--border-color); padding: 0.75rem; border-radius: 5px;
  cursor: pointer; font-weight: 500; transition: all 0.2s ease; margin-top: 2rem;
}
.btn-logout:hover { background-color: var(--border-color); color: var(--text-color); }
.admin-main-content {
  flex: 1; padding: 2rem;
  background-color: var(--bg-color);
  overflow-y: auto;
}
</style>