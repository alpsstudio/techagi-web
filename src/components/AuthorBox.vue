<template>
  <div class="author-box">
    <h4>Tentang Penulis</h4>
    <div class="author-info">
      <img src="https://placehold.co/100x100/5b099f/FFFFFF?text=A" alt="Author Avatar">
      <div>
        <h5>Admin TechAGI</h5>
        <p>Pengembang dan penulis konten di TechAGI, berfokus pada teknologi web modern dan solusi untuk bisnis.</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.author-box {
  background-color: var(--bg-secondary-color);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 1.5rem;
}
.author-box h4 {
  margin-top: 0;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 1rem;
  margin-bottom: 1rem;
}
.author-info {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}
.author-info img {
  width: 60px;
  height: 60px;
  border-radius: 50%;
}
.author-info h5 {
  margin: 0 0 0.5rem 0;
}
.author-info p {
  font-size: 0.9rem;
  color: var(--text-secondary-color);
  margin: 0;
}
</style>