<script setup>
import { ref } from 'vue';

// Import semua komponen
import HeroSection from '../components/HeroSection.vue';
import ServicesSection from '../components/ServicesSection.vue';
import WhyChooseUsSection from '../components/WhyChooseUsSection.vue';
import PortfolioSection from '../components/PortfolioSection.vue';
import PartnerLogos from '../components/PartnerLogos.vue';
import TestimonialsSection from '../components/TestimonialsSection.vue';
import PricingSection from '../components/PricingSection.vue';
import BlogSection from '../components/BlogSection.vue';
import ProjectFormModal from '../components/ProjectFormModal.vue';

const isModalVisible = ref(false);
const openProjectModal = () => { isModalVisible.value = true; };
const closeProjectModal = () => { isModalVisible.value = false; };

const submitProject = (projectData) => {
  // Logika submit yang sudah ada sebelumnya
  console.log('Data Proyek Diterima:', projectData);
  alert('Permintaan Anda sedang diproses!');
  closeProjectModal();
};
</script>

<template>
  <main>
    <HeroSection @open-modal="openProjectModal" />
    <PartnerLogos />
    <ServicesSection />
    <WhyChooseUsSection />
    <PortfolioSection />
    <TestimonialsSection />
    <PricingSection />
    <BlogSection />

    <ProjectFormModal 
      :visible="isModalVisible" 
      @close-modal="closeProjectModal"
      @submit-project="submitProject"
    />
  </main>
</template>