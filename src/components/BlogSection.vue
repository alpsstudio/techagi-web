<script setup>
import { ref, onMounted } from 'vue';
import { supabase } from '../lib/supabaseClient';
import { RouterLink } from 'vue-router';

const posts = ref([]);
const loading = ref(true);

async function getPosts() {
  try {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(3);

    if (error) throw error;
    if (data) posts.value = data;
  } catch (error) {
    console.error("Gagal mengambil data blog:", error);
  } finally {
    loading.value = false;
  }
}

onMounted(getPosts);
</script>

<template>
  <section id="blog" class="section">
    <div class="container">
      <h2 class="section-title">
        <span style="background-color: var(--highlight-bg); color: var(--highlight-text); padding: 0.25rem 0.75rem; border-radius: 7px; box-decoration-break: clone; -webkit-box-decoration-break: clone;">
          Wawasan dari Blog Kami
        </span>
      </h2>

      <div v-if="loading"><p>Memuat artikel...</p></div>
      <div v-else-if="posts.length === 0"><p>Belum ada artikel untuk ditampilkan.</p></div>
      
      <div v-else class="blog-grid">
        <div v-for="post in posts" :key="post.id" class="blog-card">
          <RouterLink :to="'/blog/' + post.slug" class="card-link">
            <img :src="post.image_url" :alt="post.title">
            <div class="blog-content">
              <span class="blog-date">{{ new Date(post.created_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }) }}</span>
              <h3>{{ post.title }}</h3>
              <p>{{ post.excerpt }}</p>
              <span class="read-more">Baca Selengkapnya →</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section { padding: 4rem 0; text-align: center; background-color: var(--bg-secondary-color); border-top: 1px solid var(--border-color); }
.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
.blog-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 2rem; }
.blog-card {
  background: var(--bg-color);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 15px var(--shadow-color);
  border: 1px solid var(--border-color);
  text-align: left;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.blog-card:hover { transform: translateY(-5px); box-shadow: 0 8px 25px var(--shadow-color); }
.card-link { text-decoration: none; }
.blog-card img { width: 100%; height: 200px; object-fit: cover; }
.blog-content { padding: 1.5rem; }
.blog-date { font-size: 0.9rem; color: var(--text-secondary-color); margin-bottom: 0.5rem; display: block; }
.blog-content h3 { margin-top: 0; color: var(--text-color); }
.blog-content p { color: var(--text-secondary-color); }
.read-more { color: var(--primary-color); text-decoration: none; font-weight: bold; display: inline-block; margin-top: 1rem; }
</style>