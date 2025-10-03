<template>
  <div
    ref="bannerContainer"
    class="banner-component fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-[9999]"
    aria-label="3D Wave Banner Background"
  >
    <!-- Loading indicator -->
    <div
      v-if="isLoading"
      class="absolute inset-0 flex items-center justify-center z-10"
    >
      <div class="text-white text-lg animate-pulse">Loading 3D Wave...</div>
    </div>

    <!-- Performance stats (development only) -->
    <div
      v-if="showStats && !isLoading"
      class="absolute top-4 left-4 z-20 bg-black/50 text-white text-xs p-2 rounded backdrop-blur-sm"
    >
      <div>FPS: {{ fps }}</div>
      <div>Points: {{ pointCount.toLocaleString() }}</div>
      <div>Time: {{ time.toFixed(2) }}s</div>
    </div>

    <!-- Content slot for overlay content -->
    <div class="absolute inset-0 z-[10000]">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from "vue";

// Component props
const props = defineProps({
  // Wave configuration
  gridWidth: { type: Number, default: 120 },
  gridHeight: { type: Number, default: 80 },
  waveSpeed: { type: Number, default: 0.015 },
  waveAmplitude: { type: Number, default: 6 },
  waveFrequency: { type: Number, default: 0.08 },
  particleSize: { type: Number, default: 0.015 }, // Small glowing particles
  particleSpacing: { type: Number, default: 1.2 },

  // Mouse interaction settings
  enableMouseInteraction: { type: Boolean, default: true },
  mouseSensitivity: { type: Number, default: 0.002 },

  // Scroll interaction settings
  enableScrollInteraction: { type: Boolean, default: true },
  scrollSensitivity: { type: Number, default: 0.001 },
  maxScrollSpeed: { type: Number, default: 0.05 },

  // Performance settings
  showStats: { type: Boolean, default: false },
  enableFog: { type: Boolean, default: true },

  // Colors (hex values)
  colors: {
    type: Object,
    default: () => ({
      purple: 0x8b5cf6,
      blue: 0x06b6d4,
      green: 0x10b981,
      pink: 0xec4899,
    }),
  },
});

// Reactive refs
const bannerContainer = ref(null);
const isLoading = ref(true);
const fps = ref(0);
const pointCount = ref(0);
const time = ref(0);

// Three.js variables
let scene, camera, renderer, pointCloud, animationId;
let lastFrameTime = 0;
let frameCount = 0;
let animationTime = 0;
let baseAnimationTime = 0; // Independent base animation time
let animationTimeMultiplier = 1.0; // Smooth multiplier for scroll effects

// Mouse interaction variables
let mouseX = 0.5; // Normalized mouse position (0-1)
let mouseY = 0.5; // Normalized mouse position (0-1)
let targetMouseX = 0.5;
let targetMouseY = 0.5;

// Wave parameters with smooth interpolation
let currentWaveAmplitude = props.waveAmplitude;
let currentWaveFrequency = props.waveFrequency;
let currentWaveSpeed = props.waveSpeed;
let currentWaveIntensity = 1.0;

let targetWaveAmplitude = props.waveAmplitude;
let targetWaveFrequency = props.waveFrequency;
let targetWaveSpeed = props.waveSpeed;
let targetWaveIntensity = 1.0;

// Scroll interaction variables
let scrollOffset = 0;
let targetScrollOffset = 0;
let scrollVelocity = 0;

// Wave direction based on mouse
let waveDirection = 0;
let targetWaveDirection = 0;

// Auto wave pattern variables
let autoPatternTime = 0;
let currentPattern = 0;
let patternChangeInterval = 8000; // Change pattern every 8 seconds (smoother default)
let lastPatternChange = 0;
let patternTransitionTime = 0;
let transitionSpeed = 1.5; // Smoother base transition speed multiplier

// Dynamic wave parameters for auto animation
let autoWaveOffset = 0;
let autoWaveScale = 1;
let autoWaveRotation = 0;

// Advanced wave parameters
let waveComplexity = 1;
let waveChaos = 0;
let wavePulse = 1;
let waveSpiral = 0;
let waveRipple = 0;

// Enhanced visual effects
let colorShift = 0;
let particleGlow = 1;
let waveIntensity = 1;

// Easing functions for smooth transitions
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);

