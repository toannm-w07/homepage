<template>
  <section class="relative h-screen overflow-hidden bg-white" aria-label="Minimal banner section">
    <!-- Navigation Header -->
    <nav class="absolute top-0 left-0 right-0 z-50 px-8 py-6">
      <div class="flex items-center justify-between max-w-7xl mx-auto">
        <!-- Logo/Brand -->
        <div class="flex items-center space-x-2">
          <span class="text-2xl font-light text-black">WTech</span>
        </div>
        
        <!-- Navigation Links -->
        <div class="hidden md:flex items-center space-x-8">
          <a href="#work" class="nav-link text-black hover:text-gray-600 transition-colors duration-300">Work</a>
          <a href="#about" class="nav-link text-black hover:text-gray-600 transition-colors duration-300">About</a>
          <a href="#contact" class="nav-link text-black hover:text-gray-600 transition-colors duration-300">Contact</a>
        </div>
        
        <!-- Mobile Menu Button -->
        <button 
          @click="toggleMobileMenu"
          class="md:hidden p-2 text-black hover:text-gray-600 transition-colors duration-300"
          aria-label="Toggle mobile menu"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                  :d="mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'">
            </path>
          </svg>
        </button>
      </div>
      
      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" class="md:hidden mt-4 py-4 border-t border-gray-200">
        <div class="flex flex-col space-y-4">
          <a href="#work" class="nav-link text-black hover:text-gray-600 transition-colors duration-300">Work</a>
          <a href="#about" class="nav-link text-black hover:text-gray-600 transition-colors duration-300">About</a>
          <a href="#contact" class="nav-link text-black hover:text-gray-600 transition-colors duration-300">Contact</a>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <div class="relative z-10 flex items-center justify-center h-full px-8">
      <div class="text-center max-w-4xl mx-auto">
        <!-- Main Heading -->
        <h1 
          ref="mainHeading"
          class="text-5xl md:text-7xl lg:text-8xl font-light text-black mb-8 opacity-0 transform translate-y-10"
          style="font-family: 'Inter', sans-serif; line-height: 1.1;"
        >
          <span class="block">Innovative</span>
          <span class="block font-normal">Technology</span>
          <span class="block font-light">Solutions</span>
        </h1>
        
        <!-- Subtitle -->
        <p 
          ref="subtitle"
          class="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto opacity-0 transform translate-y-10"
          style="line-height: 1.6;"
        >
          We create cutting-edge digital experiences that transform businesses and delight users.
        </p>
        
        <!-- CTA Buttons -->
        <div 
          ref="ctaButtons"
          class="flex flex-col sm:flex-row gap-4 justify-center opacity-0 transform translate-y-10"
        >
          <a 
            href="#work"
            class="inline-flex items-center px-8 py-4 bg-black text-white font-medium hover:bg-gray-800 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            View Our Work
            <svg class="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
          </a>
          
          <a 
            href="#contact"
            class="inline-flex items-center px-8 py-4 border border-gray-300 text-black font-medium hover:bg-gray-50 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
      <div class="flex flex-col items-center space-y-2 text-gray-400">
        <span class="text-xs uppercase tracking-wider">Scroll</span>
        <div class="w-px h-8 bg-gray-300"></div>
        <svg class="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </div>

    <!-- Navigation Arrows (inspired by richardmattka.com) -->
    <div class="absolute left-8 top-1/2 transform -translate-y-1/2 z-10">
      <button 
        class="nav-arrow group"
        aria-label="Previous section"
        @click="navigateSection('prev')"
      >
        <svg class="w-8 h-8 text-gray-400 group-hover:text-black transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 19l-7-7 7-7"></path>
        </svg>
      </button>
    </div>
    
    <div class="absolute right-8 top-1/2 transform -translate-y-1/2 z-10">
      <button 
        class="nav-arrow group"
        aria-label="Next section"
        @click="navigateSection('next')"
      >
        <svg class="w-8 h-8 text-gray-400 group-hover:text-black transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5l7 7-7 7"></path>
        </svg>
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const mobileMenuOpen = ref(false)
const mainHeading = ref(null)
const subtitle = ref(null)
const ctaButtons = ref(null)

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const navigateSection = (direction) => {
  const sections = ['hero', 'about', 'services', 'portfolio', 'contact']
  const currentSection = getCurrentSection()
  const currentIndex = sections.indexOf(currentSection)
  
  let nextIndex
  if (direction === 'next') {
    nextIndex = currentIndex < sections.length - 1 ? currentIndex + 1 : 0
  } else {
    nextIndex = currentIndex > 0 ? currentIndex - 1 : sections.length - 1
  }
  
  const targetSection = document.getElementById(sections[nextIndex])
  if (targetSection) {
    targetSection.scrollIntoView({ behavior: 'smooth' })
  }
}

const getCurrentSection = () => {
  const sections = ['hero', 'about', 'services', 'portfolio', 'contact']
  const scrollPosition = window.scrollY + window.innerHeight / 2
  
  for (const sectionId of sections) {
    const section = document.getElementById(sectionId)
    if (section) {
      const rect = section.getBoundingClientRect()
      const sectionTop = rect.top + window.scrollY
      const sectionBottom = sectionTop + rect.height
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        return sectionId
      }
    }
  }
  
  return 'hero'
}

const animateElements = () => {
  const elements = [mainHeading.value, subtitle.value, ctaButtons.value]
  
  elements.forEach((element, index) => {
    if (element) {
      setTimeout(() => {
        element.style.opacity = '1'
        element.style.transform = 'translateY(0)'
      }, index * 200)
    }
  })
}

const handleResize = () => {
  // Close mobile menu on resize
  if (window.innerWidth >= 768) {
    mobileMenuOpen.value = false
  }
}

const handleScroll = () => {
  // Add scroll-based effects if needed
  const scrolled = window.scrollY
  const parallax = scrolled * 0.5
  
  if (mainHeading.value) {
    mainHeading.value.style.transform = `translateY(${parallax * 0.1}px)`
  }
}

onMounted(() => {
  // Animate elements on mount
  setTimeout(animateElements, 300)
  
  // Add event listeners
  window.addEventListener('resize', handleResize)
  window.addEventListener('scroll', handleScroll)
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('nav') && mobileMenuOpen.value) {
      mobileMenuOpen.value = false
    }
  })
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
/* Minimal Banner Styles */
.nav-link {
  position: relative;
  text-decoration: none;
  font-weight: 400;
  letter-spacing: 0.025em;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 1px;
  background-color: currentColor;
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}

.nav-arrow {
  padding: 8px;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.nav-arrow:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

/* Typography */
h1 {
  font-feature-settings: 'kern' 1, 'liga' 1;
  text-rendering: optimizeLegibility;
}

/* Smooth animations */
* {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Focus states for accessibility */
button:focus,
a:focus {
  outline: 2px solid #000;
  outline-offset: 2px;
}

/* Mobile optimizations */
@media (max-width: 768px) {
  h1 {
    font-size: 3rem;
    line-height: 1.2;
  }
  
  .nav-arrow {
    display: none;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  
  .animate-bounce {
    animation: none;
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .nav-link::after {
    background-color: #000;
  }
  
  .nav-arrow:hover {
    background-color: rgba(0, 0, 0, 0.1);
  }
}
</style>
