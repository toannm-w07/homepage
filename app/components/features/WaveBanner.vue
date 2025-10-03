<template>
  <div 
    ref="waveContainer" 
    class="wave-banner-container relative w-full h-screen overflow-hidden bg-black"
    aria-label="3D Animated Wave Background"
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
      <div>Particles: {{ particleCount.toLocaleString() }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'

// Reactive refs
const waveContainer = ref(null)
const isLoading = ref(true)
const showStats = ref(false) // Set to true for development debugging
const fps = ref(0)
const particleCount = ref(0)

// Three.js variables
let scene, camera, renderer, particleSystem, animationId
let lastFrameTime = 0
let frameCount = 0
let time = 0

// Wave configuration
const WAVE_CONFIG = {
  // Grid dimensions
  gridWidth: 100,
  gridHeight: 60,
  
  // Wave properties
  waveSpeed: 0.02,
  waveAmplitude: 8,
  waveFrequency: 0.1,
  
  // Particle properties
  particleSize: 0.8,
  particleSpacing: 1.5,
  
  // Colors (neon gradient)
  colors: {
    purple: 0x8b5cf6,
    blue: 0x06b6d4,
    green: 0x10b981,
    pink: 0xec4899
  }
}

// Initialize Three.js scene
const initThreeJS = () => {
  if (!waveContainer.value) return
  
  // Scene setup
  scene = new THREE.Scene()
  scene.fog = new THREE.Fog(0x000000, 50, 200)
  
  // Camera setup
  camera = new THREE.PerspectiveCamera(
    75, 
    window.innerWidth / window.innerHeight, 
    0.1, 
    1000
  )
  camera.position.set(0, 10, 50)
  camera.lookAt(0, 0, 0)
  
  // Renderer setup
  renderer = new THREE.WebGLRenderer({ 
    antialias: true, 
    alpha: false,
    powerPreference: "high-performance"
  })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x000000)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  
  waveContainer.value.appendChild(renderer.domElement)
  
  // Create particle system
  createParticleSystem()
  
  // Add lighting
  addLighting()
}