// Enhanced auto wave pattern generator with dramatic effects
const updateAutoWavePattern = (currentTime) => {
  autoPatternTime += 0.0015; // Smoother pattern time for default animation
  
  // Smooth pattern changes - continuous wave transformation
  if (currentTime - lastPatternChange > patternChangeInterval) {
    // More predictable pattern progression for smoother default animation
    const randomFactor = Math.random();
    if (randomFactor > 0.85) {
      // 15% chance to jump to a random pattern (reduced for smoother flow)
      currentPattern = Math.floor(Math.random() * 8);
    } else {
      // 85% chance to go to next pattern (increased for smoother flow)
      currentPattern = (currentPattern + 1) % 8; // 8 different patterns
    }
    lastPatternChange = currentTime;
    patternTransitionTime = 0;
  }
  
  patternTransitionTime += 0.002 * transitionSpeed; // Smoother transition time increment
  const transitionProgress = Math.min(patternTransitionTime / (800 / transitionSpeed), 1); // Longer transition duration (800ms base) for smoother changes
  
  // Generate dramatic wave parameters based on current pattern
  switch (currentPattern) {
    case 0: // Tsunami Waves - Massive, powerful
      autoWaveOffset = Math.sin(autoPatternTime * 0.8) * 2.0 + Math.sin(autoPatternTime * 0.3) * 1.0;
      autoWaveScale = 1.5 + Math.sin(autoPatternTime * 0.4) * 0.8;
      autoWaveRotation = autoPatternTime * 0.05;
      waveComplexity = 2.0;
      waveChaos = 0.3;
      wavePulse = 1.8;
      waveSpiral = 0;
      waveRipple = 0.5;
      colorShift = Math.sin(autoPatternTime * 0.6) * 0.5;
      particleGlow = 1.5;
      break;
      
    case 1: // Tornado Spiral - Rotating vortex
      autoWaveOffset = Math.sin(autoPatternTime * 2.5) * 1.5;
      autoWaveScale = 1.2 + Math.cos(autoPatternTime * 1.8) * 0.6;
      autoWaveRotation = autoPatternTime * 0.8; // Fast rotation
      waveComplexity = 3.0;
      waveChaos = 0.8;
      wavePulse = 1.2;
      waveSpiral = 2.0;
      waveRipple = 0;
      colorShift = autoPatternTime * 0.3;
      particleGlow = 2.0;
      break;
      
    case 2: // Earthquake Chaos - Intense, unpredictable
      autoWaveOffset = Math.sin(autoPatternTime * 4.0) * 1.8 + Math.sin(autoPatternTime * 7.0) * 0.9;
      autoWaveScale = 0.8 + Math.sin(autoPatternTime * 3.0) * 1.2;
      autoWaveRotation = autoPatternTime * 0.6;
      waveComplexity = 4.0;
      waveChaos = 1.5;
      wavePulse = 2.5;
      waveSpiral = 0.5;
      waveRipple = 1.0;
      colorShift = Math.sin(autoPatternTime * 2.0) * 1.0;
      particleGlow = 3.0;
      break;
      
    case 3: // Aurora Borealis - Flowing, magical
      autoWaveOffset = Math.sin(autoPatternTime * 1.2) * 1.2 + Math.cos(autoPatternTime * 0.8) * 0.8;
      autoWaveScale = 1.0 + Math.sin(autoPatternTime * 0.6) * 0.6;
      autoWaveRotation = autoPatternTime * 0.2;
      waveComplexity = 2.5;
      waveChaos = 0.2;
      wavePulse = 1.3;
      waveSpiral = 0.3;
      waveRipple = 0.8;
      colorShift = Math.sin(autoPatternTime * 0.4) * 0.8;
      particleGlow = 1.8;
      break;
      
    case 4: // Hurricane Force - Intense, swirling
      autoWaveOffset = Math.sin(autoPatternTime * 3.0) * 1.6;
      autoWaveScale = 1.3 + Math.cos(autoPatternTime * 2.0) * 0.7;
      autoWaveRotation = autoPatternTime * 1.2; // Very fast rotation
      waveComplexity = 3.5;
      waveChaos = 1.2;
      wavePulse = 2.0;
      waveSpiral = 1.5;
      waveRipple = 0.3;
      colorShift = autoPatternTime * 0.5;
      particleGlow = 2.5;
      break;
      
    case 5: // Quantum Field - Bizarre, otherworldly
      autoWaveOffset = Math.sin(autoPatternTime * 5.0) * 1.0 + Math.sin(autoPatternTime * 11.0) * 0.5;
      autoWaveScale = 0.9 + Math.sin(autoPatternTime * 4.0) * 1.0;
      autoWaveRotation = autoPatternTime * 0.4;
      waveComplexity = 5.0;
      waveChaos = 2.0;
      wavePulse = 3.0;
      waveSpiral = 0.8;
      waveRipple = 1.5;
      colorShift = Math.sin(autoPatternTime * 3.0) * 1.5;
      particleGlow = 4.0;
      break;
      
    case 6: // Plasma Storm - Electric, energetic
      autoWaveOffset = Math.sin(autoPatternTime * 6.0) * 1.4 + Math.cos(autoPatternTime * 9.0) * 0.6;
      autoWaveScale = 1.1 + Math.sin(autoPatternTime * 5.0) * 0.9;
      autoWaveRotation = autoPatternTime * 1.0;
      waveComplexity = 4.5;
      waveChaos = 1.8;
      wavePulse = 2.8;
      waveSpiral = 1.2;
      waveRipple = 1.2;
      colorShift = autoPatternTime * 0.8;
      particleGlow = 3.5;
      break;
      
    case 7: // Cosmic Dance - Mystical, flowing
      autoWaveOffset = Math.sin(autoPatternTime * 1.5) * 1.3 + Math.sin(autoPatternTime * 2.3) * 0.7;
      autoWaveScale = 1.0 + Math.sin(autoPatternTime * 1.0) * 0.8;
      autoWaveRotation = autoPatternTime * 0.3;
      waveComplexity = 3.0;
      waveChaos = 0.6;
      wavePulse = 1.5;
      waveSpiral = 0.6;
      waveRipple = 1.0;
      colorShift = Math.sin(autoPatternTime * 0.7) * 1.2;
      particleGlow = 2.2;
      break;
  }
  
  // Apply smooth transitions between patterns
  const easeTransition = easeInOut(transitionProgress);
  autoWaveOffset *= easeTransition;
  autoWaveScale = 1 + (autoWaveScale - 1) * easeTransition;
  waveComplexity = 1 + (waveComplexity - 1) * easeTransition;
  waveChaos *= easeTransition;
  wavePulse = 1 + (wavePulse - 1) * easeTransition;
  waveSpiral *= easeTransition;
  waveRipple *= easeTransition;
  particleGlow = 1 + (particleGlow - 1) * easeTransition;
};

