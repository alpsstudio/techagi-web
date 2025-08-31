<script setup>
import { ref, onMounted, watch, computed } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { useHead } from '@unhead/vue';
import { supabase } from '../lib/supabaseClient';

// Impor komponen anak
import AuthorBox from '../components/AuthorBox.vue';
import RelatedPosts from '../components/RelatedPosts.vue';
import SocialShare from '../components/SocialShare.vue';

const route = useRoute();
const post = ref(null);
const ads = ref([]);
const loading = ref(true);

const currentUrl = computed(() => window.location.href);

// Meta tags untuk SEO dan Rich Link Preview (diaktifkan kembali)
const pageMeta = computed(() => {
  if (!post.value) {
    return { title: 'TechAGI Blog' };
  }
  return {
    title: `${post.value.title} | TechAGI`,
    meta: [
      { name: 'description', content: post.value.excerpt },
      { property: 'og:title', content: post.value.title },
      { property: 'og:description', content: post.value.excerpt },
      { property: 'og:image', content: post.value.image_url },
      { property: 'og:url', content: currentUrl.value },
      { property: 'og:type', content: 'article' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  };
});
useHead(pageMeta);

// Membagi konten untuk disisipkan iklan (diaktifkan kembali)
const contentPart1 = computed(() => {
  if (!post.value?.content) return '';
  const paragraphs = post.value.content.split('\n\n');
  return paragraphs.length < 3 ? post.value.content : paragraphs.slice(0, 2).join('\n\n');
});
const contentPart2 = computed(() => {
  if (!post.value?.content) return '';
  const paragraphs = post.value.content.split('\n\n');
  return paragraphs.length < 3 ? '' : paragraphs.slice(2).join('\n\n');
});

// Filter iklan berdasarkan penempatan (diaktifkan kembali)
const inContentAd = computed(() => ads.value.find(ad => ad.placement === 'in_content'));
const sidebarAd = computed(() => ads.value.find(ad => ad.placement === 'sidebar'));

// Fetch post, increment view count, dan fetch ads
async function getPost(slug) {
  loading.value = true;
  post.value = null;
  try {
    const { data: postData, error } = await supabase.from('posts').select('*').eq('slug', slug).single();
    if (error && error.code !== 'PGRST116') throw error;
    post.value = postData;

    if (post.value) {
      await supabase.rpc('increment_view', { post_id_to_increment: post.value.id });
      const { data: adsData } = await supabase.from('ads').select('*').eq('is_active', true);
      ads.value = adsData || [];
    }
  } catch (err) {
    console.error("Error fetching post:", err);
  } finally {
    loading.value = false;
  }
}

onMounted(() => { if (route.params.slug) getPost(route.params.slug); });
watch(() => route.params.slug, (newSlug) => { if (newSlug) getPost(newSlug); });
</script>

<template>
  <main>
    <div v-if="loading" class="container loading-container">
      <p>Memuat artikel...</p>
    </div>
    <div v-else-if="!post" class="container not-found-container">
      <h2>Artikel tidak ditemukan</h2>
      <RouterLink to="/" class="back-link">Kembali ke Beranda</RouterLink>
    </div>
    <div v-else>
      <div class="breadcrumbs">
        <div class="container">
          <RouterLink to="/">Beranda</RouterLink> > 
          <span>Blog</span> > 
          <span class="truncate">{{ post.title }}</span>
        </div>
      </div>
      <div class="container content-layout">
        <article class="post-content">
          <h1 class="post-title">{{ post.title }}</h1>
          <div class="meta-container">
             <p class="post-meta">Dipublikasikan pada {{ new Date(post.created_at).toLocaleDateString('id-ID', { dateStyle: 'full' }) }}</p>
             <span class="view-count">👁️ {{ post.view_count }} kali dilihat</span>
          </div>
          <img v-if="post.image_url" :src="post.image_url" :alt="post.title" class="post-featured-image">
          
          <div class="post-body" v-html="contentPart1.replace(/\n/g, '<br>')"></div>
          
          <div v-if="inContentAd" class="ad-container in-content-ad">
            <a :href="inContentAd.link_url" target="_blank" rel="noopener noreferrer">
              <img :src="inContentAd.image_url" alt="Advertisement">
            </a>
          </div>

          <div class="post-body" v-html="contentPart2.replace(/\n/g, '<br>')"></div>

          <SocialShare :title="post.title" :url="currentUrl" />
        </article>
        
        <aside class="sidebar">
          <AuthorBox />
          <div v-if="sidebarAd" class="ad-container sidebar-ad">
            <a :href="sidebarAd.link_url" target="_blank" rel="noopener noreferrer">
              <img :src="sidebarAd.image_url" alt="Advertisement">
            </a>
          </div>
          <RelatedPosts :currentPostId="post.id" />
        </aside>
      </div>
    </div>
  </main>
</template>

<style scoped>
/* Style Anda yang sudah ada sebelumnya diletakkan di sini */
.container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
.loading-container, .not-found-container { text-align: center; padding: 5rem 0; }
.back-link { color: var(--primary-color); text-decoration: none; font-weight: bold; }
.breadcrumbs {
  background-color: var(--bg-secondary-color);
  padding: 1rem 0;
  border-bottom: 1px solid var(--border-color);
  font-size: 0.9rem;
}
.breadcrumbs .container { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.breadcrumbs span { color: var(--text-secondary-color); }
.breadcrumbs a { color: var(--primary-color); text-decoration: none; }
.content-layout {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 3rem;
  padding-top: 3rem;
  padding-bottom: 3rem;
}
.post-content { min-width: 0; }
.post-title { font-size: 2.8rem; margin-top: 0; margin-bottom: 1rem; line-height: 1.2; }
.meta-container { display: flex; flex-wrap: wrap; gap: 1.5rem; align-items: center; color: var(--text-secondary-color); margin-bottom: 2rem; }
.post-meta { margin-bottom: 0; }
.view-count { font-size: 0.9rem; }
.post-featured-image { width: 100%; border-radius: 10px; margin-bottom: 2rem; }
.post-body { line-height: 1.8; font-size: 1.1rem; }
.ad-container { margin: 2rem 0; text-align: center; }
.ad-container img { max-width: 100%; border-radius: 5px; }
.sidebar-ad { margin-top: 2rem; }
.sidebar { position: sticky; top: 120px; align-self: flex-start; }
@media (max-width: 992px) { .content-layout { grid-template-columns: 1fr; } .sidebar { position: static; margin-top: 3rem; } }
@media (max-width: 768px) { .post-title { font-size: 2rem; } }
</style>