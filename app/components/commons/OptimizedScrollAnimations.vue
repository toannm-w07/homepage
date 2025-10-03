<template>
  <div class="optimized-scroll-animations">
    <!-- Enhanced Scroll Progress Bar -->
    <div class="fixed top-0 left-0 w-full h-1 z-50 bg-gray-900/20">
      <div 
        ref="progressBar"
        class="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 transform origin-left"
        style="transform: scaleX(0);"
      ></div>
    </div>

    <!-- Enhanced Navigation Dots -->
    <div class="fixed right-6 top-1/2 transform -translate-y-1/2 z-40 space-y-4">
      <button
        v-for="(section, index) in sections"
        :key="index"
        @click="scrollToSection(section.id)"
        :class="[
          'group relative w-3 h-3 rounded-full border-2 transition-all duration-300 hover:scale-125 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-900',
          activeSection === section.id 
            ? 'border-cyan-400 bg-cyan-400 shadow-lg shadow-cyan-400/50' 
            : 'border-gray-400 bg-transparent hover:border-cyan-400 hover:bg-cyan-400/20'
        ]"
        :title="section.name"
        :aria-label="`Navigate to ${section.name} section`"
      >
        <!-- Tooltip -->
        <div class="absolute -left-20 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div class="text-xs text-white bg-gray-900 px-2 py-1 rounded whitespace-nowrap border border-gray-700">
            {{ section.name }}
          </div>
        </div>
      </button>
    </div>

    <!-- Enhanced Back to Top Button -->
    <button
      v-show="showBackToTop"
      @click="scrollToTop"
      class="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all duration-300 z-40 group focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-900"
      aria-label="Back to top"
    >
      <svg class="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
      </svg>
    </button>

    <!-- Optimized Neon Cursor Follower -->
    <div 
      ref="cursorFollower"
      class="fixed w-4 h-4 rounded-full opacity-0 pointer-events-none z-50 transition-opacity duration-300"
      :style="{
        left: cursorX + 'px',
        top: cursorY + 'px',
        background: 'radial-gradient(circle, rgba(34, 211, 238, 0.9) 0%, rgba(147, 51, 234, 0.7) 50%, transparent 100%)',
        transform: 'translate(-50%, -50%)'
      }"
    ></div>
    
    <!-- Cursor trail particles -->
    <div 
      v-for="particle in cursorTrail"
      :key="particle.id"
      class="fixed w-1 h-1 rounded-full pointer-events-none z-40"
      :style="{
        left: particle.x + 'px',
        top: particle.y + 'px',
        background: 'rgba(34, 211, 238, 0.8)',
        transform: 'translate(-50%, -50%)',
        opacity: particle.opacity
      }"
    ></div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, nextTick } from 'vue'

const scrollProgress = ref(0)
const activeSection = ref('hero')
const showBackToTop = ref(false)
const cursorFollower = ref(null)
const progressBar = ref(null)

const sections = [
  { id: 'hero', name: 'Hero' },
  { id: 'about', name: 'About' },
  { id: 'services', name: 'Services' },
  { id: 'portfolio', name: 'Portfolio' },
  { id: 'contact', name: 'Contact' }
]

// Enhanced cursor tracking
let mouseX = 0
let mouseY = 0
let cursorX = 0
let cursorY = 0
let animationFrame = null

// Cursor trail particles
const cursorTrail = reactive([])
let trailId = 0

// GSAP ScrollTrigger setup
let gsap = null
let ScrollTrigger = null

const initGSAP = () => {
  if (typeof window !== 'undefined' && window.gsap) {
    gsap = window.gsap
    ScrollTrigger = window.ScrollTrigger
    
    // Register ScrollTrigger plugin
    if (ScrollTrigger) {
      ScrollTrigger.defaults({
        toggleActions: "play none none reverse"
      })
    }
  }
}

const updateScrollProgress = () => {
  if (!progressBar.value) return
  
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  const progress = Math.min(scrollTop / docHeight, 1)
  
  scrollProgress.value = progress
  
  // Use GSAP for smooth progress bar animation
  if (gsap) {
    gsap.to(progressBar.value, {
      scaleX: progress,
      duration: 0.1,
      ease: "none"
    })
  }
}

const updateActiveSection = () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop
  const windowHeight = window.innerHeight
  
  sections.forEach(section => {
    const element = document.getElementById(section.id)
    if (element) {
      const rect = element.getBoundingClientRect()
      const elementTop = rect.top + scrollTop
      const elementBottom = elementTop + rect.height
      
      if (scrollTop >= elementTop - windowHeight / 2 && scrollTop < elementBottom - windowHeight / 2) {
        activeSection.value = section.id
      }
    }
  })
  
  showBackToTop.value = scrollTop > 300
}

const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

const handleMouseMove = (e) => {
  mouseX = e.clientX
  mouseY = e.clientY
  
  // Show cursor follower
  if (cursorFollower.value) {
    cursorFollower.value.style.opacity = '1'
  }
  
  // Add trail particle
  cursorTrail.push({
    id: trailId++,
    x: e.clientX,
    y: e.clientY,
    opacity: 1
  })
  
  // Limit trail length
  if (cursorTrail.length > 8) {
    cursorTrail.shift()
  }
}

const handleMouseLeave = () => {
  // Hide cursor follower when mouse leaves window
  if (cursorFollower.value) {
    cursorFollower.value.style.opacity = '0'
  }
}

