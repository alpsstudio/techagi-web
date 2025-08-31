<template>
  <footer class="main-footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-section about">
          <h2 class="logo-text">techagi</h2>
          <p>
            Solusi IT inovatif untuk membantu pertumbuhan bisnis Anda di era digital.
          </p>
        </div>
        <div class="footer-section links">
          <h2>Tautan Cepat</h2>
          <ul>
            <li><a href="#layanan">Layanan</a></li>
            <li><a href="#portofolio">Portofolio</a></li>
            <li><a href="#harga">Harga</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>
        <div class="footer-section contact">
          <h2>Hubungi Kami</h2>
          <span><i class="fas fa-envelope"></i> &nbsp; kontak@techagi.com</span>
          <span><i class="fas fa-phone"></i> &nbsp; +628311-792-7-964</span>
        </div>
      </div>
      <div class="footer-bottom">
        &copy; {{ new Date().getFullYear() }} techagi | All Rights Reserved
      </div>
    </div>
  </footer>
</template>

<style scoped>
.main-footer {
  background-color: #333;
  color: #f4f4f4;
  padding: 3rem 0;
}
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}
.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}
.footer-section h2 {
  margin-bottom: 1.5rem;
}
.footer-section p, .footer-section span {
  display: block;
  margin-bottom: 0.5rem;
  color: #ccc;
}
.footer-section ul {
  list-style: none;
  padding: 0;
}
.footer-section a {
  text-decoration: none;
  color: #ccc;
  transition: color 0.3s ease;
  display: block;
  margin-bottom: 0.5rem;
}
.footer-section a:hover {
  color: #42b883;
}
.footer-bottom {
  text-align: center;
  border-top: 1px solid #555;
  padding-top: 1rem;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr; /* Pastikan jadi 1 kolom */
    text-align: center;
  }
  .footer-section ul {
    padding: 0;
  }
}
</style>