<template>
  <div v-if="isClient" class="scroll-animations">
    <!-- Enhanced Scroll Progress Bar -->
    <div class="fixed top-0 left-0 w-full h-1 z-50">
      <div 
        class="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 transform origin-left transition-transform duration-100 ease-out relative overflow-hidden"
        :style="{ transform: `scaleX(${scrollProgress})` }"
      >
        <!-- Animated shimmer effect -->
        <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-shimmer"></div>
      </div>
    </div>

    <!-- Enhanced Floating Navigation Dots -->
    <div class="fixed right-8 top-1/2 transform -translate-y-1/2 z-40 flex flex-col space-y-4 bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl p-3 shadow-2xl">
      <button
        v-for="(section, index) in sections"
        :key="index"
        @click="scrollToSection(section.id)"
        :class="[
          'group relative w-5 h-5 rounded-full border-2 transition-all duration-500 hover:scale-150 backdrop-blur-sm',
          activeSection === section.id 
            ? 'border-cyan-400 bg-gradient-to-br from-cyan-400/30 to-blue-500/20 shadow-cyan-400/60 shadow-lg' 
            : 'border-white/40 bg-white/5 hover:border-cyan-400 hover:bg-gradient-to-br hover:from-cyan-400/15 hover:to-blue-500/10 hover:shadow-cyan-400/30 hover:shadow-lg'
        ]"
        :title="section.name"
      >
        <!-- Enhanced glowing dot effect -->
        <div 
          v-if="activeSection === section.id"
          class="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 animate-pulse shadow-lg"
          style="box-shadow: 0 0 25px rgba(34, 211, 238, 0.9), 0 0 50px rgba(59, 130, 246, 0.4);"
        ></div>
        
        <!-- Enhanced section tooltip -->
        <div class="absolute -left-10 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div class="text-[10px] text-white bg-gradient-to-r from-black/80 to-gray-900/80 backdrop-blur-sm px-2 py-1 rounded-md whitespace-nowrap border border-white/20 shadow-lg">
            {{ section.name }}
          </div>
        </div>
      </button>
    </div>

    <!-- Enhanced Back to Top Button -->
    <button
      v-show="showBackToTop"
      @click="scrollToTop"
      class="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all duration-300 z-40 group"
      style="box-shadow: 0 0 30px rgba(34, 211, 238, 0.4);"
    >
      <svg class="w-6 h-6 transition-transform duration-300 group-hover:-translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
      </svg>
      
      <!-- Ripple effect -->
      <div class="absolute inset-0 rounded-full bg-white/20 scale-0 group-hover:scale-150 transition-transform duration-500"></div>
    </button>

    <!-- Enhanced Neon Cursor Follower -->
    <div 
      ref="cursorFollower"
      class="fixed w-6 h-6 rounded-full opacity-0 pointer-events-none z-50 transition-opacity duration-300"
      :style="{
        left: cursorX + 'px',
        top: cursorY + 'px',
        background: 'radial-gradient(circle, rgba(34, 211, 238, 0.8) 0%, rgba(147, 51, 234, 0.6) 50%, transparent 100%)',
        boxShadow: '0 0 20px rgba(34, 211, 238, 0.8), 0 0 40px rgba(147, 51, 234, 0.4)',
        transform: 'translate(-50%, -50%)'
      }"
    ></div>
    
    <!-- Cursor trail particles -->
    <div 
      v-for="particle in cursorTrail"
      :key="particle.id"
      class="fixed w-2 h-2 rounded-full pointer-events-none z-40"
      :style="{
        left: particle.x + 'px',
        top: particle.y + 'px',
        background: 'rgba(34, 211, 238, 0.6)',
        boxShadow: '0 0 10px rgba(34, 211, 238, 0.8)',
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
const isClient = ref(false)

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

const updateScrollProgress = () => {
  if (typeof window === 'undefined') return
  
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = Math.min(scrollTop / docHeight, 1)
  
  // Show back to top button after scrolling down
  showBackToTop.value = scrollTop > 500
}

const updateActiveSection = () => {
  if (typeof window === 'undefined') return
  
  const windowHeight = window.innerHeight
  
  for (const section of sections) {
    const element = document.getElementById(section.id)
    if (element) {
      const rect = element.getBoundingClientRect()
      if (rect.top <= windowHeight / 2 && rect.bottom >= windowHeight / 2) {
        activeSection.value = section.id
        break
      }
    }
  }
}

