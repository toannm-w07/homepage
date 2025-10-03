<template>
  <div 
    v-if="isLoading"
    class="fixed inset-0 bg-black z-50 flex items-center justify-center"
  >
    <!-- Loading Animation Container -->
    <div class="text-center">
      <!-- Simple Loading Spinner -->
      <div class="relative mb-8">
        <div class="w-16 h-16 mx-auto relative">
          <!-- Simple rotating circle -->
          <div class="w-16 h-16 border-4 border-gray-700 border-t-cyan-400 rounded-full animate-spin"></div>
          
          <!-- Inner pulse dot -->
          <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div class="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
      
      <!-- Loading Text -->
      <div class="space-y-4">
        <h2 
          class="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500"
          style="font-family: 'Josefin Sans', sans-serif;"
        >
          WTech
        </h2>
        <p class="text-gray-300 text-lg">Loading amazing experience...</p>
        
        <!-- Progress Bar -->
        <div class="w-64 h-2 bg-gray-800 rounded-full overflow-hidden mx-auto">
          <div 
            class="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all duration-300"
            :style="{ width: loadingProgress + '%' }"
          ></div>
        </div>
        
        <!-- Loading Percentage -->
        <p class="text-gray-400 text-sm">{{ Math.round(loadingProgress) }}%</p>
      </div>
      
      <!-- Subtle Background Particles -->
      <div class="absolute inset-0 pointer-events-none">
        <div 
          v-for="n in 6" 
          :key="n"
          class="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-30"
          :style="{
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            animationDelay: Math.random() * 3 + 's',
            animation: 'float 4s ease-in-out infinite'
          }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isLoading = ref(true)
const loadingProgress = ref(0)

const simulateLoading = () => {
  const interval = setInterval(() => {
    loadingProgress.value += Math.random() * 10
    
    if (loadingProgress.value >= 100) {
      loadingProgress.value = 100
      clearInterval(interval)
      
      // Hide loading screen after a short delay
      setTimeout(() => {
        isLoading.value = false
      }, 500)
    }
  }, 100)
}

onMounted(() => {
  // Start loading simulation immediately
  simulateLoading()
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@100;200;300;400;500;600;700&display=swap');

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-20px);
    opacity: 0.6;
  }
}

/* Smooth fade out transition */
.fade-out {
  opacity: 0;
  transition: opacity 0.5s ease-out;
}
</style>
