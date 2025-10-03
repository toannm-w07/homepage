<template>
  <div class="wave-demo-page">
    <!-- 3D Animated Wave Banner -->
    <WaveBanner />
    
    <!-- Content overlay -->
    <div class="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
      <div class="text-center text-white">
        <h1 class="text-6xl md:text-8xl font-bold mb-6 opacity-90">
          3D Wave Banner
        </h1>
        <p class="text-xl md:text-2xl mb-8 opacity-80">
          GPU-optimized particle animation with neon gradients
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center pointer-events-auto">
          <button 
            @click="goBack"
            class="px-8 py-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full font-semibold hover:bg-white/30 transition-all duration-300"
          >
            ← Back to Home
          </button>
          <button 
            @click="togglePause"
            class="px-8 py-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full font-semibold hover:bg-white/30 transition-all duration-300"
          >
            {{ isPaused ? '▶ Resume' : '⏸ Pause' }} Animation
          </button>
        </div>
      </div>
    </div>
    
    <!-- Technical info -->
    <div class="absolute bottom-4 left-4 z-20 text-white/70 text-sm">
      <div class="bg-black/50 backdrop-blur-sm p-4 rounded-lg">
        <h3 class="font-semibold mb-2">Technical Features:</h3>
        <ul class="space-y-1 text-xs">
          <li>• GPU-friendly instanced particles</li>
          <li>• Custom shader materials for glow effects</li>
          <li>• Sine-wave fluid animation</li>
          <li>• Neon gradient colors (purple → blue → green)</li>
          <li>• 60fps performance optimization</li>
          <li>• Automatic cleanup on unmount</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import WaveBanner from '../components/features/WaveBanner.vue'

const isPaused = ref(false)

const goBack = () => {
  navigateTo('/')
}

const togglePause = () => {
  isPaused.value = !isPaused.value
  // The pause functionality would be implemented in the WaveBanner component
  // For now, this is just a demo of the UI
}

// Set page title
useHead({
  title: '3D Wave Banner Demo - WTech',
  meta: [
    { name: 'description', content: 'GPU-optimized 3D animated wave banner with instanced particles and neon gradients' }
  ]
})
</script>

<style scoped>
.wave-demo-page {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: #000000;
}

/* Ensure content is properly layered */
.wave-demo-page > * {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>
