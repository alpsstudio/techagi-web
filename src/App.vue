<script setup>
import { ref, onMounted, provide, readonly } from 'vue';
import { RouterView } from 'vue-router'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'

const theme = ref('light');

const toggleTheme = () => {
  const newTheme = theme.value === 'light' ? 'dark' : 'light';
  theme.value = newTheme;
  localStorage.setItem('theme', newTheme);
  document.body.className = newTheme + '-theme';
};

onMounted(() => {
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (savedTheme) {
    theme.value = savedTheme;
  } else if (systemPrefersDark) {
    theme.value = 'dark';
  } else {
    theme.value = 'light';
  }
  document.body.className = theme.value + '-theme';
});

provide('theme', {
  current: readonly(theme),
  toggle: toggleTheme
});
</script>

<template>
  <Header />
  <RouterView />
  <Footer />
</template>

<style>
@import './assets/main.css';
</style>