<script setup>
import { ref, onMounted } from 'vue';
import { supabase } from '../lib/supabaseClient';

const portfolioItems = ref([]);
const loading = ref(true);

async function getPortfolios() {
  try {
    const { data, error } = await supabase
      .from('portfolios')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    if (data) portfolioItems.value = data;
  } catch (error) {
    console.error("Gagal mengambil data portofolio:", error);
  } finally {
    loading.value = false;
  }
}

onMounted(getPortfolios);
</script>

<template>
  <section id="portofolio" class="section">
    <div class="container">
      <h2 class="section-title">
        <span style="background-color: var(--highlight-bg); color: var(--highlight-text); padding: 0.25rem 0.75rem; border-radius: 7px; box-decoration-break: clone; -webkit-box-decoration-break: clone;">
          Portofolio Terbaru
        </span>
      </h2>
      
      <div v-if="loading"><p>Memuat portofolio...</p></div>
      <div v-else-if="portfolioItems.length === 0"><p>Belum ada portofolio untuk ditampilkan.</p></div>
      
      <div v-else class="portfolio-grid">
        <div v-for="item in portfolioItems" :key="item.id" class="portfolio-card">
          <img :src="item.image_url" :alt="item.title" />
          <div class="portfolio-overlay">
            <h3>{{ item.title }}</h3>
            <span>{{ item.category }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section { padding: 4rem 0; text-align: center; background-color: var(--bg-secondary-color); border-top: 1px solid var(--border-color); }
.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
.portfolio-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem; }
.portfolio-card { position: relative; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 15px var(--shadow-color); cursor: pointer; background-color: var(--border-color); }
.portfolio-card img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}
.portfolio-card:hover img { transform: scale(1.1); }
.portfolio-overlay {
  position: absolute; bottom: 0; left: 0; right: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
  color: white; padding: 2rem 1.5rem 1.5rem 1.5rem; text-align: left;
  transform: translateY(100%); transition: transform 0.4s ease;
}
.portfolio-card:hover .portfolio-overlay { transform: translateY(0); }
.portfolio-overlay h3 { margin: 0 0 0.5rem 0; }
@media (max-width: 768px) { .portfolio-grid { grid-template-columns: 1fr; } }
</style>