<script setup>
import { ref, onMounted } from 'vue';
import { supabase } from '../../lib/supabaseClient';

const testimonials = ref([]);
const loading = ref(true);
const showForm = ref(false);
const currentItem = ref({ id: null, name: '', company: '', quote: '', avatar_url: '' });

// Mengambil semua data testimoni
async function getTestimonials() {
  loading.value = true;
  const { data, error } = await supabase.from('testimonials').select('*').order('created_at');
  if (data) testimonials.value = data;
  loading.value = false;
}

// Menangani simpan (baik item baru maupun edit)
async function handleSave() {
  if (!currentItem.value.name || !currentItem.value.quote) {
    alert('Nama dan Quote wajib diisi!');
    return;
  }
  
  const itemToSave = {
    name: currentItem.value.name,
    company: currentItem.value.company,
    quote: currentItem.value.quote,
    avatar_url: currentItem.value.avatar_url,
  };

  let error;
  if (currentItem.value.id) {
    // Mode EDIT
    ({ error } = await supabase.from('testimonials').update(itemToSave).eq('id', currentItem.value.id));
  } else {
    // Mode BUAT BARU
    ({ error } = await supabase.from('testimonials').insert([itemToSave]));
  }
  
  if (error) alert(error.message);
  resetForm();
  getTestimonials();
}

// Menangani hapus
async function handleDelete(id) {
  if (confirm('Anda yakin ingin menghapus testimoni ini?')) {
    const { error } = await supabase.from('testimonials').delete().eq('id', id);
    if (error) alert(error.message);
    else getTestimonials();
  }
}

function handleEdit(item) {
  currentItem.value = { ...item };
  showForm.value = true;
}

function resetForm() {
  currentItem.value = { id: null, name: '', company: '', quote: '', avatar_url: '' };
  showForm.value = false;
}

onMounted(getTestimonials);
</script>

<template>
  <div class="admin-page">
    <h2>Kelola Testimoni</h2>
    
    <button @click="showForm = !showForm; currentItem = {}" class="btn-add">
      {{ showForm ? 'Tutup Form' : 'Tambah Testimoni Baru' }}
    </button>
    
    <form v-if="showForm" @submit.prevent="handleSave" class="item-form">
      <h3>{{ currentItem.id ? 'Edit Testimoni' : 'Testimoni Baru' }}</h3>
      <input v-model="currentItem.name" placeholder="Nama Lengkap" required>
      <input v-model="currentItem.company" placeholder="Jabatan / Perusahaan">
      <textarea v-model="currentItem.quote" placeholder="Isi Testimoni" rows="4" required></textarea>
      <input v-model="currentItem.avatar_url" placeholder="URL Avatar (https://...)">
      <button type="submit">Simpan</button>
      <button type="button" @click="resetForm">Batal</button>
    </form>
    
    <div v-if="loading">Memuat data...</div>
    <table v-else>
      <thead>
        <tr>
          <th>Nama</th>
          <th>Perusahaan</th>
          <th>Quote</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in testimonials" :key="item.id">
          <td>{{ item.name }}</td>
          <td>{{ item.company }}</td>
          <td class="quote-cell">{{ item.quote }}</td>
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
/* Style ini bisa disamakan dengan PortfolioAdmin.vue */
.admin-page { padding: 2rem; }
.btn-add { margin-bottom: 1rem; background: var(--primary-color); color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer; }
.item-form { background: #f9f9f9; padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem; display: flex; flex-direction: column; gap: 10px; }
.item-form input, .item-form textarea { padding: 8px; }
.item-form button { padding: 10px; cursor: pointer; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #ddd; padding: 8px; text-align: left; vertical-align: top; }
th { background-color: #f2f2f2; }
.quote-cell { max-width: 400px; white-space: pre-wrap; word-break: break-word; }
.actions button { margin-right: 5px; border: none; padding: 5px 10px; color: white; border-radius: 3px; cursor: pointer; }
.btn-edit { background: #ffc107; }
.btn-delete { background: #dc3545; }
</style>