<script setup>
import { ref } from 'vue';
const reasons = ref(['Tim Profesional & Berpengalaman', 'Teknologi Terkini & Teruji', 'Harga Kompetitif & Transparan', 'Dukungan Purna Jual Terpercaya']);
</script>

<template>
  <section id="why-us" class="section">
    <div class="container why-us-container">
      <div class="why-us-content">
        <h2 class="section-title" style="text-align: left;">
          <span style="background-color: var(--highlight-bg); color: var(--highlight-text); padding: 0.25rem 0.75rem; border-radius: 7px; box-decoration-break: clone; -webkit-box-decoration-break: clone;">
            Kenapa Memilih Kami?
          </span>
        </h2>
        <p>{{ 'Kami bukan hanya vendor, kami adalah partner teknologi Anda. Kami berkomitmen untuk memberikan solusi terbaik yang sesuai dengan kebutuhan dan anggaran bisnis Anda.' }}</p>
        <ul>
          <li v-for="reason in reasons" :key="reason">
            <span class="checkmark">✔</span> {{ reason }}
          </li>
        </ul>
      </div>
      <div class="why-us-image">
         <img src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Tim profesional">
      </div>
    </div>
  </section>
</template>

<style scoped>
.section { padding: 4rem 0; background-color: var(--bg-color); }
.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
.why-us-container { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; }
.why-us-content p { color: var(--text-secondary-color); }
.why-us-content ul { list-style: none; padding: 0; margin-top: 2rem; }
.why-us-content li { font-size: 1.1rem; margin-bottom: 1rem; display: flex; align-items: center; }
.checkmark { color: var(--primary-color); font-weight: bold; margin-right: 0.5rem; }
.why-us-image img { width: 100%; border-radius: 10px; }
@media (max-width: 768px) {
  .why-us-container { grid-template-columns: 1fr; }
  .why-us-image { order: -1; }
  .section-title { text-align: center !important; }
}
</style>