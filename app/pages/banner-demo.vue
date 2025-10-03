<template>
  <div class="banner-demo-page">
    <!-- Content overlay -->
    <div class="flex items-center justify-center h-full">
      <div class="text-center text-white max-w-4xl mx-auto px-4">
          <h1 class="text-6xl md:text-8xl font-bold mb-6 opacity-95">
            Wave Banner
          </h1>
          <p class="text-xl md:text-2xl mb-8 opacity-90">
            GPU-optimized Three.js wave animation with PointsMaterial
          </p>
          <p class="text-sm md:text-base mb-4 opacity-80">
            Move your mouse to control wave direction and amplitude
          </p>
          <p class="text-sm md:text-base mb-8 opacity-80">
            Scroll to increase/decrease wave speed and intensity
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              @click="goBack"
              class="px-8 py-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full font-semibold hover:bg-white/30 transition-all duration-300"
            >
              ← Back to Home
            </button>
            <button 
              @click="toggleStats"
              class="px-8 py-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full font-semibold hover:bg-white/30 transition-all duration-300"
            >
              {{ showStats ? 'Hide' : 'Show' }} Stats
            </button>
          </div>
        </div>
      </div>
      
      <!-- Technical info overlay -->
      <div class="absolute bottom-4 left-4 text-white/70 text-sm">
        <div class="bg-black/50 backdrop-blur-sm p-4 rounded-lg">
          <h3 class="font-semibold mb-2">Advanced Interactive Features:</h3>
          <ul class="space-y-1 text-xs">
            <li>• Mouse controls wave direction & amplitude</li>
            <li>• Scroll controls wave speed & intensity</li>
            <li>• Micro-sized glowing particles (0.015)</li>
            <li>• Smooth easing & interpolation</li>
            <li>• GPU-optimized BufferGeometry</li>
            <li>• Neon gradient colors</li>
            <li>• Real-time performance stats</li>
            <li>• Complete memory cleanup</li>
          </ul>
        </div>
      </div>
      
      <!-- Configuration controls -->
      <div class="absolute bottom-4 right-4 text-white/70 text-sm">
        <div class="bg-black/50 backdrop-blur-sm p-4 rounded-lg">
          <h3 class="font-semibold mb-2">Live Controls:</h3>
          <div class="space-y-2 text-xs">
            <div>
              <label for="waveSpeed" class="block mb-1">Wave Speed:</label>
              <input 
                id="waveSpeed"
                v-model.number="waveSpeed" 
                type="range" 
                min="0.005" 
                max="0.05" 
                step="0.005"
                class="w-20"
              >
              <span class="ml-2">{{ waveSpeed }}</span>
            </div>
            <div>
              <label for="waveAmplitude" class="block mb-1">Wave Amplitude:</label>
              <input 
                id="waveAmplitude"
                v-model.number="waveAmplitude" 
                type="range" 
                min="2" 
                max="15" 
                step="1"
                class="w-20"
              >
              <span class="ml-2">{{ waveAmplitude }}</span>
            </div>
          </div>
        </div>
      </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const showStats = ref(true)
const waveSpeed = ref(0.02)
const waveAmplitude = ref(8)

const goBack = () => {
  navigateTo('/')
}

const toggleStats = () => {
  showStats.value = !showStats.value
}

// Set page title
useHead({
  title: 'Wave Banner Demo - WTech',
  meta: [
    { name: 'description', content: 'GPU-optimized Three.js wave banner with PointsMaterial and BufferGeometry' }
  ]
})
</script>

<style scoped>
.banner-demo-page {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: #000000;
}

/* Ensure proper layering */
.banner-demo-page > * {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>
