<template>
  <div class="layout-container relative">
    <!-- 3D Wave Banner Background - Fixed with Max Z-Index -->
    <Banner 
      :gridWidth="120" 
      :gridHeight="80" 
      :waveSpeed="0.015"
      :waveAmplitude="6"
      :particleSize="0.015"
      :enableMouseInteraction="true"
      :enableScrollInteraction="true"
      :mouseSensitivity="0.002"
      :scrollSensitivity="0.001"
      :maxScrollSpeed="0.05"
      :showStats="false"
    />
    
    <!-- Main Content -->
    <div class="relative z-[10001]">
      <slot />
    </div>
  </div>
</template>

<script setup>
import Banner from '../components/features/Banner.vue'
</script>

<style scoped>
.layout-container {
  min-height: 100vh;
}
</style>