// Performance monitoring
const updateStats = (currentTime) => {
  frameCount++;
  if (currentTime > lastFrameTime + 1000) {
    fps.value = Math.round((frameCount * 1000) / (currentTime - lastFrameTime));
    lastFrameTime = currentTime;
    frameCount = 0;
  }
  time.value = animationTime;
};

// Initialize Three.js scene
const initThreeJS = () => {
  if (!bannerContainer.value) return;

  // Scene setup
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);

  if (props.enableFog) {
    scene.fog = new THREE.Fog(0x000000, 50, 200);
  }

  // Camera setup
  camera = new THREE.PerspectiveCamera(
    75,
    bannerContainer.value.clientWidth / bannerContainer.value.clientHeight,
    0.1,
    1000
  );
  camera.position.set(0, 15, 60);
  camera.lookAt(0, 0, 0);

  // Renderer setup
  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true, // Enable transparency
    powerPreference: "high-performance",
  });
  renderer.setSize(
    bannerContainer.value.clientWidth,
    bannerContainer.value.clientHeight
  );
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0); // Transparent background

  bannerContainer.value.appendChild(renderer.domElement);

  // Create wave point cloud
  createWavePointCloud();

  // Add lighting
  addLighting();

  // Start animation loop
  animate();
};

// Create wave point cloud using PointsMaterial and BufferGeometry
const createWavePointCloud = () => {
  // Calculate total number of points
  const totalPoints = props.gridWidth * props.gridHeight;
  pointCount.value = totalPoints;

  // Create geometry
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(totalPoints * 3);
  const colors = new Float32Array(totalPoints * 3);
  const sizes = new Float32Array(totalPoints);

  let i = 0;

  // Generate point positions and colors
  for (let x = 0; x < props.gridWidth; x++) {
    for (let z = 0; z < props.gridHeight; z++) {
      // Position
      positions[i * 3] = (x - props.gridWidth / 2) * props.particleSpacing;
      positions[i * 3 + 1] = 0; // Y position will be animated
      positions[i * 3 + 2] = (z - props.gridHeight / 2) * props.particleSpacing;

      // Color gradient based on X position
      const gradient = x / (props.gridWidth - 1);
      let color;

      if (gradient < 0.25) {
        // Purple to Purple-Blue
        color = new THREE.Color(props.colors.purple).lerp(
          new THREE.Color()
            .setHex(props.colors.purple)
            .lerp(new THREE.Color(props.colors.blue), 0.5),
          gradient * 4
        );
      } else if (gradient < 0.5) {
        // Purple-Blue to Blue
        color = new THREE.Color()
          .setHex(props.colors.purple)
          .lerp(new THREE.Color(props.colors.blue), 0.5)
          .lerp(new THREE.Color(props.colors.blue), (gradient - 0.25) * 4);
      } else if (gradient < 0.75) {
        // Blue to Blue-Green
        color = new THREE.Color(props.colors.blue).lerp(
          new THREE.Color()
            .setHex(props.colors.blue)
            .lerp(new THREE.Color(props.colors.green), 0.5),
          (gradient - 0.5) * 4
        );
      } else {
        // Blue-Green to Green
        color = new THREE.Color()
          .setHex(props.colors.blue)
          .lerp(new THREE.Color(props.colors.green), 0.5)
          .lerp(new THREE.Color(props.colors.green), (gradient - 0.75) * 4);
      }

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      // Size variation for visual interest
      sizes[i] = props.particleSize + Math.random() * 0.4;

      i++;
    }
  }

  // Set geometry attributes
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

  // Create PointsMaterial for GPU-friendly rendering with smaller points
  const material = new THREE.PointsMaterial({
    size: props.particleSize,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
    depthWrite: false,
  });

  // Create point cloud
  pointCloud = new THREE.Points(geometry, material);
  scene.add(pointCloud);
};

