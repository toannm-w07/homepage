<template>
  <div v-if="isClient" class="high-performance-scroll-animations">
    <!-- Scroll Progress Bar - CSS-driven -->
    <div class="fixed top-0 left-0 w-full h-1 z-50 bg-gray-900/10">
      <div
        ref="progressBar"
        class="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 transform origin-left will-change-transform"
        :style="{ transform: `scaleX(${scrollProgress})` }"
      >
        <div
          class="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 shimmer-effect"
        ></div>
      </div>
    </div>

    <!-- Simplified Navigation Dots -->
    <nav
      class="fixed right-6 top-1/2 -translate-y-1/2 z-40 space-y-3 bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl p-2.5 flex flex-col items-center"
      aria-label="Section navigation"
    >
      <button
        v-for="(section, index) in sections"
        :key="index"
        @click="scrollToSection(section.id)"
        :class="[
          'group relative w-3 h-3 rounded-full border-2 transition-transform duration-200 hover:scale-125 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-900',
          activeSection === section.id
            ? 'border-cyan-400 bg-cyan-400 shadow-lg shadow-cyan-400/50'
            : 'border-white/40 bg-white/5 hover:border-cyan-400',
        ]"
        :title="section.name"
        :aria-label="`Navigate to ${section.name} section`"
        :aria-current="activeSection === section.id ? 'true' : 'false'"
      >
        <!-- Tooltip -->
        <span class="nav-tooltip">
          {{ section.name }}
        </span>
      </button>
    </nav>

    <!-- Back to Top Button -->
    <button
      v-show="showBackToTop"
      @click="scrollToTop"
      class="fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform duration-200 z-40 group focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-gray-900"
      aria-label="Back to top"
    >
      <svg
        class="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M5 10l7-7m0 0l7 7m-7-7v18"
        ></path>
      </svg>
    </button>

    <!-- Optimized Cursor Follower - Only on desktop -->
    <div
      v-if="showCursorEffects"
      ref="cursorFollower"
      class="cursor-follower"
      :style="{
        left: cursorX + 'px',
        top: cursorY + 'px',
      }"
    ></div>

    <!-- Optimized Cursor Trail -->
    <div
      v-if="showCursorEffects"
      v-for="particle in visibleTrail"
      :key="particle.id"
      class="cursor-trail-particle"
      :style="{
        left: particle.x + 'px',
        top: particle.y + 'px',
        opacity: particle.opacity,
      }"
    ></div>

    <!-- Performance Monitor (Dev Only) -->
    <div
      v-if="showPerformanceMonitor && isDev"
      class="fixed bottom-6 left-6 bg-black/80 backdrop-blur-md border border-cyan-400/30 rounded-lg p-3 text-xs text-white z-50"
    >
      <div>
        FPS: <span class="text-cyan-400 font-bold">{{ fps }}</span>
      </div>
      <div>
        Scroll:
        <span class="text-purple-400"
          >{{ Math.round(scrollProgress * 100) }}%</span
        >
      </div>
      <div>
        Active: <span class="text-green-400">{{ activeSection }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, nextTick } from "vue";

// Reactive state
const scrollProgress = ref(0);
const activeSection = ref("hero");
const showBackToTop = ref(false);
const cursorFollower = ref(null);
const progressBar = ref(null);
const isClient = ref(false);
const showPerformanceMonitor = ref(false);
const fps = ref(60);
const isDev = ref(false);

// Sections configuration
const sections = [
  { id: "hero", name: "Hero" },
  { id: "about", name: "About" },
  { id: "services", name: "Services" },
  { id: "portfolio", name: "Portfolio" },
  { id: "contact", name: "Contact" },
];

// Performance optimizations
const showCursorEffects = computed(() => {
  // Only show cursor effects on desktop and when performance is good
  return (
    typeof window !== "undefined" && window.innerWidth > 768 && fps.value > 30
  );
});

// Cursor tracking with throttling
let mouseX = 0;
let mouseY = 0;
const cursorX = ref(0);
const cursorY = ref(0);
let cursorAnimationFrame = null;
let lastCursorUpdate = 0;
let isMouseMoving = false;
let mouseStopTimeout = null;

// Optimized cursor trail with object pool
const MAX_TRAIL_LENGTH = 6;
const trailPool = reactive([]);
let trailIndex = 0;
let lastTrailTime = 0;
const TRAIL_INTERVAL = 50; // ms between trail particles

const visibleTrail = computed(() => {
  return trailPool.filter((p) => p.opacity > 0);
});

// Performance monitoring
let frameCount = 0;
let lastFrameTime = performance.now();
let fpsInterval = null;

// Throttle configuration
const SCROLL_THROTTLE = 16; // ~60fps
const CURSOR_THROTTLE = 16; // ~60fps
let scrollTimeout = null;
let lastScrollTime = 0;

