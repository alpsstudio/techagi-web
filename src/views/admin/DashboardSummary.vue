<script setup>
import { ref, onMounted } from 'vue';
import { supabase } from '../../lib/supabaseClient';

const summaryData = ref({
  portfolios: 0,
  testimonials: 0,
  posts: 0,
  pricings: 0,
});
const loading = ref(true);

// Fungsi untuk mengambil data dari beberapa tabel sekaligus
async function getSummaryData() {
  try {
    const [
      { count: portfoliosCount },
      { count: testimonialsCount },
      { count: postsCount },
      { count: pricingsCount }
    ] = await Promise.all([
      supabase.from('portfolios').select('*', { count: 'exact', head: true }),
      supabase.from('testimonials').select('*', { count: 'exact', head: true }),
      supabase.from('posts').select('*', { count: 'exact', head: true }),
      supabase.from('pricings').select('*', { count: 'exact', head: true })
    ]);

    summaryData.value = {
      portfolios: portfoliosCount || 0,
      testimonials: testimonialsCount || 0,
      posts: postsCount || 0,
      pricings: pricingsCount || 0,
    };
  } catch (error) {
    console.error("Gagal mengambil data rangkuman:", error);
  } finally {
    loading.value = false;
  }
}

onMounted(getSummaryData);
</script>

<template>
  <div class="dashboard-summary">
    <h2>Rangkuman Data</h2>
    
    <div v-if="loading">
      <p>Memuat rangkuman...</p>
    </div>

    <div v-else>
      <div class="summary-cards">
        <div class="card">
          <h3>Total Portofolio</h3>
          <p class="count">{{ summaryData.portfolios }}</p>
        </div>
        <div class="card">
          <h3>Total Testimoni</h3>
          <p class="count">{{ summaryData.testimonials }}</p>
        </div>
        <div class="card">
          <h3>Total Artikel Blog</h3>
          <p class="count">{{ summaryData.posts }}</p>
        </div>
        <div class="card">
          <h3>Total Paket Harga</h3>
          <p class="count">{{ summaryData.pricings }}</p>
        </div>
      </div>

      <div class="chart-container">
        <h3>Visualisasi Data</h3>
        <div class="simple-chart">
          <div class="bar-wrapper" v-for="(value, key) in summaryData" :key="key">
            <div class="bar" :style="{ height: (value * 10) + 'px' }">
              <span>{{ value }}</span>
            </div>
            <p class="label">{{ key }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard-summary h2 { margin-top: 0; margin-bottom: 2rem; font-size: 1.8rem; }
.summary-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 3rem; }
.card { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); border-left: 5px solid var(--primary-color); }
.card h3 { margin: 0 0 0.5rem 0; font-size: 1rem; color: #555; }
.card .count { margin: 0; font-size: 2.5rem; font-weight: bold; }
.chart-container { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
.chart-container h3 { margin-top: 0; }
.simple-chart { display: flex; justify-content: space-around; align-items: flex-end; height: 200px; border-left: 2px solid #eee; border-bottom: 2px solid #eee; padding: 1rem; }
.bar-wrapper { text-align: center; }
.bar { background-color: var(--primary-color); width: 50px; color: white; display: flex; justify-content: center; align-items: flex-end; padding-bottom: 5px; transition: height 0.5s ease-out; border-radius: 5px 5px 0 0;}
.label { text-transform: capitalize; font-size: 0.9rem; color: #777; }
</style>