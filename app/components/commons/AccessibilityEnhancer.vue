<template>
  <div class="accessibility-enhancer">
    <!-- Skip to main content link -->
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-cyan-500 focus:text-white focus:rounded focus:shadow-lg"
      @click="skipToMain"
    >
      Skip to main content
    </a>

    <!-- High contrast toggle button -->
    <button
      v-if="showAccessibilityControls"
      @click="toggleHighContrast"
      class="fixed top-4 right-4 z-50 px-3 py-2 bg-gray-800 text-white rounded shadow-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors"
      :class="{ 'bg-cyan-600': isHighContrast }"
      :aria-pressed="isHighContrast"
      aria-label="Toggle high contrast mode"
    >
      <svg
        class="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        ></path>
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        ></path>
      </svg>
    </button>

    <!-- Reduced motion toggle -->
    <button
      v-if="showAccessibilityControls"
      @click="toggleReducedMotion"
      class="fixed top-16 right-4 z-50 px-3 py-2 bg-gray-800 text-white rounded shadow-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors"
      :class="{ 'bg-cyan-600': isReducedMotion }"
      :aria-pressed="isReducedMotion"
      aria-label="Toggle reduced motion mode"
    >
      <svg
        class="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
        ></path>
      </svg>
    </button>

    <!-- Font size controls -->
    <div
      v-if="showAccessibilityControls"
      class="fixed bottom-4 left-4 z-50 flex flex-col space-y-2"
    >
      <button
        @click="increaseFontSize"
        class="px-3 py-2 bg-gray-800 text-white rounded shadow-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors"
        aria-label="Increase font size"
      >
        <svg
          class="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
          ></path>
        </svg>
      </button>
      <button
        @click="decreaseFontSize"
        class="px-3 py-2 bg-gray-800 text-white rounded shadow-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors"
        aria-label="Decrease font size"
      >
        <svg
          class="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M18 12H6"
          ></path>
        </svg>
      </button>
      <button
        @click="resetFontSize"
        class="px-3 py-2 bg-gray-800 text-white rounded shadow-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors"
        aria-label="Reset font size"
      >
        <svg
          class="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          ></path>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const showAccessibilityControls = ref(true);
const isHighContrast = ref(false);
const isReducedMotion = ref(false);
const currentFontSize = ref(16);

