<template>
  <div>
    <Header />
    <div class="py-20 text-center">
      <h2 class="text-3xl font-bold mb-6">Our Features</h2>
      <div class="flex flex-wrap justify-center gap-8">
        <Feature1 />
        <Feature2 />
        <Feature3 />
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import Header from '../components/commons/Header.vue'
import Feature1 from '../components/features/Feature1.vue'
import Feature2 from '../components/features/Feature2.vue'
import Feature3 from '../components/features/Feature3.vue'
import Footer from '../components/commons/Footer.vue'
</script>

<style scoped>
@import "@/assets/css/tailwind.css";
</style>
