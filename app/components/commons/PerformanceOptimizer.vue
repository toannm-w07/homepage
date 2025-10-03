<template>
  <div class="performance-optimizer">
    <!-- Performance monitoring overlay (development only) -->
    <div 
      v-if="showPerformanceStats && isDevelopment"
      class="fixed top-4 left-4 bg-black/80 text-white p-2 rounded text-xs font-mono z-50"
    >
      <div>FPS: {{ fps }}</div>
      <div>Memory: {{ memoryUsage }}MB</div>
      <div>Animations: {{ activeAnimations }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'

// Performance monitoring
const fps = ref(60)
const memoryUsage = ref(0)
const activeAnimations = ref(0)
const showPerformanceStats = ref(false)
const isDevelopment = computed(() => process.env.NODE_ENV === 'development')

let frameCount = 0
let lastTime = performance.now()
let fpsInterval = null
let memoryInterval = null

// FPS monitoring
const measureFPS = () => {
  frameCount++
  const currentTime = performance.now()
  
  if (currentTime >= lastTime + 1000) {
    fps.value = Math.round((frameCount * 1000) / (currentTime - lastTime))
    frameCount = 0
    lastTime = currentTime
  }
  
  requestAnimationFrame(measureFPS)
}

// Memory monitoring
const measureMemory = () => {
  if (performance.memory) {
    memoryUsage.value = Math.round(performance.memory.usedJSHeapSize / 1048576)
  }
}

// Animation throttling
const throttledAnimations = new Map()
const throttleAnimation = (key, callback, delay = 16) => {
  if (!throttledAnimations.has(key)) {
    throttledAnimations.set(key, {
      lastCall: 0,
      timeout: null
    })
  }
  
  const throttle = throttledAnimations.get(key)
  const now = Date.now()
  
  if (now - throttle.lastCall >= delay) {
    throttle.lastCall = now
    callback()
  } else {
    clearTimeout(throttle.timeout)
    throttle.timeout = setTimeout(() => {
      throttle.lastCall = Date.now()
      callback()
    }, delay - (now - throttle.lastCall))
  }
}

// Debounced scroll handler
const debouncedScroll = (callback, delay = 16) => {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => callback.apply(this, args), delay)
  }
}

// Optimized resize handler
const optimizedResize = (callback) => {
  let timeoutId
  return () => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(callback, 100)
  }
}

// Intersection Observer for performance
const createOptimizedObserver = (callback, options = {}) => {
  const defaultOptions = {
    threshold: 0.1,
    rootMargin: '50px',
    ...options
  }
  
  return new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activeAnimations.value++
        callback(entry)
      } else {
        activeAnimations.value = Math.max(0, activeAnimations.value - 1)
      }
    })
  }, defaultOptions)
}

// Request animation frame with fallback
const optimizedRAF = (callback) => {
  if (typeof requestAnimationFrame !== 'undefined') {
    return requestAnimationFrame(callback)
  } else {
    return setTimeout(callback, 16) // ~60fps fallback
  }
}

// CSS optimizations
const optimizeCSS = () => {
  // Add will-change properties to animated elements
  const animatedElements = document.querySelectorAll('.animate-on-scroll, .floating-particle, .title-word')
  animatedElements.forEach(el => {
    el.style.willChange = 'transform, opacity'
  })
  
  // Add transform3d for hardware acceleration
  const transformElements = document.querySelectorAll('[style*="transform"]')
  transformElements.forEach(el => {
    const currentTransform = el.style.transform
    if (!currentTransform.includes('translate3d') && !currentTransform.includes('translateZ')) {
      el.style.transform = currentTransform.replace(/translate\(/g, 'translate3d(')
        .replace(/translate\(([^,]+),\s*([^)]+)\)/g, 'translate3d($1, $2, 0)')
    }
  })
}

// Performance optimization for scroll events
const optimizeScrollPerformance = () => {
  let ticking = false
  
  const updateScrollElements = () => {
    // Batch DOM updates
    requestAnimationFrame(() => {
      const scrollElements = document.querySelectorAll('[data-scroll-animate]')
      scrollElements.forEach(el => {
        const rect = el.getBoundingClientRect()
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0
        
        if (isVisible) {
          el.classList.add('visible')
        } else {
          el.classList.remove('visible')
        }
      })
      ticking = false
    })
  }
  
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(updateScrollElements)
      ticking = true
    }
  }
  
  window.addEventListener('scroll', onScroll, { passive: true })
  
  return () => {
    window.removeEventListener('scroll', onScroll)
  }
}

// Preload critical resources
const preloadResources = () => {
  // Preload fonts
  const fontLinks = [
    'https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@100;200;300;400;500;600;700&display=swap'
  ]
  
  fontLinks.forEach(href => {
    const link = document.createElement('link')
    link.rel = 'preload'
    link.as = 'style'
    link.href = href
    document.head.appendChild(link)
  })
  
  // Preload critical images
  const criticalImages = [
    '/logo.png'
  ]
  
  criticalImages.forEach(src => {
    const img = new Image()
    img.src = src
  })
}

// Memory cleanup
const cleanup = () => {
  if (fpsInterval) clearInterval(fpsInterval)
  if (memoryInterval) clearInterval(memoryInterval)
  
  // Clear animation throttles
  throttledAnimations.forEach(throttle => {
    if (throttle.timeout) clearTimeout(throttle.timeout)
  })
  throttledAnimations.clear()
}

// Keyboard shortcuts for development
const handleKeydown = (e) => {
  if (e.ctrlKey && e.shiftKey && e.key === 'P') {
    showPerformanceStats.value = !showPerformanceStats.value
  }
}

onMounted(() => {
  // Start performance monitoring
  measureFPS()
  
  fpsInterval = setInterval(() => {
    // FPS monitoring interval
  }, 1000)
  
  memoryInterval = setInterval(measureMemory, 5000)
  
  // Apply optimizations
  optimizeCSS()
  
  // Preload resources
  preloadResources()
  
  // Add keyboard listener for dev tools
  if (isDevelopment.value) {
    window.addEventListener('keydown', handleKeydown)
  }
})

onUnmounted(() => {
  cleanup()
  if (isDevelopment.value) {
    window.removeEventListener('keydown', handleKeydown)
  }
})

// Export utilities for use in other components
defineExpose({
  throttleAnimation,
  debouncedScroll,
  optimizedResize,
  createOptimizedObserver,
  optimizedRAF,
  optimizeCSS
})
</script>

<style scoped>
.performance-optimizer {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9999;
}

/* Performance monitoring styles */
.performance-optimizer > div {
  pointer-events: auto;
}

/* Optimize animations for better performance */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Hardware acceleration hints */
.animate-on-scroll,
.floating-particle,
.title-word,
.cta-button {
  transform: translateZ(0);
  backface-visibility: hidden;
  perspective: 1000px;
}

/* Optimize for mobile */
@media (max-width: 768px) {
  .animate-on-scroll {
    will-change: auto;
  }
}
</style>
