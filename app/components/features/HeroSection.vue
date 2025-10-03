<template>
  <section class="relative h-screen overflow-hidden" aria-label="Hero section">
    <!-- Enhanced Content Overlay with 3D Effects -->
    <div class="flex items-center justify-center h-full">
      <div class="text-center text-white px-4 max-w-4xl mx-auto hero-content">
        <div class="hero-title-container">
        <h1 
          class="text-6xl md:text-8xl font-bold mb-6 hero-title"
          style="font-family: 'Inter', sans-serif; color: #ffffff;"
        >
          <span class="letter-animate" aria-hidden="true" data-letter="W">W</span>
          <span class="letter-animate" aria-hidden="true" data-letter="T">T</span>
          <span class="letter-animate" aria-hidden="true" data-letter="e">e</span>
          <span class="letter-animate" aria-hidden="true" data-letter="c">c</span>
          <span class="letter-animate" aria-hidden="true" data-letter="h">h</span>
          <span class="sr-only">WTech</span>
        </h1>
        </div>
        
        <p 
          class="text-xl md:text-2xl mb-8 hero-subtitle"
          style="color: #e5e7eb;"
        >
          Innovating the Future with 
          <span class="gradient-text" style="color: #06b6d4;">Cutting-Edge Technology</span>
        </p>
        
        <div 
          class="flex flex-col sm:flex-row gap-4 justify-center hero-buttons"
        >
          <button 
            class="cta-button primary px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25 neon-glow focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-900"
            style="color: #ffffff;"
            aria-label="Explore our work and projects"
          >
            <span class="button-text">Explore Our Work</span>
            <div class="button-shine"></div>
          </button>
          <button 
            class="cta-button secondary px-8 py-4 border-2 border-white rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 neon-border focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-900"
            style="color: #ffffff;"
            aria-label="Get started with our services"
          >
            <span class="button-text">Get Started</span>
            <div class="button-shine"></div>
          </button>
        </div>
      </div>
      
      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div class="animate-bounce">
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'

const heroTitle = ref(null)

const animateText = async () => {
  await nextTick()
  
  const letters = document.querySelectorAll('.letter-animate')
  
  // Simple staggered entrance animation
  letters.forEach((letter, index) => {
    // Initial state - simple fade in from bottom
    letter.style.opacity = '0'
    letter.style.transform = 'translateY(30px)'
    
    // Animate in with simple stagger
    setTimeout(() => {
      letter.style.transition = 'all 0.8s ease-out'
      letter.style.opacity = '1'
      letter.style.transform = 'translateY(0)'
    }, index * 100)
  })
}

onMounted(() => {
  setTimeout(animateText, 500)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@100;200;300;400;500;600;700&display=swap');

/* Background removed to show 3D Wave Banner */

button {
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.8;
  }
}

/* Simple Linear WTech Text Animation */
.letter-animate {
  display: inline-block;
  background: linear-gradient(90deg, #ffffff, #06b6d4, #ffffff);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: simpleGlow 3s linear infinite;
}

@keyframes simpleGlow {
  0% {
    background-position: 0% 50%;
    text-shadow: 0 0 10px rgba(34, 211, 238, 0.3);
  }
  50% {
    background-position: 100% 50%;
    text-shadow: 0 0 20px rgba(34, 211, 238, 0.6);
  }
  100% {
    background-position: 0% 50%;
    text-shadow: 0 0 10px rgba(34, 211, 238, 0.3);
  }
}

.gradient-text {
  color: #06b6d4; /* WCAG AA compliant cyan */
  text-shadow: 0 0 10px rgba(6, 182, 212, 0.5);
}

.cta-button {
  position: relative;
  overflow: hidden;
  transform-style: preserve-3d;
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.cta-button:hover {
  transform: translateY(-5px) rotateX(10deg);
}

.button-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.6s ease;
}

.cta-button:hover .button-shine {
  left: 100%;
}

.neon-glow {
  box-shadow: 
    0 0 20px rgba(6, 182, 212, 0.5),
    inset 0 0 20px rgba(6, 182, 212, 0.1);
}

.neon-glow:hover {
  box-shadow: 
    0 0 30px rgba(6, 182, 212, 0.8),
    0 0 60px rgba(6, 182, 212, 0.4),
    inset 0 0 30px rgba(6, 182, 212, 0.2);
}

.neon-border {
  position: relative;
}

.neon-border::before {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear-gradient(45deg, #06b6d4, #8b5cf6);
  border-radius: inherit;
  z-index: -1;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.neon-border:hover::before {
  opacity: 1;
  animation: borderGlow 1.5s ease-in-out infinite;
}

@keyframes borderGlow {
  0%, 100% {
    filter: brightness(1);
  }
  50% {
    filter: brightness(1.5);
  }
}

/* Particle animations removed to show 3D Wave Banner Background */

/* Mobile responsiveness */
@media (max-width: 768px) {
  .title-word:hover {
    transform: scale(1.1);
  }
  
  .cta-button:hover {
    transform: translateY(-2px);
  }
}
</style>