// Add atmospheric lighting
const addLighting = () => {
  // Ambient light for overall illumination
  const ambientLight = new THREE.AmbientLight(0x404040, 0.3);
  scene.add(ambientLight);

  // Directional light for depth
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.4);
  directionalLight.position.set(10, 10, 5);
  scene.add(directionalLight);

  // Colored point lights for accent
  const purpleLight = new THREE.PointLight(props.colors.purple, 0.6, 100);
  purpleLight.position.set(-25, 10, 0);
  scene.add(purpleLight);

  const blueLight = new THREE.PointLight(props.colors.blue, 0.6, 100);
  blueLight.position.set(0, 10, -25);
  scene.add(blueLight);

  const greenLight = new THREE.PointLight(props.colors.green, 0.6, 100);
  greenLight.position.set(25, 10, 0);
  scene.add(greenLight);
};

// Animation loop using requestAnimationFrame
const animate = (currentTime = 0) => {
  animationId = requestAnimationFrame(animate);

  // Update performance stats
  updateStats(currentTime);

  // Update auto wave pattern
  updateAutoWavePattern(currentTime);

  // Perfect animation time system - smooth and consistent
  baseAnimationTime += 0.016; // 60fps base increment (16ms)
  
  // One-way scroll animation from left to right - no reversion
  const targetAnimationMultiplier = currentWaveIntensity > 1.0 
    ? 1.0 + (currentWaveIntensity - 1.0) * 0.8 // One-way increase when scrolling
    : 1.0; // Always return to base speed, no reverse
  
  animationTimeMultiplier += (targetAnimationMultiplier - animationTimeMultiplier) * 0.25; // Fast interpolation
  
  // Final smooth animation time
  animationTime = baseAnimationTime * animationTimeMultiplier;

  // Faster interpolation of all interactive parameters for immediate response
  const lerpSpeed = 0.15; // Much faster for immediate scroll response
  currentWaveAmplitude +=
    (targetWaveAmplitude - currentWaveAmplitude) * lerpSpeed;
  currentWaveFrequency +=
    (targetWaveFrequency - currentWaveFrequency) * lerpSpeed;
  currentWaveSpeed += (targetWaveSpeed - currentWaveSpeed) * lerpSpeed;
  currentWaveIntensity +=
    (targetWaveIntensity - currentWaveIntensity) * lerpSpeed;
  waveDirection += (targetWaveDirection - waveDirection) * lerpSpeed;
  mouseX += (targetMouseX - mouseX) * lerpSpeed;
  mouseY += (targetMouseY - mouseY) * lerpSpeed;

  // Faster return scroll effects to baseline for more responsive feel
  targetWaveSpeed += (props.waveSpeed - targetWaveSpeed) * 0.05; // Faster recovery
  targetWaveIntensity += (1.0 - targetWaveIntensity) * 0.05; // Faster recovery
  
  // Gradually return transition speed to smoother normal when no interaction
  if (transitionSpeed > 1.5) {
    transitionSpeed = Math.max(1.5, transitionSpeed - 0.01); // Smoother recovery to moderate base speed
  }

  // Animate wave points with dramatic enhanced interactions
  if (pointCloud && pointCloud.geometry.attributes.position) {
    const positions = pointCloud.geometry.attributes.position.array;
    const time = animationTime;

    // Update Y positions for wave effect with all interactions
    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i];
      const z = positions[i + 2];

      // Create complex wave system with dramatic effects
      let wave = 0;

      // Calculate distance from mouse position for wave following effect
      const mouseWorldX = (mouseX - 0.5) * 100; // Convert to world coordinates
      const mouseWorldZ = (mouseY - 0.5) * 100;
      const distanceFromMouse = Math.sqrt(
        (x - mouseWorldX) ** 2 + (z - mouseWorldZ) ** 2
      );

      // Enhanced mouse following wave with chaos - using smooth animation time
      const mouseWave =
        Math.exp(-distanceFromMouse / (15 + waveChaos * 10)) *
        Math.sin(time * 3.0 * wavePulse) *
        currentWaveAmplitude *
        (2.0 + waveChaos);
      wave += mouseWave * currentWaveIntensity * particleGlow;

      // Dramatic auto pattern wave with complexity - using smooth animation time
      const autoPatternWave = Math.sin(
        x * currentWaveFrequency * autoWaveScale * waveComplexity + 
        z * currentWaveFrequency * autoWaveScale * waveComplexity + 
        time * wavePulse + 
        autoWaveOffset
      ) * currentWaveAmplitude * autoWaveScale * waveIntensity;
      wave += autoPatternWave * currentWaveIntensity;

      // Rotating spiral wave with chaos - using smooth animation time
      const rotatedX = x * Math.cos(autoWaveRotation + waveSpiral) - z * Math.sin(autoWaveRotation + waveSpiral);
      const rotatedZ = x * Math.sin(autoWaveRotation + waveSpiral) + z * Math.cos(autoWaveRotation + waveSpiral);
      const rotatingWave = Math.sin(
        rotatedX * currentWaveFrequency * (0.7 + waveComplexity * 0.3) + 
        rotatedZ * currentWaveFrequency * (0.5 + waveComplexity * 0.2) +
        time * 1.8 * wavePulse +
        waveChaos * Math.sin(time * 2.0)
      ) * currentWaveAmplitude * (0.8 + waveChaos * 0.4);
      wave += rotatingWave * currentWaveIntensity;

      // Ripple effect waves - using smooth animation time
      const rippleWave = Math.sin(
        Math.sqrt(x * x + z * z) * currentWaveFrequency * 0.3 +
        time * 2.0
      ) * currentWaveAmplitude * waveRipple;
      wave += rippleWave * currentWaveIntensity;

      // Chaos wave for unpredictable behavior - using smooth animation time
      const chaosWave = Math.sin(
        x * currentWaveFrequency * (1.0 + waveChaos) +
        time * (2.0 + waveChaos * 2.0) +
        waveChaos * Math.sin(time * 5.0 + x * 0.1)
      ) * currentWaveAmplitude * waveChaos;
      wave += chaosWave * currentWaveIntensity;

      // Multi-frequency wave system - using smooth animation time
      for (let freq = 1; freq <= Math.floor(waveComplexity); freq++) {
        const multiFreqWave = Math.sin(
          x * currentWaveFrequency * freq * 0.5 +
          z * currentWaveFrequency * freq * 0.3 +
          time * freq
        ) * currentWaveAmplitude * (0.3 / freq);
        wave += multiFreqWave * currentWaveIntensity;
      }

      // Spiral vortex waves - using smooth animation time
      if (waveSpiral > 0) {
        const spiralWave = Math.sin(
          Math.atan2(z, x) * waveSpiral +
          Math.sqrt(x * x + z * z) * currentWaveFrequency * 0.2 +
          time * 1.5
        ) * currentWaveAmplitude * waveSpiral * 0.5;
        wave += spiralWave * currentWaveIntensity;
      }

      // Primary wave with enhanced mouse direction and scroll intensity - using smooth animation time
      const primaryWave = Math.sin(
        x * currentWaveFrequency * (1.0 + waveComplexity * 0.5) +
          time * 2.0 * wavePulse +
          waveDirection * x * (0.1 + waveChaos * 0.2)
      );
      wave += primaryWave * currentWaveAmplitude * currentWaveIntensity * waveIntensity;

      // Secondary wave with chaos influence - using smooth animation time
      const secondaryWave = Math.sin(
        z * currentWaveFrequency * (0.8 + waveComplexity * 0.3) +
          time * 1.5 * wavePulse +
          waveDirection * z * (0.05 + waveChaos * 0.1) +
          waveChaos * Math.cos(time * 3.0)
      );
      wave += secondaryWave * (currentWaveAmplitude * (0.6 + waveChaos * 0.4)) * currentWaveIntensity;

      // Tertiary wave for surface detail with complexity - using smooth animation time
      const tertiaryWave = Math.sin(
        (x + z) * currentWaveFrequency * (0.5 + waveComplexity * 0.2) + 
        time * 3.0 * wavePulse +
        waveChaos * Math.sin(time * 4.0)
      );
      wave += tertiaryWave * (currentWaveAmplitude * (0.3 + waveChaos * 0.3)) * currentWaveIntensity;

      // Quaternary wave for subtle variation with chaos - using smooth animation time
      const quaternaryWave = Math.sin(
        x * currentWaveFrequency * (0.3 + waveChaos * 0.2) +
          z * currentWaveFrequency * (0.3 + waveChaos * 0.2) +
          time * 0.8 * wavePulse +
          waveChaos * Math.cos(time * 6.0)
      );
      wave += quaternaryWave * (currentWaveAmplitude * (0.2 + waveChaos * 0.3)) * currentWaveIntensity;

      // Apply dramatic easing with enhanced scaling
      const easedWave =
        easeInOut(Math.abs(wave) / (currentWaveAmplitude * (2.0 + waveChaos))) *
        (wave > 0 ? 1 : -1) *
        currentWaveAmplitude *
        autoWaveScale *
        waveIntensity *
        particleGlow;

      positions[i + 1] = easedWave;
    }

    // Mark position attribute as needing update
    pointCloud.geometry.attributes.position.needsUpdate = true;
  }

  // Dramatic camera movement with enhanced scroll interaction
  if (camera) {
    // Base camera movement with pattern influence
    const baseX = Math.sin(animationTime * 0.05) * 8 + 
                  Math.sin(animationTime * 0.02) * 3 + 
                  waveDirection * 5;
    const baseZ = 60 + Math.cos(animationTime * 0.05) * 8 + 
                  Math.cos(animationTime * 0.03) * 4;
    const baseY = 15 + Math.sin(animationTime * 0.04) * 5 + 
                  Math.sin(animationTime * 0.07) * 2;

    // Dramatic scroll-based camera movement
    const scrollInfluence = (currentWaveIntensity - 1) * 15;
    const chaosInfluence = waveChaos * 10;
    const patternInfluence = Math.sin(animationTime * 0.1) * waveComplexity * 3;

    camera.position.x = baseX + scrollInfluence * 0.5 + chaosInfluence * 0.3 + patternInfluence;
    camera.position.z = baseZ + scrollInfluence + chaosInfluence * 0.5;
    camera.position.y = baseY + Math.sin(animationTime * 0.06) * wavePulse * 2;

    // Dynamic camera look-at with pattern influence
    const lookAtX = Math.sin(animationTime * 0.03) * waveSpiral * 2;
    const lookAtZ = Math.cos(animationTime * 0.03) * waveSpiral * 2;
    camera.lookAt(lookAtX, waveChaos * 3, lookAtZ);
  }

  // Render the scene
  if (renderer && scene && camera) {
    renderer.render(scene, camera);
  }
};

