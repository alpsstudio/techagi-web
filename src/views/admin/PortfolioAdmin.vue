<script setup>
import { ref, onMounted } from 'vue';
import { supabase } from '../../lib/supabaseClient';

const portfolios = ref([]);
const loading = ref(true);
const showForm = ref(false);
const currentItem = ref({ id: null, title: '', category: '', image_url: '' });

// Mengambil semua data portfolio
async function getPortfolios() {
  loading.value = true;
  const { data, error } = await supabase.from('portfolios').select('*').order('created_at');
  if (data) portfolios.value = data;
  if (error) console.error(error);
  loading.value = false;
}

// Menangani simpan (baik item baru maupun edit)
async function handleSave() {
  if (!currentItem.value.title || !currentItem.value.category || !currentItem.value.image_url) {
    alert('Semua field wajib diisi!');
    return;
  }
  
  const itemToSave = {
    title: currentItem.value.title,
    category: currentItem.value.category,
    image_url: currentItem.value.image_url
  };

  let error;
  if (currentItem.value.id) {
    // Mode EDIT
    ({ error } = await supabase.from('portfolios').update(itemToSave).eq('id', currentItem.value.id));
  } else {
    // Mode BUAT BARU
    ({ error } = await supabase.from('portfolios').insert([itemToSave]));
  }

  if (error) {
    alert(error.message);
  } else {
    resetForm();
    getPortfolios(); // Muat ulang data setelah simpan
  }
}

// Menangani hapus
async function handleDelete(id) {
  if (confirm('Apakah Anda yakin ingin menghapus item ini?')) {
    const { error } = await supabase.from('portfolios').delete().eq('id', id);
    if (error) {
      alert(error.message);
    } else {
      getPortfolios(); // Muat ulang data setelah hapus
    }
  }
}

// Fungsi untuk membuka form edit
function handleEdit(item) {
  currentItem.value = { ...item };
  showForm.value = true;
}

// Fungsi untuk mereset form
function resetForm() {
  currentItem.value = { id: null, title: '', category: '', image_url: '' };
  showForm.value = false;
}

onMounted(getPortfolios);
</script>

<template>
  <div class="admin-page">
    <h2>Kelola Portofolio</h2>
    
    <button @click="showForm = !showForm; if (!showForm) resetForm()" class="btn-add">
      {{ showForm ? 'Tutup Form' : 'Tambah Portofolio Baru' }}
    </button>
    
    <form v-if="showForm" @submit.prevent="handleSave" class="item-form">
      <h3>{{ currentItem.id ? 'Edit Item' : 'Item Baru' }}</h3>
      <input v-model="currentItem.title" placeholder="Judul Proyek" required>
      <input v-model="currentItem.category" placeholder="Kategori (e.g., Website)" required>
      <input v-model="currentItem.image_url" placeholder="URL Gambar (e.g., https://...)" required>
      <div class="form-actions">
        <button type="submit">Simpan</button>
        <button type="button" @click="resetForm">Batal</button>
      </div>
    </form>
    
    <div v-if="loading">Memuat data...</div>
    <table v-else>
      <thead>
        <tr>
          <th>Judul</th>
          <th>Kategori</th>
          <th>Gambar</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="portfolios.length === 0">
          <td colspan="4" style="text-align: center;">Belum ada data.</td>
        </tr>
        <tr v-for="item in portfolios" :key="item.id">
          <td>{{ item.title }}</td>
          <td>{{ item.category }}</td>
          <td><img :src="item.image_url" width="100" alt="thumbnail"></td>
          <td class="actions">
            <button @click="handleEdit(item)" class="btn-edit">Edit</button>
            <button @click="handleDelete(item.id)" class="btn-delete">Hapus</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.admin-page { padding: 2rem; }
.btn-add { margin-bottom: 1rem; background: var(--primary-color); color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer; }
.item-form { background: #f9f9f9; padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem; display: flex; flex-direction: column; gap: 10px; }
.item-form input { padding: 8px; border: 1px solid #ccc; border-radius: 4px; }
.form-actions { display: flex; gap: 10px; }
.form-actions button { padding: 10px; cursor: pointer; border-radius: 4px; border: 1px solid #ccc; }
table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
th, td { border: 1px solid #ddd; padding: 8px; text-align: left; vertical-align: middle; }
th { background-color: #f2f2f2; }
img { max-width: 100px; height: auto; display: block; }
.actions button { margin-right: 5px; border: none; padding: 5px 10px; color: white; border-radius: 3px; cursor: pointer; }
.btn-edit { background: #ffc107; }
.btn-delete { background: #dc3545; }
</style>