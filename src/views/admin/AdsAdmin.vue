<script setup>
import { ref, onMounted } from 'vue';
import { supabase } from '../../lib/supabaseClient';

const ads = ref([]);
const loading = ref(true);
const showForm = ref(false);
const currentItem = ref({ id: null, ad_name: '', image_url: '', link_url: '', placement: 'sidebar', is_active: true });

// Referensi untuk mengakses elemen input file di template
const fileInput = ref(null);

// Fungsi untuk mengambil semua data iklan
async function getAds() {
  loading.value = true;
  const { data } = await supabase.from('ads').select('*').order('created_at');
  ads.value = data || [];
  loading.value = false;
}

// Fungsi utama untuk menyimpan data (bisa untuk membuat baru atau update)
async function handleSave() {
  let finalImageUrl = currentItem.value.image_url; // Simpan URL yang ada

  // --- LOGIKA UPLOAD GAMBAR DIMULAI DI SINI ---
  // Cek apakah ada file baru yang dipilih oleh user
  if (fileInput.value && fileInput.value.files[0]) {
    const file = fileInput.value.files[0];
    const fileName = `${Date.now()}-${file.name}`; // Buat nama file yang unik

    // 1. Upload file ke Supabase Storage di dalam bucket 'images'
    const { error: uploadError } = await supabase.storage
      .from('images') // Pastikan nama bucket sudah benar
      .upload(fileName, file);

    if (uploadError) {
      alert('Gagal mengupload gambar: ' + uploadError.message);
      return; // Hentikan proses jika upload gagal
    }

    // 2. Dapatkan URL publik dari file yang baru saja di-upload
    const { data: { publicUrl } } = supabase.storage
      .from('images')
      .getPublicUrl(fileName);
    
    finalImageUrl = publicUrl; // Gunakan URL baru ini untuk disimpan ke database
  }
  // --- LOGIKA UPLOAD GAMBAR SELESAI ---

  // Siapkan data untuk disimpan ke tabel 'ads'
  const itemToSave = {
    ad_name: currentItem.value.ad_name,
    link_url: currentItem.value.link_url,
    placement: currentItem.value.placement,
    is_active: currentItem.value.is_active,
    image_url: finalImageUrl, // Simpan URL final
  };

  let error;
  if (currentItem.value.id) {
    // 3. Update data yang sudah ada
    ({ error } = await supabase.from('ads').update(itemToSave).eq('id', currentItem.value.id));
  } else {
    // 4. Buat data baru
    ({ error } = await supabase.from('ads').insert([itemToSave]));
  }

  if (error) {
    alert(error.message);
  } else {
    resetForm();
    getAds();
  }
}

// Fungsi untuk menghapus iklan
async function handleDelete(id) {
  if (confirm('Anda yakin ingin menghapus iklan ini?')) {
    // Tambahan: Hapus juga file di storage jika perlu (opsional)
    await supabase.from('ads').delete().eq('id', id);
    getAds();
  }
}

// Fungsi untuk membuka form edit
function handleEdit(item) {
  currentItem.value = { ...item };
  showForm.value = true;
}

// Fungsi untuk mereset dan menutup form
function resetForm() {
  currentItem.value = { id: null, ad_name: '', image_url: '', link_url: '', placement: 'sidebar', is_active: true };
  if (fileInput.value) {
    fileInput.value.value = ''; // Reset input file
  }
  showForm.value = false;
}

onMounted(getAds);
</script>

<template>
  <div class="admin-page">
    <h2>Kelola Iklan</h2>
    <button @click="showForm = !showForm; if(!showForm) resetForm()" class="btn-add">
      {{ showForm ? 'Tutup Form' : 'Tambah Iklan Baru' }}
    </button>

    <form v-if="showForm" @submit.prevent="handleSave" class="item-form">
      <h3>{{ currentItem.id ? 'Edit Iklan' : 'Iklan Baru' }}</h3>
      
      <input v-model="currentItem.ad_name" placeholder="Nama Iklan (untuk admin)" required>
      <input v-model="currentItem.link_url" placeholder="URL Tujuan Iklan (https://...)" required>

      <select v-model="currentItem.placement">
        <option value="sidebar">Sidebar</option>
        <option value="in_content">Di Dalam Konten</option>
      </select>

      <label for="image">Upload Gambar Banner (jika ingin mengubah)</label>
      <input type="file" ref="fileInput" id="image" accept="image/*">
      
      <img v-if="currentItem.id && currentItem.image_url" :src="currentItem.image_url" width="200" class="image-preview">

      <div class="checkbox-group">
        <input type="checkbox" v-model="currentItem.is_active" id="is_active">
        <label for="is_active">Aktifkan Iklan?</label>
      </div>
      
      <div class="form-actions">
        <button type="submit">Simpan</button>
        <button type="button" @click="resetForm">Batal</button>
      </div>
    </form>

    <div v-if="loading">Memuat data...</div>
    <table v-else>
      <thead>
        <tr>
          <th>Nama Iklan</th>
          <th>Penempatan</th>
          <th>Status</th>
          <th>Preview</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in ads" :key="item.id">
          <td>{{ item.ad_name }}</td>
          <td>{{ item.placement }}</td>
          <td>{{ item.is_active ? 'Aktif' : 'Nonaktif' }}</td>
          <td><img :src="item.image_url" width="150"></td>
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
/* Style tidak berubah, bisa gunakan yang sebelumnya */
.admin-page { padding: 2rem; }
.btn-add { margin-bottom: 1rem; }
.item-form { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem; background: var(--bg-secondary-color); padding: 1.5rem; border: 1px solid var(--border-color); border-radius: 8px; }
.item-form input, .item-form select { padding: 10px; border-radius: 4px; border: 1px solid var(--border-color); background-color: var(--bg-color); color: var(--text-color); }
.form-actions { display: flex; gap: 10px; }
.checkbox-group { display: flex; align-items: center; gap: 10px; }
.image-preview { margin-top: 10px; border-radius: 5px; border: 1px solid var(--border-color); }
table { width: 100%; border-collapse: collapse; background-color: var(--bg-secondary-color); }
th, td { border: 1px solid var(--border-color); padding: 12px; text-align: left; vertical-align: middle; }
th { background-color: var(--bg-color); }
.actions button { margin-right: 5px; border: none; padding: 5px 10px; color: white; border-radius: 3px; cursor: pointer; }
.btn-edit { background: #ffc107; }
.btn-delete { background: #dc3545; }
</style>