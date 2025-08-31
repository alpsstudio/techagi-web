<script setup>
import { ref, onMounted, watch } from 'vue';
import { supabase } from '../lib/supabaseClient';
import { RouterLink } from 'vue-router';

const props = defineProps({
  currentPostId: Number, // Menerima ID post saat ini untuk dikecualikan
});

const relatedPosts = ref([]);

async function getRelatedPosts() {
  const { data } = await supabase
    .from('posts')
    .select('title, slug, image_url')
    .neq('id', props.currentPostId) // tidak sama dengan ID post saat ini
    .limit(3); // Ambil 3 artikel
  
  if (data) {
    relatedPosts.value = data;
  }
}

// Panggil saat komponen dimuat dan saat currentPostId berubah
onMounted(getRelatedPosts);
watch(() => props.currentPostId, getRelatedPosts);
</script>

<template>
  <div class="related-posts">
    <h4>Artikel Lainnya</h4>
    <div v-if="relatedPosts.length > 0">
      <div v-for="post in relatedPosts" :key="post.slug" class="post-item">
        <img :src="post.image_url" alt="">
        <RouterLink :to="'/blog/' + post.slug">{{ post.title }}</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.related-posts {
  background-color: var(--bg-secondary-color);
  border: 1px solid var(--border-color);
  border-radius: 8px;
  padding: 1.5rem;
  margin-top: 2rem;
}
h4 {
  margin-top: 0;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 1rem;
  margin-bottom: 1rem;
}
.post-item {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin-bottom: 1rem;
}
.post-item img {
  width: 70px;
  height: 50px;
  object-fit: cover;
  border-radius: 5px;
}
.post-item a {
  text-decoration: none;
  color: var(--text-color);
  font-weight: 500;
}
.post-item a:hover {
  color: var(--primary-color);
}
</style>