const scrollToSection = (sectionId) => {
  if (typeof window === 'undefined') return
  
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
}

const scrollToTop = () => {
  if (typeof window === 'undefined') return
  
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
  if (cursorTrail.length > 10) {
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
    particle.opacity -= 0.05
    if (particle.opacity <= 0) {
      cursorTrail.splice(index, 1)
    }
  })
  
  animationFrame = requestAnimationFrame(animateCursor)
}

const addScrollAnimations = () => {
  // Wait for GSAP to be available and ensure we're on client side
  if (typeof window === 'undefined' || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
    setTimeout(addScrollAnimations, 100)
    return
  }

  // Register ScrollTrigger plugin
  window.gsap.registerPlugin(window.ScrollTrigger)

  // Enhanced GSAP ScrollTrigger animations
  const gsapAnimateElements = document.querySelectorAll('.gsap-animate')
  
  gsapAnimateElements.forEach((element) => {
    const sectionId = element.closest('section')?.id || 'default'
    
    // Set initial state
    window.gsap.set(element, {
      opacity: 0,
      y: 100,
      rotationY: 15,
      scale: 0.9
    })

    // Create ScrollTrigger animation based on section
    const animationConfig = getAnimationConfig(sectionId)
    
    window.gsap.to(element, {
      ...animationConfig,
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
        markers: false,
        once: false
      }
    })
  })

  // Button and card animations will be added later for immediate response

  // Also add Intersection Observer as fallback
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
          
          // Add specific 3D effects based on section
          const sectionId = entry.target.closest('section')?.id
          if (sectionId) {
            addSectionSpecificEffects(entry.target, sectionId)
          }
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    }
  )

  // Observe all elements with animation classes
  const animatedElements = document.querySelectorAll('.gsap-animate, .animate-on-scroll')
  animatedElements.forEach((el) => observer.observe(el))
}

const addButtonAnimations = () => {
  // Ensure we're on client side
  if (typeof window === 'undefined') return
  
  // Animate all buttons with smooth CSS-based effects
  const buttons = document.querySelectorAll('button, .cta-button, .btn-primary, .btn-secondary')
  
  buttons.forEach((button) => {
    // Remove any existing GSAP transforms to avoid conflicts
    window.gsap.set(button, { clearProps: "all" })
    
    // Add smooth CSS transitions with proper duration
    button.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    button.style.transformStyle = 'preserve-3d'
    button.style.backfaceVisibility = 'hidden'
    
    // Add hover animations using CSS classes
    button.addEventListener('mouseenter', () => {
      button.style.transform = 'translateY(-5px) scale(1.05) rotateX(5deg)'
      button.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)'
    })

    button.addEventListener('mouseleave', () => {
      button.style.transform = 'translateY(0) scale(1) rotateX(0deg)'
      button.style.boxShadow = ''
    })

    // Add click animation
    button.addEventListener('mousedown', () => {
      button.style.transform = 'translateY(-2px) scale(0.98)'
    })

    button.addEventListener('mouseup', () => {
      button.style.transform = 'translateY(-5px) scale(1.05) rotateX(5deg)'
    })
  })
}