// Create GPU-friendly instanced particles
const createParticleSystem = () => {
  const geometry = new THREE.BufferGeometry()
  const positions = new Float32Array(WAVE_CONFIG.gridWidth * WAVE_CONFIG.gridHeight * 3)
  const colors = new Float32Array(WAVE_CONFIG.gridWidth * WAVE_CONFIG.gridHeight * 3)
  const sizes = new Float32Array(WAVE_CONFIG.gridWidth * WAVE_CONFIG.gridHeight)
  
  let i = 0
  
  // Create grid of particles
  for (let x = 0; x < WAVE_CONFIG.gridWidth; x++) {
    for (let z = 0; z < WAVE_CONFIG.gridHeight; z++) {
      // Position
      positions[i * 3] = (x - WAVE_CONFIG.gridWidth / 2) * WAVE_CONFIG.particleSpacing
      positions[i * 3 + 1] = 0 // Y position will be animated
      positions[i * 3 + 2] = (z - WAVE_CONFIG.gridHeight / 2) * WAVE_CONFIG.particleSpacing
      
      // Color gradient
      const gradient = x / (WAVE_CONFIG.gridWidth - 1)
      let color
      if (gradient < 0.33) {
        // Purple to Blue
        color = new THREE.Color(WAVE_CONFIG.colors.purple).lerp(
          new THREE.Color(WAVE_CONFIG.colors.blue), 
          gradient * 3
        )
      } else if (gradient < 0.66) {
        // Blue to Green
        color = new THREE.Color(WAVE_CONFIG.colors.blue).lerp(
          new THREE.Color(WAVE_CONFIG.colors.green), 
          (gradient - 0.33) * 3
        )
      } else {
        // Green to Pink
        color = new THREE.Color(WAVE_CONFIG.colors.green).lerp(
          new THREE.Color(WAVE_CONFIG.colors.pink), 
          (gradient - 0.66) * 3
        )
      }
      
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
      
      // Size variation
      sizes[i] = WAVE_CONFIG.particleSize + Math.random() * 0.4
      
      i++
    }
  }
  
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))
  
  // Custom shader material for better performance and glow effect
  const material = new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      pixelRatio: { value: Math.min(window.devicePixelRatio, 2) }
    },
    vertexShader: `
      attribute float size;
      uniform float time;
      uniform float pixelRatio;
      varying vec3 vColor;
      varying float vAlpha;
      
      void main() {
        vColor = color;
        
        // Wave animation
        float wave = sin(position.x * 0.1 + time * 2.0) * 8.0;
        wave += sin(position.z * 0.15 + time * 1.5) * 4.0;
        wave += sin(position.x * 0.05 + position.z * 0.05 + time * 3.0) * 2.0;
        
        vec3 pos = position;
        pos.y = wave;
        
        // Distance-based alpha
        float distance = length(pos);
        vAlpha = 1.0 - smoothstep(40.0, 120.0, distance);
        
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = size * pixelRatio * (1.0 + sin(time * 2.0 + position.x * 0.1) * 0.2);
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;
      
      void main() {
        // Create circular particles with glow
        vec2 center = gl_PointCoord - vec2(0.5);
        float dist = length(center);
        
        if (dist > 0.5) discard;
        
        // Inner glow
        float innerGlow = 1.0 - smoothstep(0.0, 0.3, dist);
        
        // Outer glow
        float outerGlow = 1.0 - smoothstep(0.3, 0.5, dist);
        
        // Combine glows
        float alpha = innerGlow + outerGlow * 0.3;
        
        gl_FragColor = vec4(vColor * 1.5, alpha * vAlpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  })
  
  particleSystem = new THREE.Points(geometry, material)
  scene.add(particleSystem)
  
  particleCount.value = WAVE_CONFIG.gridWidth * WAVE_CONFIG.gridHeight
}

// Add atmospheric lighting
const addLighting = () => {
  // Ambient light for overall illumination
  const ambientLight = new THREE.AmbientLight(0x404040, 0.2)
  scene.add(ambientLight)
  
  // Directional light for depth
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.3)
  directionalLight.position.set(10, 10, 5)
  directionalLight.castShadow = true
  scene.add(directionalLight)
  
  // Point lights for color accent
  const purpleLight = new THREE.PointLight(WAVE_CONFIG.colors.purple, 0.5, 100)
  purpleLight.position.set(-20, 10, 0)
  scene.add(purpleLight)
  
  const blueLight = new THREE.PointLight(WAVE_CONFIG.colors.blue, 0.5, 100)
  blueLight.position.set(0, 10, -20)
  scene.add(blueLight)
  
  const greenLight = new THREE.PointLight(WAVE_CONFIG.colors.green, 0.5, 100)
  greenLight.position.set(20, 10, 0)
  scene.add(greenLight)
}

// Animation loop
const animate = (currentTime) => {
  animationId = requestAnimationFrame(animate)
  
  // Calculate FPS
  if (currentTime > lastFrameTime + 1000) {
    fps.value = Math.round((frameCount * 1000) / (currentTime - lastFrameTime))
    lastFrameTime = currentTime
    frameCount = 0
  }
  frameCount++
  
  // Update time
  time += WAVE_CONFIG.waveSpeed
  
  // Update particle system
  if (particleSystem && particleSystem.material.uniforms) {
    particleSystem.material.uniforms.time.value = time
  }
  
  // Rotate camera slightly for dynamic effect
  if (camera) {
    camera.position.x = Math.sin(time * 0.1) * 5
    camera.position.z = 50 + Math.cos(time * 0.1) * 3
    camera.lookAt(0, 0, 0)
  }
  
  // Render
  if (renderer && scene && camera) {
    renderer.render(scene, camera)
  }
}

// Handle window resize
const handleResize = () => {
  if (!camera || !renderer) return
  
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

// Cleanup function
const cleanup = () => {
  if (animationId) {
    cancelAnimationFrame(animationId)
    animationId = null
  }
  
  if (renderer && waveContainer.value) {
    waveContainer.value.removeChild(renderer.domElement)
    renderer.dispose()
  }
  
  if (particleSystem) {
    if (particleSystem.geometry) particleSystem.geometry.dispose()
    if (particleSystem.material) particleSystem.material.dispose()
  }
  
  if (scene) {
    scene.clear()
  }
  
  // Remove event listeners
  window.removeEventListener('resize', handleResize)
}

// Component lifecycle
onMounted(async () => {
  // Wait for Three.js to load
  if (typeof window.THREE === 'undefined') {
    // Create script element to load Three.js
    const script = document.createElement('script')
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'
    script.onload = () => {
      nextTick(() => {
        initThreeJS()
        isLoading.value = false
        animate(0)
      })
    }
    script.onerror = () => {
      console.error('Failed to load Three.js')
      isLoading.value = false
    }
    document.head.appendChild(script)
  } else {
    await nextTick()
    initThreeJS()
    isLoading.value = false
    animate(0)
  }
  
  // Add event listeners
  window.addEventListener('resize', handleResize)
  
  // Enable stats in development
  if (process.env.NODE_ENV === 'development') {
    showStats.value = true
  }
})

onUnmounted(() => {
  cleanup()
})
</script>

<style scoped>
.wave-banner-container {
  /* Ensure proper positioning and overflow handling */
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

/* Performance optimizations */
.wave-banner-container * {
  will-change: transform, opacity;
}

/* Reduce motion for accessibility */
@media (prefers-reduced-motion: reduce) {
  .wave-banner-container {
    animation: none;
  }
}
</style>
