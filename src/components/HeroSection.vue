<template>
  <section class="hero-section">
    <div class="hero-overlay"></div>
    <div class="container">
      <h1>Solusi IT Inovatif untuk Bisnis Anda</h1>
      <p>Kami merancang, membangun, dan mengelola teknologi yang efisien, aman, dan skalabel.</p>
      <button class="cta-button">Diskusikan Proyek Anda</button>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative; /* Penting untuk posisi overlay */
  background-image: url('../assets/images/hero-background.jpg'); /* Sesuaikan path gambar Anda */
  background-size: cover;
  background-position: center;
  color: white; /* Pastikan teks tetap terlihat jelas */
  text-align: center;
  padding: 8rem 0; /* Padding agar ada ruang di atas dan bawah */
  min-height: 60vh; /* Tinggi minimum agar gambar terlihat */
  display: flex;
  align-items: center; /* Pusatkan konten vertikal */
  justify-content: center; /* Pusatkan konten horizontal */
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5); /* Warna hitam dengan opacity 50% */
  z-index: 1; /* Agar overlay di atas gambar, di bawah teks */
}

.container {
  position: relative; /* Agar konten berada di atas overlay */
  z-index: 2;
  max-width: 800px;
}

h1 {
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

p {
  font-size: 1.3rem;
  margin-bottom: 2.5rem;
  color: rgba(255, 255, 255, 0.9);
}

.cta-button {
  background-color: var(--primary-color);
  color: white;
  border: none;
  padding: 1.2rem 2.5rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: bold;
  transition: background-color 0.3s ease;
}

.cta-button:hover {
  background-color: var(--primary-color-hover);
}

@media (max-width: 768px) {
  .hero-section {
    padding: 6rem 0;
  }
  h1 {
    font-size: 2.5rem;
  }
  p {
    font-size: 1rem;
  }
  .cta-button {
    padding: 1rem 2rem;
    font-size: 1rem;
  }
}
</style>