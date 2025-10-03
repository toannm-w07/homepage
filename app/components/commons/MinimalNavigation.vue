<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
    <div class="max-w-7xl mx-auto px-6 py-4">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center">
          <a href="#hero" class="text-xl font-light text-black hover:text-gray-600 transition-colors duration-300">
            WTech
          </a>
        </div>
        
        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <a 
            v-for="item in navigationItems" 
            :key="item.id"
            :href="`#${item.id}`"
            class="nav-link text-sm font-medium text-gray-700 hover:text-black transition-colors duration-300"
            :class="{ 'text-black': activeSection === item.id }"
            @click="scrollToSection(item.id)"
          >
            {{ item.label }}
          </a>
        </div>
        
        <!-- Mobile Menu Button -->
        <button 
          @click="toggleMobileMenu"
          class="md:hidden p-2 text-gray-700 hover:text-black transition-colors duration-300"
          :aria-expanded="mobileMenuOpen"
          aria-label="Toggle navigation menu"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              :d="mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'"
            />
          </svg>
        </button>
      </div>
      
      <!-- Mobile Navigation -->
      <div 
        v-if="mobileMenuOpen" 
        class="md:hidden mt-4 pt-4 border-t border-gray-100"
      >
        <div class="flex flex-col space-y-3">
          <a 
            v-for="item in navigationItems" 
            :key="item.id"
            :href="`#${item.id}`"
            class="nav-link text-sm font-medium text-gray-700 hover:text-black transition-colors duration-300 py-2"
            :class="{ 'text-black': activeSection === item.id }"
            @click="scrollToSection(item.id); mobileMenuOpen = false"
          >
            {{ item.label }}
          </a>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const mobileMenuOpen = ref(false)
const activeSection = ref('hero')

const navigationItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Work' },
  { id: 'contact', label: 'Contact' }
]

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId)
  if (element) {
    const offsetTop = element.offsetTop - 80 // Account for fixed header
    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth'
    })
  }
}

const updateActiveSection = () => {
  const sections = navigationItems.map(item => item.id)
  const scrollPosition = window.scrollY + 100
  
  for (const sectionId of sections) {
    const element = document.getElementById(sectionId)
    if (element) {
      const rect = element.getBoundingClientRect()
      const elementTop = rect.top + window.scrollY
      const elementBottom = elementTop + rect.height
      
      if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
        activeSection.value = sectionId
        break
      }
    }
  }
}

const handleResize = () => {
  if (window.innerWidth >= 768) {
    mobileMenuOpen.value = false
  }
}

const handleClickOutside = (event) => {
  if (!event.target.closest('nav') && mobileMenuOpen.value) {
    mobileMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('scroll', updateActiveSection)
  window.addEventListener('resize', handleResize)
  document.addEventListener('click', handleClickOutside)
  
  // Initial check
  updateActiveSection()
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateActiveSection)
  window.removeEventListener('resize', handleResize)
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.nav-link {
  position: relative;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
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

.nav-link:hover::after,
.nav-link.text-black::after {
  width: 100%;
}

/* Focus states for accessibility */
.nav-link:focus {
  outline: 2px solid #000;
  outline-offset: 2px;
}

button:focus {
  outline: 2px solid #000;
  outline-offset: 2px;
}

/* Smooth backdrop blur */
nav {
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

/* Mobile menu animation */
.md\:hidden > div {
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .nav-link::after {
    transition: none;
  }
  
  .md\:hidden > div {
    animation: none;
  }
}
</style>
