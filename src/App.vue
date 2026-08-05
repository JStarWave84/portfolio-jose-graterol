<script setup>
import Navbar from '@/components/Navbar.vue'
import FooterSection from '@/components/FooterSection.vue'
import NetworkBg from '@/components/NetworkBg.vue'
</script>

<template>
  <div class="relative min-h-screen bg-bg text-ink">
    <NetworkBg />
    <div class="noise-overlay" />

    <Navbar />
    <router-view />
    <FooterSection />
  </div>
</template>