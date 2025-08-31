<script setup>
import { ref, onMounted, computed } from 'vue';
import { supabase } from '../lib/supabaseClient';

const testimonials = ref([]);
const loading = ref(true);

// Trik untuk membuat loop berjalan mulus: duplikasi data
const doubledTestimonials = computed(() => {
  if (testimonials.value.length === 0) return [];
  return [...testimonials.value, ...testimonials.value];
});

async function getTestimonials() {
  try {
    const { data } = await supabase
      .from('testimonials')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) testimonials.value = data;
  } catch (error) {
    console.error("Gagal mengambil data testimoni:", error);
  } finally {
    loading.value = false;
  }
}

onMounted(getTestimonials);
</script>

<template>
  <section id="testimoni" class="section">
    <div class="container">
      <h2 class="section-title">Apa Kata Mereka?</h2>

      <div v-if="loading"><p>Memuat testimoni...</p></div>
      <div v-else-if="testimonials.length === 0"><p>Belum ada testimoni.</p></div>

      <div v-else class="testimonial-carousel">
        <div class="carousel-track">
          <div v-for="(testimonial, index) in doubledTestimonials" :key="index" class="testimonial-card">
            <p class="quote">"{{ testimonial.quote }}"</p>
            <div class="author">
              <img :src="testimonial.avatar_url || 'https://placehold.co/100x100/ccc/FFFFFF?text=?'" :alt="testimonial.name">
              <div class="author-info">
                <h4>{{ testimonial.name }}</h4>
                <span>{{ testimonial.company }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section {
  padding: 4rem 0;
  text-align: center;
  background-color: var(--bg-secondary-color);
  border-top: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
}
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0; /* Hapus padding agar carousel bisa mentok ke tepi */
}
.section-title {
  font-size: 2.5rem;
  margin-bottom: 3rem;
}

/* KODE BARU UNTUK CAROUSEL */
.testimonial-carousel {
  width: 100%;
  overflow: hidden; /* Sembunyikan kartu yang di luar area */
  -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
  mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
}

.carousel-track {
  display: flex; /* Membuat semua kartu berjajar ke kanan */
  gap: 1.5rem;
  /* (Lebar kartu + gap) * jumlah total kartu */
  width: calc((350px + 1.5rem) * v-bind(doubledTestimonials.length)); 
  animation: scroll 40s linear infinite; /* Atur durasi animasi */
}

/* Animasi berhenti saat di-hover */
.carousel-track:hover {
  animation-play-state: paused;
}

/* Animasi scroll dari kiri ke kanan */
@keyframes scroll {
  from {
    transform: translateX(0);
  }
  to {
    /* Scroll sejauh setengah dari total lebar (karena data diduplikasi) */
    transform: translateX(calc(-1 * (350px + 1.5rem) * v-bind(testimonials.length)));
  }
}

.testimonial-card {
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
  padding: 2rem;
  border-radius: 10px;
  text-align: left;
  width: 350px; /* Lebar tetap untuk setiap kartu */
  flex-shrink: 0; /* Mencegah kartu menyusut */
  box-shadow: 0 4px 15px var(--shadow-color);
}

/* Style untuk kartu (tetap sama) */
.quote { font-style: italic; color: var(--text-secondary-color); margin-bottom: 1.5rem; min-height: 100px; }
.author { display: flex; align-items: center; }
.author img { width: 50px; height: 50px; border-radius: 50%; margin-right: 1rem; object-fit: cover; }
.author-info h4 { margin: 0; }
.author-info span { color: var(--text-secondary-color); font-size: 0.9rem; }
</style>