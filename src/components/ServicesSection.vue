<script setup>
import { ref } from 'vue';

const services = ref([
  { title: 'Pengembangan Website', description: 'Membangun website modern, responsif, dan cepat untuk profil perusahaan, e-commerce, dan lainnya.', icon: '💻' },
  { title: 'Aplikasi Mobile', description: 'Merancang dan mengembangkan aplikasi Android & iOS yang intuitif dan fungsional.', icon: '📱' },
  { title: 'Infrastruktur Cloud', description: 'Solusi cloud untuk skalabilitas, keamanan, dan efisiensi operasional bisnis Anda.', icon: '☁️' }
]);
</script>

<template>
  <section id="layanan" class="section">
    <div class="container">
      <h2 class="section-title">
        <span style="background-color: var(--highlight-bg); color: var(--highlight-text); padding: 0.25rem 0.75rem; border-radius: 7px; box-decoration-break: clone; -webkit-box-decoration-break: clone;">
          Layanan Kami
        </span>
      </h2>
      <div class="services-grid">
        <div v-for="service in services" :key="service.title" class="service-card">
          <div class="service-icon">{{ service.icon }}</div>
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section { padding: 4rem 0; text-align: center; background-color: var(--bg-secondary-color); border-top: 1px solid var(--border-color); }
.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
.services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
.service-card {
  background: var(--bg-color);
  padding: 2rem;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.service-card:hover { transform: translateY(-10px); box-shadow: 0 8px 25px var(--shadow-color); }
.service-icon { font-size: 3rem; margin-bottom: 1rem; }
.service-card h3 { color: var(--text-color); }
.service-card p { color: var(--text-secondary-color); }
</style>