const animateCursor = () => {
  cursorX += (mouseX - cursorX) * 0.15
  cursorY += (mouseY - cursorY) * 0.15
  
  // Update trail particles
  cursorTrail.forEach((particle, index) => {
    particle.opacity -= 0.08
    if (particle.opacity <= 0) {
      cursorTrail.splice(index, 1)
    }
  })
  
  animationFrame = requestAnimationFrame(animateCursor)
}

// Throttled scroll handler for better performance
let scrollTimeout = null
const throttledScrollHandler = () => {
  if (scrollTimeout) return
  
  scrollTimeout = setTimeout(() => {
    updateScrollProgress()
    updateActiveSection()
    scrollTimeout = null
  }, 16) // ~60fps
}

const setupScrollAnimations = async () => {
  await nextTick()
  
  if (!gsap || !ScrollTrigger) return
  
  // Register ScrollTrigger
  gsap.registerPlugin(ScrollTrigger)
  
  // Optimized scroll animations using GSAP
  const animatedElements = document.querySelectorAll('.gsap-animate')
  
  animatedElements.forEach((element, index) => {
    const sectionId = element.closest('section')?.id
    
    // Set initial states for performance
    element.style.willChange = 'transform, opacity'
    
    // Create animations based on section type
    switch (sectionId) {
      case 'hero':
        gsap.fromTo(element, 
          { 
            y: 100, 
            opacity: 0, 
            rotationY: 15,
            transformOrigin: "center center"
          },
          {
            y: 0,
            opacity: 1,
            rotationY: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        )
        break
        
      case 'about':
        gsap.fromTo(element,
          {
            x: 100,
            opacity: 0,
            rotationY: -15,
            transformOrigin: "center center"
          },
          {
            x: 0,
            opacity: 1,
            rotationY: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        )
        break
        
      case 'services':
        gsap.fromTo(element,
          {
            y: 80,
            opacity: 0,
            rotationX: 10,
            transformOrigin: "center center"
          },
          {
            y: 0,
            opacity: 1,
            rotationX: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        )
        break
        
      case 'portfolio':
        gsap.fromTo(element,
          {
            scale: 0.8,
            opacity: 0,
            rotation: 10,
            transformOrigin: "center center"
          },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 1,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: element,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        )
        break
        
      case 'contact':
        gsap.fromTo(element,
          {
            y: 80,
            opacity: 0,
            rotationX: -10,
            transformOrigin: "center center"
          },
          {
            y: 0,
            opacity: 1,
            rotationX: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        )
        break
        
      default:
        // Default animation
        gsap.fromTo(element,
          {
            y: 50,
            opacity: 0
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
              end: "bottom 15%",
              toggleActions: "play none none reverse"
            }
          }
        )
    }
  })
  
  // Refresh ScrollTrigger after setup
  ScrollTrigger.refresh()
}

onMounted(async () => {
  // Initialize GSAP
  initGSAP()
  
  // Wait for GSAP to load
  const checkGSAP = setInterval(() => {
    if (window.gsap && window.ScrollTrigger) {
      clearInterval(checkGSAP)
      initGSAP()
      setupScrollAnimations()
    }
  }, 100)
  
  // Initial setup
  updateScrollProgress()
  updateActiveSection()
  
  // Add event listeners with throttling
  window.addEventListener('scroll', throttledScrollHandler, { passive: true })
  window.addEventListener('mousemove', handleMouseMove, { passive: true })
  window.addEventListener('mouseleave', handleMouseLeave, { passive: true })
  
  // Start cursor animation
  animateCursor()
  
  // Cleanup check after 5 seconds
  setTimeout(() => {
    clearInterval(checkGSAP)
  }, 5000)
})

onUnmounted(() => {
  // Clean up event listeners
  window.removeEventListener('scroll', throttledScrollHandler)
  window.removeEventListener('mousemove', handleMouseMove)
  window.removeEventListener('mouseleave', handleMouseLeave)
  
  // Cancel animation frame
  if (animationFrame) {
    cancelAnimationFrame(animationFrame)
  }
  
  // Clear scroll timeout
  if (scrollTimeout) {
    clearTimeout(scrollTimeout)
  }
  
  // Kill all ScrollTrigger instances
  if (ScrollTrigger) {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  }
})
</script>

<style scoped>
.optimized-scroll-animations {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1000;
}

.optimized-scroll-animations button {
  pointer-events: all;
}

/* WCAG AA Compliant Colors */
.bg-gray-900 {
  background-color: #111827; /* High contrast */
}

.text-white {
  color: #ffffff; /* 4.5:1 contrast ratio on dark backgrounds */
}

.border-gray-400 {
  border-color: #9ca3af; /* Sufficient contrast */
}

.border-gray-700 {
  border-color: #374151; /* Good contrast */
}

/* Enhanced focus states for accessibility */
button:focus {
  outline: 2px solid #06b6d4;
  outline-offset: 2px;
}

/* Smooth transitions */
* {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Mobile responsiveness */
@media (max-width: 768px) {
  .optimized-scroll-animations {
    display: none; /* Hide on mobile for better performance */
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .optimized-scroll-animations * {
    transition: none;
    animation: none;
  }
  
  .optimized-scroll-animations {
    display: none;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .bg-gradient-to-r {
    background: #ffffff;
    color: #000000;
  }
  
  .border-cyan-400 {
    border-color: #00ffff;
  }
}
</style>
