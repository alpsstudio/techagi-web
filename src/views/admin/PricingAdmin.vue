<script setup>
import { ref, onMounted, computed } from 'vue';
import { supabase } from '../../lib/supabaseClient';

const pricings = ref([]);
const loading = ref(true);
const showForm = ref(false);
const currentItem = ref({ id: null, name: '', price: '', features: [], is_popular: false });

// Computed property untuk mengubah array features menjadi string di textarea
const featuresAsText = computed({
  get: () => currentItem.value.features.join('\n'),
  set: (val) => {
    currentItem.value.features = val.split('\n').filter(f => f.trim() !== '');
  }
});

async function getPricings() {
  loading.value = true;
  const { data } = await supabase.from('pricings').select('*').order('created_at');
  pricings.value = data || [];
  loading.value = false;
}

async function handleSave() {
  const itemToSave = {
    name: currentItem.value.name,
    price: currentItem.value.price,
    features: currentItem.value.features,
    is_popular: currentItem.value.is_popular,
  };

  let error;
  if (currentItem.value.id) {
    ({ error } = await supabase.from('pricings').update(itemToSave).eq('id', currentItem.value.id));
  } else {
    ({ error } = await supabase.from('pricings').insert([itemToSave]));
  }

  if (error) alert(error.message);
  resetForm();
  getPricings();
}

async function handleDelete(id) {
  if (confirm('Anda yakin ingin menghapus paket harga ini?')) {
    await supabase.from('pricings').delete().eq('id', id);
    getPricings();
  }
}

function handleEdit(item) {
  currentItem.value = { ...item };
  showForm.value = true;
}

function resetForm() {
  currentItem.value = { id: null, name: '', price: '', features: [], is_popular: false };
  showForm.value = false;
}

onMounted(getPricings);
</script>

<template>
  <div class="admin-page">
    <h2>Kelola Harga</h2>
    <button @click="showForm = !showForm; currentItem = { features: [] }" class="btn-add">
      {{ showForm ? 'Tutup Form' : 'Tambah Paket Harga' }}
    </button>

    <form v-if="showForm" @submit.prevent="handleSave" class="item-form">
      <h3>{{ currentItem.id ? 'Edit Paket' : 'Paket Baru' }}</h3>
      <input v-model="currentItem.name" placeholder="Nama Paket (e.g., Website)" required>
      <input v-model="currentItem.price" placeholder="Harga (e.g., 5 jt)">
      <textarea v-model="featuresAsText" placeholder="Fitur (satu fitur per baris)" rows="5"></textarea>
      <div class="checkbox-group">
        <input type="checkbox" v-model="currentItem.is_popular" id="is_popular">
        <label for="is_popular">Jadikan paket populer?</label>
      </div>
      <button type="submit">Simpan</button>
      <button type="button" @click="resetForm">Batal</button>
    </form>

    <div v-if="loading">Memuat data...</div>
    <table v-else>
      <thead>
        <tr>
          <th>Nama Paket</th>
          <th>Harga</th>
          <th>Fitur</th>
          <th>Populer</th>
          <th>Aksi</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in pricings" :key="item.id">
          <td>{{ item.name }}</td>
          <td>{{ item.price }}</td>
          <td>
            <ul>
              <li v-for="feature in item.features" :key="feature">{{ feature }}</li>
            </ul>
          </td>
          <td>{{ item.is_popular ? 'Ya' : 'Tidak' }}</td>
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
/* Anda bisa menggunakan style yang sama dengan halaman admin lainnya */
.admin-page { padding: 2rem; }
.btn-add { margin-bottom: 1rem; background: var(--primary-color); color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer; }
.item-form { background: #f9f9f9; padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem; display: flex; flex-direction: column; gap: 10px; }
.item-form input, .item-form textarea { padding: 8px; }
.item-form button { padding: 10px; cursor: pointer; }
.checkbox-group { display: flex; align-items: center; gap: 10px; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #ddd; padding: 8px; text-align: left; vertical-align: top; }
th { background-color: #f2f2f2; }
td ul { margin: 0; padding-left: 20px; }
.actions button { margin-right: 5px; border: none; padding: 5px 10px; color: white; border-radius: 3px; cursor: pointer; }
.btn-edit { background: #ffc107; }
.btn-delete { background: #dc3545; }
</style>