// Mouse interaction handlers
const handleMouseMove = (event) => {
  if (!props.enableMouseInteraction) return;

  // Use window dimensions for full-screen mouse tracking
  const x = event.clientX / window.innerWidth;
  const y = event.clientY / window.innerHeight;

  // Normalize mouse position (0-1)
  targetMouseX = Math.max(0, Math.min(1, x));
  targetMouseY = Math.max(0, Math.min(1, y));

  // Wave direction from left to right - smooth bidirectional for natural flow
  targetWaveDirection = (targetMouseX - 0.5) * 2; // -1 to 1 for natural left-right flow
  targetWaveFrequency = props.waveFrequency * (0.6 + targetMouseX * 0.8); // Increased range

  // Vertical mouse position affects wave amplitude
  // Mouse top = lower amplitude, Mouse bottom = higher amplitude
  targetWaveAmplitude = props.waveAmplitude * (0.3 + targetMouseY * 1.4); // Increased range

  // Mouse movement also affects auto pattern speed and transition speed - always changing patterns
  const mouseSpeed = Math.sqrt((targetMouseX - mouseX) ** 2 + (targetMouseY - mouseY) ** 2);
  if (mouseSpeed > 0.01) {
    // Speed up pattern change when mouse moves fast
    patternChangeInterval = Math.max(500, 4000 - mouseSpeed * 6000); // Much faster pattern changes
    // Speed up transitions based on mouse movement speed
    transitionSpeed = Math.min(6.0, 2.5 + mouseSpeed * 100); // Much higher speed range
  } else {
    // Return to smooth default behavior when mouse is still
    patternChangeInterval = Math.max(6000, 8000 - mouseSpeed * 1000); // Slower, smoother default
    // Gradually return transition speed to smoother normal when mouse is still
    transitionSpeed = Math.max(1.5, transitionSpeed - 0.02); // Smoother minimum speed
  }

  // Store mouse position for wave following
  mouseX = targetMouseX;
  mouseY = targetMouseY;
};

  const handleMouseLeave = () => {
    if (!props.enableMouseInteraction) return;
    
    // Reset to default values when mouse leaves
    targetMouseX = 0.5;
    targetMouseY = 0.5;
    targetWaveDirection = 0; // Reset to neutral for natural flow
    targetWaveFrequency = props.waveFrequency;
    targetWaveAmplitude = props.waveAmplitude;
  };

