<script setup>
import { computed } from 'vue';

const props = defineProps({
  title: String,
  url: String,
});

const encodedUrl = computed(() => encodeURIComponent(props.url));
const encodedTitle = computed(() => encodeURIComponent(props.title));

const whatsappUrl = computed(() => `https://api.whatsapp.com/send?text=${encodedTitle.value}%20${encodedUrl.value}`);
const facebookUrl = computed(() => `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl.value}`);
const xUrl = computed(() => `https://twitter.com/intent/tweet?url=${encodedUrl.value}&text=${encodedTitle.value}`);
</script>

<template>
  <div class="social-share">
    <h4>Bagikan Artikel Ini</h4>
    <div class="buttons">
      <a :href="whatsappUrl" target="_blank" class="wa">WhatsApp</a>
      <a :href="facebookUrl" target="_blank" class="fb">Facebook</a>
      <a :href="xUrl" target="_blank" class="x">X</a>
    </div>
  </div>
</template>

<style scoped>
.social-share { margin: 2rem 0; }
.buttons { display: flex; gap: 1rem; }
.buttons a {
  padding: 0.5rem 1rem;
  color: white;
  text-decoration: none;
  border-radius: 5px;
  font-weight: 500;
  font-size: 0.9rem;
}
.wa { background-color: #25D366; }
.fb { background-color: #1877F2; }
.x { background-color: #000000; }
</style>