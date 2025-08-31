<script setup>
import { ref, onMounted } from 'vue';
import { supabase } from '../lib/supabaseClient';

const pricingPlans = ref([]);
const loading = ref(true);

async function getPricings() {
  try {
    const { data, error } = await supabase.from('pricings').select('*').order('created_at');
    if (error) throw error;
    if (data) pricingPlans.value = data;
  } catch (error) {
    console.error("Gagal mengambil data harga:", error);
  } finally {
    loading.value = false;
  }
}

onMounted(getPricings);
</script>

<template>
  <section id="harga" class="section">
    <div class="container">
      <h2 class="section-title">
        <span style="background-color: var(--highlight-bg); color: var(--highlight-text); padding: 0.25rem 0.75rem; border-radius: 7px; box-decoration-break: clone; -webkit-box-decoration-break: clone;">
          Investasi Terbaik untuk Bisnis Anda
        </span>
      </h2>

      <div v-if="loading"><p>Memuat paket harga...</p></div>
      <div v-else-if="pricingPlans.length === 0"><p>Informasi harga belum tersedia.</p></div>

      <div v-else class="pricing-grid">
        <div v-for="plan in pricingPlans" :key="plan.id" :class="{ 'pricing-card': true, 'popular': plan.is_popular }">
          <div class="plan-header">
            <h3>{{ plan.name }}</h3>
            <p class="price">Mulai dari <span>Rp {{ plan.price }}</span></p>
          </div>
          <ul class="features">
            <li v-for="feature in plan.features" :key="feature">✔ {{ feature }}</li>
          </ul>
          <button class="cta-button">Pilih Paket</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section { padding: 4rem 0; text-align: center; background-color: var(--bg-color); }
.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
.pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; align-items: center; }
.pricing-card {
  background: var(--bg-secondary-color);
  padding: 2.5rem 2rem; border-radius: 10px;
  box-shadow: 0 4px 15px var(--shadow-color);
  transition: all 0.3s ease; border: 2px solid var(--border-color);
  min-height: 400px; display: flex; flex-direction: column;
}
.pricing-card.popular { border-color: var(--primary-color); transform: scale(1.05); }
.plan-header .price { font-size: 1.2rem; color: var(--text-secondary-color); }
.plan-header .price span { font-size: 2rem; font-weight: bold; color: var(--text-color); }
.features { list-style: none; padding: 0; margin: 2rem 0; text-align: left; flex-grow: 1; }
.features li { margin-bottom: 1rem; }
.cta-button {
  background-color: var(--primary-color); color: white; border: none; padding: 0.75rem 1.5rem;
  border-radius: 5px; cursor: pointer; font-weight: bold; width: 100%;
}
@media (max-width: 768px) {
  .pricing-grid { grid-template-columns: 1fr; }
  .pricing-card.popular { transform: scale(1); }
}
</style>