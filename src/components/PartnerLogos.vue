<template>
  <section id="partners" class="section">
    <div class="container">
      <h2 class="section-title" style="font-size: 1.5rem; color: #666;">
        Telah Dipercaya Oleh
      </h2>
      <div class="logos-container">
        <img src="https://static.vecteezy.com/system/resources/previews/031/695/460/non_2x/business-logo-template-globe-and-arrow-logo-is-suitable-for-global-company-world-technologies-media-and-publicity-agencies-vector.jpg" alt="Partner Logo 1">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXqrOHfGVL1Qx7t9Crgbd3CS0ciP6lrz6Nuw&s" alt="Partner Logo 2">
        <img src="https://upload.wikimedia.org/wikipedia/commons/f/f0/Lambang_Kabupaten_Majalengka.svg" alt="Partner Logo 3">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOVfM1LxkrUeGbL3aLbuATk5fsViQLMDJT9Q&s" alt="Partner Logo 4">
        <img src="https://mir-s3-cdn-cf.behance.net/projects/404/20e9fe203355087.Y3JvcCwxMDgwLDg0NCwwLDExNw.png" alt="Partner Logo 5">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmlEfVqM4R_ghhK8HHXv2yXN4Ia79KHuPRLA&s" alt="Partner Logo 6">
      </div>
    </div>
  </section>
</template>

<style scoped>
.section { padding: 3rem 0; text-align: center; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
.section-title { font-size: 2.5rem; margin-bottom: 3rem; }
.logos-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 3rem;
}
.logos-container img {
  height: 100px; /* Atur tinggi agar seragam */
  filter: grayscale(100%);
  opacity: 0.7;
  transition: all 0.3s ease;
}
.logos-container img:hover {
  filter: grayscale(0%);
  opacity: 1;
}
</style>