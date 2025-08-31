<script setup>
import { ref } from 'vue';

// Definisikan props untuk menerima status visible dan emits untuk menutup modal
defineProps({
  visible: Boolean
});
const emit = defineEmits(['close-modal', 'submit-project']);

// State untuk setiap input form
const formData = ref({
  name: '',
  address: '',
  service: '',
  description: ''
});

// Fungsi yang akan dijalankan saat form disubmit
const handleFormSubmit = () => {
  // Kirim data form ke komponen induk melalui event
  emit('submit-project', formData.value);
};
</script>

<template>
  <div v-if="visible" class="modal-overlay">
    <div class="modal-content">
      <h2>Mulai Proyek Baru Anda</h2>
      <form @submit.prevent="handleFormSubmit">
        <div class="form-group">
          <label for="name">Nama Lengkap</label>
          <input type="text" id="name" v-model="formData.name" required />
        </div>
        <div class="form-group">
          <label for="address">Alamat (Kota/Provinsi)</label>
          <input type="text" id="address" v-model="formData.address" required />
        </div>
        <div class="form-group">
          <label for="service">Jasa yang Dipesan</label>
          <select id="service" v-model="formData.service" required>
            <option disabled value="">Pilih Jasa...</option>
            <option>Pengembangan Website</option>
            <option>Aplikasi Mobile</option>
            <option>Konsultasi Cloud</option>
            <option>Lainnya</option>
          </select>
        </div>
        <div class="form-group">
          <label for="description">Deskripsi Singkat Proyek</label>
          <textarea id="description" v-model="formData.description" rows="4" required></textarea>
        </div>
        <div class="button-group">
          <button type="button" @click="emit('close-modal')" class="btn-secondary">Batal</button>
          <button type="submit" class="btn-primary">Kirim Permintaan</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
/* Styling untuk modal agar tampil di tengah dan menutupi layar */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.modal-content {
  background-color: white;
  padding: 2rem;
  border-radius: 10px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
}
.form-group {
  margin-bottom: 1rem;
}
label {
  display: block;
  margin-bottom: 0.5rem;
}
input, select, textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-sizing: border-box; /* Penting agar padding tidak menambah lebar */
}
.button-group {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
}
.btn-primary {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}
.btn-secondary {
  background-color: #ccc;
  color: #333;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}
</style>