/**
 * Optimized scroll progress calculation
 */
const updateScrollProgress = () => {
  const now = performance.now();
  if (now - lastScrollTime < SCROLL_THROTTLE) return;
  lastScrollTime = now;

  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.value = Math.min(Math.max(scrollTop / docHeight, 0), 1);

  // Update back to top visibility
  showBackToTop.value = scrollTop > 400;
};

/**
 * Optimized active section detection using IntersectionObserver
 */
let sectionObserver = null;

const setupSectionObserver = () => {
  sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
          const sectionId = entry.target.id;
          if (sectionId && sections.some((s) => s.id === sectionId)) {
            activeSection.value = sectionId;
          }
        }
      });
    },
    {
      threshold: [0, 0.5, 1],
      rootMargin: "-10% 0px -10% 0px",
    }
  );

  // Observe all sections
  sections.forEach((section) => {
    const element = document.getElementById(section.id);
    if (element) {
      sectionObserver.observe(element);
    }
  });
};

/**
 * Smooth scroll to section
 */
const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

/**
 * Scroll to top
 */
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

/**
 * Throttled mouse move handler
 */
const handleMouseMove = (e) => {
  const now = performance.now();

  mouseX = e.clientX;
  mouseY = e.clientY;
  isMouseMoving = true;

  // Clear stop timeout
  clearTimeout(mouseStopTimeout);
  mouseStopTimeout = setTimeout(() => {
    isMouseMoving = false;
  }, 100);

  // Show cursor follower
  if (cursorFollower.value) {
    cursorFollower.value.style.opacity = "1";
  }

  // Add trail particle with throttling
  if (now - lastTrailTime > TRAIL_INTERVAL) {
    addTrailParticle(e.clientX, e.clientY);
    lastTrailTime = now;
  }
};

/**
 * Hide cursor on mouse leave
 */
const handleMouseLeave = () => {
  isMouseMoving = false;
  if (cursorFollower.value) {
    cursorFollower.value.style.opacity = "0";
  }
};

/**
 * Object pool pattern for trail particles
 */
const addTrailParticle = (x, y) => {
  if (trailPool.length < MAX_TRAIL_LENGTH) {
    // Create new particle
    trailPool.push({
      id: trailIndex++,
      x,
      y,
      opacity: 1,
    });
  } else {
    // Reuse existing particle
    const particle = trailPool[trailIndex % MAX_TRAIL_LENGTH];
    particle.x = x;
    particle.y = y;
    particle.opacity = 1;
    trailIndex++;
  }
};

/**
 * Single optimized animation loop
 */
const animate = () => {
  const now = performance.now();

  // Update FPS counter
  frameCount++;
  if (now - lastFrameTime > 1000) {
    fps.value = Math.round((frameCount * 1000) / (now - lastFrameTime));
    frameCount = 0;
    lastFrameTime = now;
  }

  // Only update cursor if mouse is moving
  if (isMouseMoving && now - lastCursorUpdate > CURSOR_THROTTLE) {
    // Smooth lerp for cursor position
    cursorX.value += (mouseX - cursorX.value) * 0.15;
    cursorY.value += (mouseY - cursorY.value) * 0.15;
    lastCursorUpdate = now;
  }

  // Fade trail particles
  trailPool.forEach((particle) => {
    if (particle.opacity > 0) {
      particle.opacity -= 0.08;
    }
  });

  cursorAnimationFrame = requestAnimationFrame(animate);
};

/**
 * Setup GSAP ScrollTrigger animations
 */
const setupGSAPAnimations = async () => {
  await nextTick();

  // Wait for GSAP to be available
  if (
    typeof window.gsap === "undefined" ||
    typeof window.ScrollTrigger === "undefined"
  ) {
    setTimeout(setupGSAPAnimations, 100);
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  // Register plugin
  gsap.registerPlugin(ScrollTrigger);

  // Set defaults
  ScrollTrigger.defaults({
    toggleActions: "play none none reverse",
    start: "top 80%",
    end: "bottom 20%",
  });

  // Animate sections
  const animatedElements = document.querySelectorAll(".gsap-animate");

  animatedElements.forEach((element) => {
    const sectionId = element.closest("section")?.id;

    // Add will-change for performance
    element.style.willChange = "transform, opacity";

    // Create optimized animations based on section
    const animConfig = getAnimationConfig(sectionId);

    gsap.fromTo(element, animConfig.from, {
      ...animConfig.to,
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
        onEnter: () => {
          // Remove will-change after animation
          setTimeout(() => {
            element.style.willChange = "auto";
          }, 1000);
        },
      },
    });
  });

  // Refresh ScrollTrigger
  ScrollTrigger.refresh();
};

/**
 * Get animation configuration for each section
 */
