<script setup>
import { ref, onMounted, watch } from 'vue';
import { supabase } from '../../lib/supabaseClient';

const posts = ref([]);
const loading = ref(true);
const showForm = ref(false);
const currentItem = ref({ id: null, title: '', slug: '', excerpt: '', content: '', image_url: '' });

// Fungsi untuk mengubah string menjadi slug yang ramah URL
function stringToSlug(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '');
}

// Otomatis membuat slug saat judul diketik
watch(() => currentItem.value.title, (newTitle) => {
  // Hanya buat slug otomatis untuk post baru (yang belum punya id)
  if (!currentItem.value.id) {
    currentItem.value.slug = stringToSlug(newTitle);
  }
});

async function getPosts() {
  loading.value = true;
  const { data } = await supabase.from('posts').select('*').order('created_at', { ascending: false });
  posts.value = data || [];
  loading.value = false;
}

async function handleSave() {
  const itemToSave = { ...currentItem.value };
  // Hapus id dari objek yang akan disimpan karena Supabase menanganinya
  delete itemToSave.id;

  let error;
  if (currentItem.value.id) {
    // Mode EDIT
    ({ error } = await supabase.from('posts').update(itemToSave).eq('id', currentItem.value.id));
  } else {
    // Mode BUAT BARU
    ({ error } = await supabase.from('posts').insert([itemToSave]));
  }

  if (error) {
    alert(error.message);
  } else {
    resetForm();
    getPosts();
  }
}

async function handleDelete(id) {
  if (confirm('Anda yakin ingin menghapus post ini?')) {
    await supabase.from('posts').delete().eq('id', id);
    getPosts();
  }
}

function handleEdit(item) {
  currentItem.value = { ...item };
  showForm.value = true;
}

function resetForm() {
  currentItem.value = { id: null, title: '', slug: '', excerpt: '', content: '', image_url: '' };
  showForm.value = false;
}

onMounted(getPosts);
</script>

<template>
  <div class="admin-page">
    <h2>Kelola Blog</h2>
    <button @click="showForm = !showForm; if(!showForm) resetForm()" class="btn-add">
      {{ showForm ? 'Tutup Form' : 'Tambah Post Baru' }}
    </button>

    <form v-if="showForm" @submit.prevent="handleSave" class="item-form">
      <h3>{{ currentItem.id ? 'Edit Post' : 'Post Baru' }}</h3>
      <input v-model="currentItem.title" placeholder="Judul Artikel" required>
      <input v-model="currentItem.slug" placeholder="Slug (URL)" required>
      <input v-model="currentItem.image_url" placeholder="URL Gambar Utama">
      <textarea v-model="currentItem.excerpt" placeholder="Ringkasan Singkat (Excerpt)" rows="3"></textarea>
      <textarea v-model="currentItem.content" placeholder="Isi Lengkap Artikel" rows="10"></textarea>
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
          <th>Slug</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="posts.length === 0">
          <td colspan="3" style="text-align: center;">Belum ada data.</td>
        </tr>
        <tr v-for="item in posts" :key="item.id">
          <td>{{ item.title }}</td>
          <td>/blog/{{ item.slug }}</td>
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
.item-form { background: var(--bg-secondary-color); padding: 1.5rem; border-radius: 8px; margin-bottom: 2rem; display: flex; flex-direction: column; gap: 1rem; border: 1px solid var(--border-color); }
.item-form input, .item-form textarea { padding: 10px; border: 1px solid var(--border-color); border-radius: 4px; background-color: var(--bg-color); color: var(--text-color); }
.form-actions { display: flex; gap: 10px; }
.form-actions button { padding: 10px 15px; cursor: pointer; border-radius: 4px; border: 1px solid var(--border-color); }
table { width: 100%; border-collapse: collapse; margin-top: 1rem; background-color: var(--bg-secondary-color); }
th, td { border: 1px solid var(--border-color); padding: 12px; text-align: left; }
th { background-color: var(--bg-color); }
.actions button { margin-right: 5px; border: none; padding: 5px 10px; color: white; border-radius: 3px; cursor: pointer; }
.btn-edit { background: #ffc107; }
.btn-delete { background: #dc3545; }
</style>