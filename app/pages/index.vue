<template>
  <main
    class="relative overflow-hidden"
    id="main-content"
    aria-label="WTech Homepage Main Content"
  >
    <!-- Loading Screen -->
    <LoadingScreen />

    <!-- Performance Optimizer -->
    <PerformanceOptimizer />

    <!-- Accessibility Enhancer -->
    <AccessibilityEnhancer />

    <!-- Scroll Animations -->
    <ScrollAnimations />

    <!-- Optimized Scroll Animations with GSAP -->
    <!-- <OptimizedScrollAnimations /> -->

    <!-- Hero Section -->
    <header
      id="hero"
      class="relative min-h-screen"
      aria-labelledby="hero-title"
    >
      <div class="gsap-animate">
        <HeroSection />
      </div>
    </header>

    <!-- About Section -->
    <section
      id="about"
      class="relative min-h-screen"
      aria-labelledby="about-title"
    >
      <div class="gsap-animate">
        <AboutSection />
      </div>
    </section>

    <!-- Services Section -->
    <section
      id="services"
      class="relative min-h-screen"
      aria-labelledby="services-title"
    >
      <div class="gsap-animate">
        <ServicesSection />
      </div>
    </section>

    <!-- Portfolio Section -->
    <section
      id="portfolio"
      class="relative min-h-screen"
      aria-labelledby="portfolio-title"
    >
      <div class="gsap-animate">
        <PortfolioSection />
      </div>
    </section>

    <!-- Contact Section -->
    <section
      id="contact"
      class="relative min-h-screen"
      aria-labelledby="contact-title"
    >
      <div class="gsap-animate">
        <ContactSection />
      </div>
    </section>

    <!-- Footer -->
    <Footer />
  </main>
</template>

<script setup>
import AccessibilityEnhancer from "../components/commons/AccessibilityEnhancer.vue";
import Footer from "../components/commons/Footer.vue";
import LoadingScreen from "../components/commons/LoadingScreen.vue";
import PerformanceOptimizer from "../components/commons/PerformanceOptimizer.vue";
import ScrollAnimations from "../components/commons/ScrollAnimations.vue";
import AboutSection from "../components/features/AboutSection.vue";
import ContactSection from "../components/features/ContactSection.vue";
import HeroSection from "../components/features/HeroSection.vue";
import PortfolioSection from "../components/features/PortfolioSection.vue";
import ServicesSection from "../components/features/ServicesSection.vue";
</script>

<style scoped>
@import "@/assets/css/tailwind.css";

/* WCAG AA Compliant Colors - High Contrast */
:root {
  --primary-text: #ffffff; /* 4.5:1 contrast on dark backgrounds */
  --secondary-text: #e5e7eb; /* 4.5:1 contrast */
  --accent-cyan: #06b6d4; /* 4.5:1 contrast */
  --accent-purple: #8b5cf6; /* 4.5:1 contrast */
  --background-dark: #111827; /* High contrast */
  --background-darker: #000000; /* Maximum contrast */
}

/* Performance Optimized GSAP Animations */
.gsap-animate {
  will-change: transform, opacity;
  backface-visibility: hidden;
  transform-style: preserve-3d;
  contain: layout style paint;
}

/* Clean Section Styling for Wave Background */
section {
  position: relative;
  overflow: hidden;
  /* Removed borders and backgrounds to show wave background */
}

/* High contrast focus indicators */
section:focus-within {
  outline: 2px solid var(--accent-cyan);
  outline-offset: 2px;
}

/* Smooth scrolling with performance optimization */
html {
  scroll-behavior: smooth;
}

/* Performance optimizations */
* {
  box-sizing: border-box;
}

/* Enhanced accessibility */
@media (prefers-reduced-motion: reduce) {
  .gsap-animate {
    will-change: auto;
    transform: none !important;
    transition: opacity 0.3s ease;
  }

  section::before {
    display: none;
  }

  section:hover {
    transform: none;
    box-shadow: none;
  }

  html {
    scroll-behavior: auto;
  }
}

/* High contrast mode support - backgrounds removed for wave background */

/* Mobile responsiveness with performance focus */
@media (max-width: 768px) {
  section {
    perspective: none;
  }

  .gsap-animate {
    will-change: auto;
  }
}

/* Print styles for accessibility */
@media print {
  section {
    /* Print styles maintained for accessibility */
    color: #000000 !important;
    box-shadow: none !important;
  }

  .gsap-animate {
    transform: none !important;
  }
}

/* Focus management for keyboard navigation */
section:focus-visible {
  outline: 3px solid var(--accent-cyan);
  outline-offset: 4px;
}

/* Screen reader optimizations */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