const getAnimationConfig = (sectionId) => {
  const configs = {
    hero: {
      from: { y: 80, opacity: 0, rotationY: 10 },
      to: { y: 0, opacity: 1, rotationY: 0, duration: 0.8, ease: "power2.out" },
    },
    about: {
      from: { x: 60, opacity: 0, rotationY: -10 },
      to: { x: 0, opacity: 1, rotationY: 0, duration: 0.8, ease: "power2.out" },
    },
    services: {
      from: { y: 60, opacity: 0, scale: 0.95 },
      to: { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" },
    },
    portfolio: {
      from: { scale: 0.9, opacity: 0, rotation: 5 },
      to: {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 0.8,
        ease: "back.out(1.2)",
      },
    },
    contact: {
      from: { y: 60, opacity: 0 },
      to: { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
    },
  };

  return configs[sectionId] || configs.contact;
};

/**
 * Setup FPS monitoring
 */
const setupFPSMonitor = () => {
  // Enable with keyboard shortcut: Ctrl+Shift+P
  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === "P") {
      showPerformanceMonitor.value = !showPerformanceMonitor.value;
    }
  });
};

/**
 * Lifecycle: Mount
 */
onMounted(async () => {
  isClient.value = true;
  isDev.value = process.env.NODE_ENV === "development";

  await nextTick();

  // Initial setup
  updateScrollProgress();
  setupSectionObserver();

  // Add passive event listeners for better performance
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("mousemove", handleMouseMove, { passive: true });
  window.addEventListener("mouseleave", handleMouseLeave, { passive: true });

  // Start animation loop
  animate();

  // Setup GSAP animations
  setupGSAPAnimations();

  // Setup performance monitor
  setupFPSMonitor();
});

/**
 * Lifecycle: Unmount
 */
onUnmounted(() => {
  // Clean up event listeners
  window.removeEventListener("scroll", updateScrollProgress);
  window.removeEventListener("mousemove", handleMouseMove);
  window.removeEventListener("mouseleave", handleMouseLeave);

  // Cancel animation frame
  if (cursorAnimationFrame) {
    cancelAnimationFrame(cursorAnimationFrame);
  }

  // Clear timeouts
  if (scrollTimeout) {
    clearTimeout(scrollTimeout);
  }
  if (mouseStopTimeout) {
    clearTimeout(mouseStopTimeout);
  }
  if (fpsInterval) {
    clearInterval(fpsInterval);
  }

  // Disconnect observer
  if (sectionObserver) {
    sectionObserver.disconnect();
  }

  // Kill all ScrollTrigger instances
  if (typeof window.ScrollTrigger !== "undefined") {
    window.ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }
});
</script>

<style scoped>
.high-performance-scroll-animations {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1000;
}

.high-performance-scroll-animations button,
.high-performance-scroll-animations nav {
  pointer-events: all;
}

/* Optimized shimmer effect using CSS animation */
.shimmer-effect {
  animation: shimmer 2s ease-in-out infinite;
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

/* Optimized navigation tooltip */
.nav-tooltip {
  position: absolute;
  right: 100%;
  top: 50%;
  transform: translateY(-50%);
  margin-right: 8px;
  padding: 4px 8px;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(4px);
  color: white;
  font-size: 10px;
  border-radius: 4px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;
}

button:hover .nav-tooltip {
  opacity: 1;
}

/* Optimized cursor follower */
.cursor-follower {
  position: fixed;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  z-index: 50;
  will-change: transform, opacity;
  transform: translate(-50%, -50%);
  background: radial-gradient(
    circle,
    rgba(34, 211, 238, 0.8) 0%,
    rgba(147, 51, 234, 0.6) 50%,
    transparent 100%
  );
  box-shadow: 0 0 20px rgba(34, 211, 238, 0.6);
  transition: opacity 0.3s ease;
}

/* Optimized cursor trail particles */
.cursor-trail-particle {
  position: fixed;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 40;
  will-change: transform, opacity;
  transform: translate(-50%, -50%);
  background: rgba(34, 211, 238, 0.7);
  box-shadow: 0 0 8px rgba(34, 211, 238, 0.8);
}

/* Performance optimizations */
.will-change-transform {
  will-change: transform;
}

/* Mobile: Hide cursor effects and reduce animations */
@media (max-width: 768px) {
  .cursor-follower,
  .cursor-trail-particle {
    display: none;
  }

  .nav-tooltip {
    display: none;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .shimmer-effect {
    animation: none;
  }

  .cursor-follower,
  .cursor-trail-particle {
    display: none;
  }

  * {
    transition: none !important;
    animation: none !important;
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .bg-gradient-to-r {
    background: #ffffff;
  }

  .border-cyan-400 {
    border-color: #00ffff;
  }
}

/* Print styles */
@media print {
  .high-performance-scroll-animations {
    display: none;
  }
}
</style>