const addCardAnimations = () => {
  // Ensure we're on client side
  if (typeof window === 'undefined') return
  
  // Animate all cards with smooth CSS-based 3D effects
  const cards = document.querySelectorAll('.bg-white\\/10, .bg-gradient-to-br, [class*="bg-"], .group')
  
  cards.forEach((card) => {
    // Remove any existing GSAP transforms to avoid conflicts
    window.gsap.set(card, { clearProps: "all" })
    
    // Add smooth CSS transitions with proper duration
    card.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    card.style.transformStyle = 'preserve-3d'
    card.style.backfaceVisibility = 'hidden'
    card.style.perspective = '1000px'

    // Add 3D hover effects using CSS
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateZ(20px) scale(1.02)'
      card.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.2)'
    })

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateZ(0px) scale(1)'
      card.style.boxShadow = ''
    })

    // Add mouse move 3D tilt effect with CSS
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      
      const rotateX = (y - centerY) / 20
      const rotateY = (centerX - x) / 20
      
      card.style.transform = `translateZ(20px) scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    })
  })
}

const disableCustomAnimations = () => {
  // Override custom component animations to prevent conflicts
  const elementsWithCustomAnimations = document.querySelectorAll('[ref*="sectionTitle"], [ref*="storyCard"], [ref*="stat"], [ref*="service"], [ref*="value"]')
  
  elementsWithCustomAnimations.forEach((element) => {
    // Remove opacity: 0 and transform styles that were set by custom animations
    element.style.opacity = ''
    element.style.transform = ''
    element.style.transition = ''
    
    // Ensure they're visible
    element.style.opacity = '1'
    element.style.transform = 'translateY(0) scale(1)'
  })
}

const getAnimationConfig = (sectionId) => {
  const baseConfig = {
    opacity: 1,
    y: 0,
    duration: 1.2,
    ease: "power3.out"
  }

  switch (sectionId) {
    case 'hero':
      return {
        ...baseConfig,
        rotationY: 0,
        scale: 1,
        ease: "back.out(1.7)"
      }
    case 'about':
      return {
        ...baseConfig,
        rotationY: 0,
        scale: 1,
        ease: "power2.out"
      }
    case 'services':
      return {
        ...baseConfig,
        rotationX: 0,
        rotationY: 0,
        ease: "power2.out"
      }
    case 'portfolio':
      return {
        ...baseConfig,
        rotation: 0,
        scale: 1,
        ease: "elastic.out(1, 0.3)"
      }
    case 'contact':
      return {
        ...baseConfig,
        rotationX: 0,
        scale: 1,
        ease: "power2.out"
      }
    default:
      return baseConfig
  }
}

const addSectionSpecificEffects = (element, sectionId) => {
  // Add 3D effects based on section type
  switch (sectionId) {
    case 'hero':
      element.style.transform = 'translateY(0) scale(1) rotateY(0deg)'
      element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      break
    case 'about':
      // Card flip effect
      element.style.transform = 'translateY(0) rotateY(0deg)'
      element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      break
    case 'services':
      // 3D tilt effect for service cards
      element.style.transform = 'translateY(0) rotateX(0deg) rotateY(0deg)'
      element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      break
    case 'portfolio':
      // Roulette spin effect for portfolio items
      element.style.transform = 'translateY(0) rotate(0deg) scale(1)'
      element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      break
    case 'contact':
      // Slot reel effect for contact form
      element.style.transform = 'translateY(0) rotateX(0deg)'
      element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      break
  }
}

const addParallaxEffects = () => {
  const parallaxElements = document.querySelectorAll('[data-parallax]')
  
  const handleParallax = () => {
    const scrollTop = window.pageYOffset
    
    parallaxElements.forEach((element) => {
      const speed = element.dataset.parallax || 0.5
      const yPos = -(scrollTop * speed)
      element.style.transform = `translateY(${yPos}px)`
    })
  }
  
  window.addEventListener('scroll', handleParallax)
  
  // Return cleanup function
  return () => window.removeEventListener('scroll', handleParallax)
}

const addSmoothScrolling = () => {
  // Add smooth scrolling behavior to all internal links
  const links = document.querySelectorAll('a[href^="#"]')
  
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault()
      const targetId = link.getAttribute('href').substring(1)
      scrollToSection(targetId)
    })
  })
}

const addScrollEffects = () => {
  let ticking = false
  
  const updateScrollEffects = () => {
    const scrollY = window.scrollY
    
    // Parallax effect for background elements
    const parallaxElements = document.querySelectorAll('.parallax-bg')
    parallaxElements.forEach((element) => {
      const speed = 0.5
      const yPos = scrollY * speed
      element.style.transform = `translateY(${yPos}px)`
    })
    
    // Scale effect for hero elements
    const heroElements = document.querySelectorAll('.hero-scale')
    heroElements.forEach((element) => {
      const scale = Math.max(0.8, 1 - scrollY / 1000)
      element.style.transform = `scale(${scale})`
    })
    
    ticking = false
  }
  
  const requestTick = () => {
    if (!ticking) {
      requestAnimationFrame(updateScrollEffects)
      ticking = true
    }
  }
  
  window.addEventListener('scroll', requestTick)
  
  return () => window.removeEventListener('scroll', requestTick)
}

onMounted(async () => {
  // Set client flag to prevent hydration mismatches
  isClient.value = true
  
  // Wait for next tick to ensure DOM is ready
  await nextTick()
  
  // Initialize scroll animations
  updateScrollProgress()
  updateActiveSection()
  addScrollAnimations()
  
  // Add event listeners
  window.addEventListener('scroll', updateScrollProgress)
  window.addEventListener('scroll', updateActiveSection)
  window.addEventListener('mousemove', handleMouseMove)
  window.addEventListener('mouseleave', handleMouseLeave)
  
  // Start cursor animation
  animateCursor()
  
  // Add additional scroll effects with immediate button/card animations
  setTimeout(() => {
    // Add button and card animations first for immediate response
    addButtonAnimations()
    addCardAnimations()
    
    addParallaxEffects()
    addSmoothScrolling()
    addScrollEffects()
    
    // Disable custom component animations to prevent conflicts
    disableCustomAnimations()
    
    // Refresh ScrollTrigger after all animations are set up
    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh()
    }
  }, 100)
})

onUnmounted(() => {
  // Clean up event listeners
  window.removeEventListener('scroll', updateScrollProgress)
  window.removeEventListener('scroll', updateActiveSection)
  window.removeEventListener('mousemove', handleMouseMove)
  window.removeEventListener('mouseleave', handleMouseLeave)
  
  // Cancel animation frame
  if (animationFrame) {
    cancelAnimationFrame(animationFrame)
  }
  
  // Clean up ScrollTrigger
  if (window.ScrollTrigger) {
    window.ScrollTrigger.killAll()
  }
})
</script>

<style scoped>
.scroll-animations {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1000;
}

.scroll-animations button {
  pointer-events: all;
}

/* Enhanced Animation Classes */
.animate-on-scroll {
  opacity: 0;
  transform: translateY(50px) rotateY(15deg);
  transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.animate-on-scroll.animate-in {
  opacity: 1;
  transform: translateY(0) rotateY(0deg);
}

/* GSAP Animation Classes */
.gsap-animate {
  opacity: 0;
  transform: translateY(100px) rotateY(15deg) scale(0.9);
  will-change: transform, opacity;
  backface-visibility: hidden;
  transform-style: preserve-3d;
}

.gsap-animate.animate-in {
  opacity: 1;
  transform: translateY(0) rotateY(0deg) scale(1);
}

/* Shimmer animation for progress bar */
@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

.animate-shimmer {
  animation: shimmer 2s ease-in-out infinite;
}

/* Parallax background elements */
.parallax-bg {
  will-change: transform;
}

/* Hero scale elements */
.hero-scale {
  will-change: transform;
}

/* Enhanced scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1);
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #06b6d4, #8b5cf6, #ec4899);
  border-radius: 4px;
  box-shadow: 0 0 10px rgba(6, 182, 212, 0.5);
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #0891b2, #7c3aed, #db2777);
  box-shadow: 0 0 15px rgba(6, 182, 212, 0.8);
}

/* Enhanced button hover effects */
.group:hover .group-hover\:scale-150 {
  transform: scale(1.5);
}

.group:hover .group-hover\:-translate-y-1 {
  transform: translateY(-4px);
}

/* Neon glow effects */
.shadow-cyan-400\/50 {
  box-shadow: 0 0 20px rgba(34, 211, 238, 0.5);
}

/* Enhanced button animations - smooth and responsive */
button, .cta-button, .btn-primary, .btn-secondary {
  transform-style: preserve-3d;
  backface-visibility: hidden;
  will-change: transform;
  cursor: pointer;
  transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

/* Enhanced card animations - smooth 3D effects */
.bg-white\/10, .bg-gradient-to-br, [class*="bg-"], .group {
  transform-style: preserve-3d;
  backface-visibility: hidden;
  will-change: transform;
  perspective: 1000px;
  transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

/* Global styles optimized for performance */
* {
  box-sizing: border-box;
}

/* Enhanced focus states for accessibility */
.scroll-animations button:focus {
  outline: 2px solid rgba(34, 211, 238, 0.8);
  outline-offset: 2px;
}

/* Mobile responsiveness */
@media (max-width: 768px) {
  .scroll-animations {
    display: none; /* Hide on mobile for better performance */
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .animate-on-scroll {
    transition: opacity 0.3s ease;
    transform: none;
  }
  
  .animate-shimmer {
    animation: none;
  }
  
  .scroll-animations button {
    transition: opacity 0.3s ease;
  }
}
</style>
