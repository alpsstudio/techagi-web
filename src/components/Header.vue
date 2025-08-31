<script setup>
import { ref } from 'vue';
import ThemeSwitcher from './ThemeSwitcher.vue'; // Impor komponen switcher

const isMobileMenuOpen = ref(false);

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};
</script>

<template>
  <header class="main-header">
    <div class="container">
      <div class="logo">techagi</div>
      
      <nav class="desktop-nav">
        <ul>
          <li><a href="#layanan">Layanan</a></li>
          <li><a href="#portofolio">Portofolio</a></li>
          <li><a href="#harga">Harga</a></li>
          <li><a href="#blog">Blog</a></li>
        </ul>
      </nav>
      
      <div class="header-actions">
        <ThemeSwitcher />
        <button class="cta-button desktop-cta">Hubungi Kami</button>
      </div>
      
      <button @click="toggleMobileMenu" class="hamburger-menu">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>
    </div>
    
    <nav class="mobile-nav" :class="{ open: isMobileMenuOpen }">
      <ul>
        <li><a href="#layanan" @click="toggleMobileMenu">Layanan</a></li>
        <li><a href="#portofolio" @click="toggleMobileMenu">Portofolio</a></li>
        <li><a href="#harga" @click="toggleMobileMenu">Harga</a></li>
        <li><a href="#blog" @click="toggleMobileMenu">Blog</a></li>
        <li><button class="cta-button">Hubungi Kami</button></li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.main-header {
  background-color: var(--bg-secondary-color);
  box-shadow: 0 2px 4px var(--shadow-color);
  border-bottom: 1px solid var(--border-color);
  padding: 1rem 0;
  position: sticky; top: 0; z-index: 100; width: 100%;
  transition: background-color 0.3s ease;
}
.container {
  display: flex; justify-content: space-between; align-items: center;
  max-width: 1200px; margin: 0 auto; padding: 0 2rem;
}
.logo { font-size: 1.5rem; font-weight: bold; color: var(--text-color); }
.desktop-nav ul { list-style: none; display: flex; gap: 2rem; margin: 0; padding: 0; }
.desktop-nav a { text-decoration: none; color: var(--text-secondary-color); font-weight: 500; transition: color 0.3s ease; }
.desktop-nav a:hover { color: var(--primary-color); }
.header-actions { display: flex; align-items: center; gap: 1rem; }
.cta-button {
  background-color: var(--primary-color); color: white; border: none;
  padding: 0.75rem 1.5rem; border-radius: 5px; cursor: pointer; font-weight: bold;
}
.hamburger-menu { display: none; background: none; border: none; cursor: pointer; color: var(--text-color); }
.mobile-nav {
  display: none; background-color: var(--bg-secondary-color);
  box-shadow: 0 4px 6px var(--shadow-color);
  position: absolute; top: 100%; left: 0; right: 0; padding: 1rem;
}
.mobile-nav.open { display: block; }
.mobile-nav ul { list-style: none; padding: 0; margin: 0; text-align: center; }
.mobile-nav li { margin-bottom: 1.5rem; }
.mobile-nav a { text-decoration: none; color: var(--text-color); font-size: 1.2rem; }

@media (max-width: 768px) {
  .desktop-nav, .desktop-cta { display: none; }
  .hamburger-menu { display: block; }
}
</style>