// Enhanced scroll interaction handlers with dramatic effects
const handleScroll = (event) => {
  if (!props.enableScrollInteraction) return;

  // Accumulate scroll delta
  const deltaY = event.deltaY;
  targetScrollOffset += deltaY * props.scrollSensitivity;

  // Clamp scroll offset
  targetScrollOffset = Math.max(-2000, Math.min(2000, targetScrollOffset));

  // Calculate scroll velocity for wave speed
  scrollVelocity = deltaY * props.scrollSensitivity * 0.02;

  // Bidirectional scroll effects - scroll down increases, scroll up decreases
  if (deltaY > 0) {
    // Scrolling down - create massive wave storm
    targetWaveSpeed = Math.min(
      props.waveSpeed + Math.abs(scrollVelocity) * 8, // Much more dramatic
      props.maxScrollSpeed * 2 // Double max speed
    );
    targetWaveIntensity = Math.min(1.0 + Math.abs(scrollVelocity) * 25, 4.0); // More dramatic intensity for immediate response
    targetWaveAmplitude = Math.min(
      props.waveAmplitude + Math.abs(scrollVelocity) * 25,
      props.waveAmplitude * 3.0 // Triple amplitude
    );
    
    // Enhance auto pattern effects for dramatic scroll - more immediate
    waveIntensity = Math.min(waveIntensity + Math.abs(scrollVelocity) * 4, 3.0); // 2x more dramatic
    particleGlow = Math.min(particleGlow + Math.abs(scrollVelocity) * 3, 5.0); // 2x more dramatic
    waveChaos = Math.min(waveChaos + Math.abs(scrollVelocity) * 1, 3.0); // 2x more dramatic
    waveComplexity = Math.min(waveComplexity + Math.abs(scrollVelocity) * 0.6, 6.0); // 2x more dramatic
  } else {
    // Scrolling up - create calming, mystical waves
    targetWaveSpeed = Math.max(
      props.waveSpeed - Math.abs(scrollVelocity) * 8,
      props.waveSpeed * 0.1 // Almost stop
    );
    targetWaveIntensity = Math.max(1.0 - Math.abs(scrollVelocity) * 25, 0.1); // More dramatic intensity for immediate response
    targetWaveAmplitude = Math.max(
      props.waveAmplitude - Math.abs(scrollVelocity) * 25,
      props.waveAmplitude * 0.1 // Very low amplitude
    );
    
    // Calm auto pattern effects - more immediate
    waveIntensity = Math.max(waveIntensity - Math.abs(scrollVelocity) * 4, 0.2); // 2x more dramatic
    particleGlow = Math.max(particleGlow - Math.abs(scrollVelocity) * 3, 0.3); // 2x more dramatic
    waveChaos = Math.max(waveChaos - Math.abs(scrollVelocity) * 1, 0.0); // 2x more dramatic
    waveComplexity = Math.max(waveComplexity - Math.abs(scrollVelocity) * 0.6, 0.5); // 2x more dramatic
  }

  // Dramatic pattern change speed based on scroll intensity - always changing patterns
  const scrollSpeed = Math.abs(deltaY);
  if (scrollSpeed > 100) {
    // Very fast pattern change for dramatic scrolling
    patternChangeInterval = Math.max(200, 1500 - scrollSpeed * 8); // Much faster pattern changes
    // Speed up transitions dramatically
    transitionSpeed = Math.min(8.0, 3.0 + scrollSpeed * 0.03); // Much higher max speed
  } else if (scrollSpeed > 50) {
    // Medium pattern change
    patternChangeInterval = Math.max(400, 1800 - scrollSpeed * 15); // Faster pattern changes
    // Speed up transitions moderately
    transitionSpeed = Math.min(6.0, 2.5 + scrollSpeed * 0.025); // Higher speed range
  } else if (scrollSpeed > 20) {
    // Slow pattern change
    patternChangeInterval = Math.max(600, 2000 - scrollSpeed * 20); // Faster pattern changes
    // Speed up transitions moderately
    transitionSpeed = Math.min(4.0, 2.0 + scrollSpeed * 0.02); // Higher base speed
  } else {
    // Return to smooth default behavior when not scrolling
    patternChangeInterval = Math.max(6000, 8000 - scrollSpeed * 5); // Slower, smoother default
    // Return to smoother normal transition speed
    transitionSpeed = Math.max(1.5, transitionSpeed - 0.02); // Smoother minimum speed
  }

  // Bidirectional scroll-based pattern influence
  if (Math.abs(scrollVelocity) > 0.05) { // Lower threshold for more frequent changes
    // Force pattern change on any scroll movement
    if (scrollVelocity > 0.1) {
      // Scrolling down - jump to intense patterns with ultra-fast transition
      currentPattern = Math.floor(Math.random() * 4) + 4; // Patterns 4-7 (intense)
      transitionSpeed = Math.max(transitionSpeed, 6.0); // Ultra-fast transition
    } else if (scrollVelocity < -0.1) {
      // Scrolling up - jump to calm patterns with ultra-fast transition
      currentPattern = Math.floor(Math.random() * 4); // Patterns 0-3 (calm)
      transitionSpeed = Math.max(transitionSpeed, 6.0); // Ultra-fast transition
    }
    lastPatternChange = performance.now();
    patternTransitionTime = 0;
  }
};