const skipToMain = (e) => {
  e.preventDefault();
  const mainContent =
    document.getElementById("main-content") || document.querySelector("main");
  if (mainContent) {
    mainContent.focus();
    mainContent.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

const toggleHighContrast = () => {
  isHighContrast.value = !isHighContrast.value;
  document.documentElement.classList.toggle(
    "high-contrast",
    isHighContrast.value
  );
  localStorage.setItem("highContrast", isHighContrast.value.toString());
};

const toggleReducedMotion = () => {
  isReducedMotion.value = !isReducedMotion.value;
  document.documentElement.classList.toggle(
    "reduced-motion",
    isReducedMotion.value
  );
  localStorage.setItem("reducedMotion", isReducedMotion.value.toString());
};

const increaseFontSize = () => {
  currentFontSize.value = Math.min(currentFontSize.value + 2, 24);
  document.documentElement.style.fontSize = `${currentFontSize.value}px`;
  localStorage.setItem("fontSize", currentFontSize.value.toString());
};

const decreaseFontSize = () => {
  currentFontSize.value = Math.max(currentFontSize.value - 2, 12);
  document.documentElement.style.fontSize = `${currentFontSize.value}px`;
  localStorage.setItem("fontSize", currentFontSize.value.toString());
};

const resetFontSize = () => {
  currentFontSize.value = 16;
  document.documentElement.style.fontSize = "16px";
  localStorage.setItem("fontSize", "16");
};

const setupKeyboardNavigation = () => {
  const handleKeydown = (e) => {
    // Alt + 1: Skip to main content
    if (e.altKey && e.key === "1") {
      e.preventDefault();
      skipToMain(e);
    }

    // Alt + 2: Toggle high contrast
    if (e.altKey && e.key === "2") {
      e.preventDefault();
      toggleHighContrast();
    }

    // Alt + 3: Toggle reduced motion
    if (e.altKey && e.key === "3") {
      e.preventDefault();
      toggleReducedMotion();
    }

    // Alt + +: Increase font size
    if (e.altKey && e.key === "+") {
      e.preventDefault();
      increaseFontSize();
    }

    // Alt + -: Decrease font size
    if (e.altKey && e.key === "-") {
      e.preventDefault();
      decreaseFontSize();
    }

    // Alt + 0: Reset font size
    if (e.altKey && e.key === "0") {
      e.preventDefault();
      resetFontSize();
    }
  };

  window.addEventListener("keydown", handleKeydown);

  return () => {
    window.removeEventListener("keydown", handleKeydown);
  };
};

const setupFocusManagement = () => {
  // Add focus indicators for keyboard navigation
  const style = document.createElement("style");
  style.textContent = `
    *:focus-visible {
      outline: 2px solid #06b6d4 !important;
      outline-offset: 2px !important;
    }
    
    .high-contrast {
      --primary-text: #ffffff;
      --secondary-text: #ffffff;
      --accent-cyan: #00ffff;
      --background-dark: #000000;
      --background-darker: #000000;
    }
    
    .high-contrast * {
      color: #ffffff !important;
      background-color: #000000 !important;
      border-color: #ffffff !important;
    }
    
    .high-contrast button {
      background-color: #000000 !important;
      border: 2px solid #ffffff !important;
      color: #ffffff !important;
    }
    
    .high-contrast button:hover {
      background-color: #ffffff !important;
      color: #000000 !important;
    }
    
    .reduced-motion .gsap-animate {
      transform: none;
    }
  `;
  document.head.appendChild(style);

  return () => {
    document.head.removeChild(style);
  };
};

const loadAccessibilitySettings = () => {
  // Load saved settings
  const savedHighContrast = localStorage.getItem("highContrast");
  const savedReducedMotion = localStorage.getItem("reducedMotion");
  const savedFontSize = localStorage.getItem("fontSize");

  if (savedHighContrast === "true") {
    isHighContrast.value = true;
    document.documentElement.classList.add("high-contrast");
  }

  if (savedReducedMotion === "true") {
    isReducedMotion.value = true;
    document.documentElement.classList.add("reduced-motion");
  }

  if (savedFontSize) {
    currentFontSize.value = parseInt(savedFontSize);
    document.documentElement.style.fontSize = `${currentFontSize.value}px`;
  }
};

const setupARIA = () => {
  // Add ARIA landmarks
  const sections = document.querySelectorAll("section");
  sections.forEach((section, index) => {
    if (!section.getAttribute("role")) {
      section.setAttribute("role", "region");
      section.setAttribute("aria-labelledby", `section-${index}-title`);
    }
  });

  // Add skip links
  const mainContent =
    document.querySelector("main") || document.querySelector("#main-content");
  if (mainContent) {
    mainContent.setAttribute("id", "main-content");
    mainContent.setAttribute("role", "main");
    mainContent.setAttribute("tabindex", "-1");
  }
};

onMounted(() => {
  loadAccessibilitySettings();
  setupFocusManagement();
  setupKeyboardNavigation();
  setupARIA();

  // Hide controls on mobile to save space
  const isMobile = window.innerWidth < 768;
  if (isMobile) {
    showAccessibilityControls.value = false;
  }
});

onUnmounted(() => {
  // Cleanup handled by individual functions
});
</script>

<style scoped>
.accessibility-enhancer {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9999;
}

.accessibility-enhancer button,
.accessibility-enhancer a {
  pointer-events: all;
}

/* Screen reader only content */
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

.sr-only:focus {
  position: static;
  width: auto;
  height: auto;
  padding: inherit;
  margin: inherit;
  overflow: visible;
  clip: auto;
  white-space: normal;
}

/* High contrast mode styles */
:global(.high-contrast) {
  filter: contrast(150%) brightness(120%);
}

:global(.high-contrast) * {
  color: #ffffff !important;
  background-color: #000000 !important;
  border-color: #ffffff !important;
  box-shadow: none !important;
}

/* Reduced motion styles */
:global(.reduced-motion) * {
  animation-duration: 0.01ms;
  animation-iteration-count: 1;
  transition-duration: 0.01ms;
  scroll-behavior: auto;
}

/* Focus management */
:global(.focus-trap) {
  position: relative;
}

:global(.focus-trap::before),
:global(.focus-trap::after) {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 1;
}

/* Mobile responsiveness */
@media (max-width: 768px) {
  .accessibility-enhancer {
    display: none;
  }
}
</style>