// Handle window resize
const handleResize = () => {
  if (!camera || !renderer || !bannerContainer.value) return;

  const width = bannerContainer.value.clientWidth;
  const height = bannerContainer.value.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
};

// Cleanup function to prevent memory leaks
const cleanup = () => {
  // Cancel animation loop
  if (animationId) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }

  // Remove renderer from DOM
  if (renderer && bannerContainer.value && renderer.domElement) {
    try {
      bannerContainer.value.removeChild(renderer.domElement);
    } catch (e) {
      console.warn("Could not remove renderer from DOM:", e);
    }
  }

  // Dispose of geometries and materials
  if (pointCloud) {
    if (pointCloud.geometry) {
      pointCloud.geometry.dispose();
    }
    if (pointCloud.material) {
      pointCloud.material.dispose();
    }
    pointCloud = null;
  }

  // Dispose of renderer
  if (renderer) {
    renderer.dispose();
    renderer = null;
  }

  // Clear scene
  if (scene) {
    // Dispose of all geometries and materials in scene
    scene.traverse((object) => {
      if (object.geometry) {
        object.geometry.dispose();
      }
      if (object.material) {
        if (Array.isArray(object.material)) {
          object.material.forEach((material) => material.dispose());
        } else {
          object.material.dispose();
        }
      }
    });
    scene.clear();
    scene = null;
  }

  // Remove event listeners
  window.removeEventListener("resize", handleResize);
  if (props.enableMouseInteraction) {
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseleave", handleMouseLeave);
  }
  if (props.enableScrollInteraction) {
    document.removeEventListener("wheel", handleScroll);
  }
};

// Component lifecycle
onMounted(async () => {
  // Wait for Three.js to be available
  if (typeof window.THREE === "undefined") {
    // Load Three.js from CDN
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    script.onload = () => {
      nextTick(() => {
        initThreeJS();
        isLoading.value = false;
      });
    };
    script.onerror = () => {
      console.error("Failed to load Three.js");
      isLoading.value = false;
    };
    document.head.appendChild(script);
  } else {
    await nextTick();
    initThreeJS();
    isLoading.value = false;
  }

  // Add event listeners
  window.addEventListener("resize", handleResize);
  if (props.enableMouseInteraction) {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
  }
  if (props.enableScrollInteraction) {
    document.addEventListener("wheel", handleScroll, { passive: false });
  }
});

onUnmounted(() => {
  cleanup();
});
</script>

<style scoped>
.banner-component {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

/* Performance optimizations */
.banner-component * {
  will-change: transform, opacity;
}

/* Reduce motion for accessibility */
@media (prefers-reduced-motion: reduce) {
  .banner-component {
    animation: none;
  }
}

/* Ensure proper canvas positioning */
.banner-component canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}
</style>
