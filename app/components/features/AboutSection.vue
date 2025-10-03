<template>
  <section class="py-20 relative overflow-hidden">
    <!-- Background 3D Elements -->
    <div ref="threeContainer" class="absolute inset-0 opacity-20"></div>
    
    <!-- Floating Geometric Shapes -->
    <div class="absolute inset-0 pointer-events-none">
      <div 
        v-for="n in 20" 
        :key="n"
        class="absolute opacity-10"
        :style="{
          left: Math.random() * 100 + '%',
          top: Math.random() * 100 + '%',
          transform: `rotate(${Math.random() * 360}deg)`,
          animationDelay: Math.random() * 5 + 's'
        }"
      >
        <div class="w-16 h-16 border-2 border-cyan-400 rounded-lg animate-spin" 
             :style="{ animationDuration: (3 + Math.random() * 4) + 's' }"></div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 
          ref="sectionTitle"
          class="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-6 opacity-0 transform translate-y-10"
          style="font-family: 'Josefin Sans', sans-serif;"
        >
          About WTech
        </h2>
        <p 
          ref="sectionSubtitle"
          class="text-xl text-gray-300 max-w-3xl mx-auto opacity-0 transform translate-y-10"
        >
          Pioneering the future of technology with innovative solutions that transform businesses and enhance digital experiences.
        </p>
      </div>

      <!-- Main Content Grid -->
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <!-- Left Side - Company Story -->
        <div class="space-y-8">
          <div 
            ref="storyCard"
            class="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-500 opacity-0 transform translate-x-10"
          >
            <h3 class="text-3xl font-bold text-white mb-4">Our Story</h3>
            <p class="text-gray-300 leading-relaxed mb-6">
              Founded with a vision to revolutionize the tech industry, WTech has been at the forefront of digital innovation. 
              We combine cutting-edge technology with creative design to deliver solutions that exceed expectations.
            </p>
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <div>
                <h4 class="text-white font-semibold">Innovation First</h4>
                <p class="text-gray-400 text-sm">Leading with cutting-edge technology</p>
              </div>
            </div>
          </div>

          <!-- Stats Cards -->
          <div class="grid grid-cols-2 gap-6">
            <div 
              ref="stat1"
              class="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl p-6 text-center opacity-0 transform scale-90"
            >
              <div class="text-3xl font-bold text-white mb-2">500+</div>
              <div class="text-purple-200">Projects Completed</div>
            </div>
            <div 
              ref="stat2"
              class="bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl p-6 text-center opacity-0 transform scale-90"
            >
              <div class="text-3xl font-bold text-white mb-2">50+</div>
              <div class="text-cyan-200">Happy Clients</div>
            </div>
            <div 
              ref="stat3"
              class="bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl p-6 text-center opacity-0 transform scale-90"
            >
              <div class="text-3xl font-bold text-white mb-2">5+</div>
              <div class="text-green-200">Years Experience</div>
            </div>
            <div 
              ref="stat4"
              class="bg-gradient-to-br from-orange-600 to-red-600 rounded-xl p-6 text-center opacity-0 transform scale-90"
            >
              <div class="text-3xl font-bold text-white mb-2">24/7</div>
              <div class="text-orange-200">Support Available</div>
            </div>
          </div>
        </div>

        <!-- Right Side - 3D Interactive Element -->
        <div class="relative">
          <div 
            ref="threeAboutContainer"
            class="w-full h-96 rounded-2xl bg-gradient-to-br from-indigo-900/50 to-purple-900/50 backdrop-blur-md border border-white/20 opacity-0 transform scale-95"
          ></div>
          
          <!-- Floating Cards -->
          <div 
            ref="floatingCard1"
            class="absolute -top-4 -right-4 bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/30 opacity-0 transform translate-y-5"
          >
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
              </div>
              <div>
                <div class="text-white font-semibold">Excellence</div>
                <div class="text-gray-300 text-sm">Quality First</div>
              </div>
            </div>
          </div>

          <div 
            ref="floatingCard2"
            class="absolute -bottom-4 -left-4 bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/30 opacity-0 transform translate-y-5"
          >
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
                </svg>
              </div>
              <div>
                <div class="text-white font-semibold">Team</div>
                <div class="text-gray-300 text-sm">Expert Professionals</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Values Section -->
      <div class="mt-20">
        <h3 
          ref="valuesTitle"
          class="text-4xl font-bold text-center text-white mb-12 opacity-0 transform translate-y-10"
        >
          Our Core Values
        </h3>
        <div class="grid md:grid-cols-3 gap-8">
          <div 
            ref="value1"
            class="text-center group opacity-0 transform translate-y-10"
          >
            <div class="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h4 class="text-2xl font-bold text-white mb-4">Innovation</h4>
            <p class="text-gray-300">Constantly pushing boundaries and exploring new possibilities in technology.</p>
          </div>
          
          <div 
            ref="value2"
            class="text-center group opacity-0 transform translate-y-10"
          >
            <div class="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h4 class="text-2xl font-bold text-white mb-4">Passion</h4>
            <p class="text-gray-300">Driven by our love for technology and commitment to delivering excellence.</p>
          </div>
          
          <div 
            ref="value3"
            class="text-center group opacity-0 transform translate-y-10"
          >
            <div class="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h4 class="text-2xl font-bold text-white mb-4">Quality</h4>
            <p class="text-gray-300">Maintaining the highest standards in every project we undertake.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const sectionTitle = ref(null)
const sectionSubtitle = ref(null)
const storyCard = ref(null)
const stat1 = ref(null)
const stat2 = ref(null)
const stat3 = ref(null)
const stat4 = ref(null)
const threeAboutContainer = ref(null)
const floatingCard1 = ref(null)
const floatingCard2 = ref(null)
const valuesTitle = ref(null)
const value1 = ref(null)
const value2 = ref(null)
const value3 = ref(null)

const initAboutThreeJS = () => {
  if (!window.THREE || !threeAboutContainer.value) return

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(75, 400 / 400, 0.1, 1000)
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  
  renderer.setSize(400, 400)
  renderer.setClearColor(0x000000, 0)
  threeAboutContainer.value.appendChild(renderer.domElement)
  
  // Create floating cubes
  const cubes = []
  for (let i = 0; i < 8; i++) {
    const geometry = new THREE.BoxGeometry(0.3, 0.3, 0.3)
    const material = new THREE.MeshLambertMaterial({
      color: new THREE.Color().setHSL(i / 8, 0.7, 0.6),
      transparent: true,
      opacity: 0.8
    })
    
    const cube = new THREE.Mesh(geometry, material)
    cube.position.x = (Math.random() - 0.5) * 4
    cube.position.y = (Math.random() - 0.5) * 4
    cube.position.z = (Math.random() - 0.5) * 4
    
    cubes.push(cube)
    scene.add(cube)
  }
  
  // Add lighting
  const ambientLight = new THREE.AmbientLight(0x404040, 0.6)
  scene.add(ambientLight)
  
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
  directionalLight.position.set(1, 1, 1)
  scene.add(directionalLight)
  
  camera.position.z = 5
  
  // Animation loop
  const animate = () => {
    requestAnimationFrame(animate)
    
    cubes.forEach((cube, index) => {
      cube.rotation.x += 0.01
      cube.rotation.y += 0.01
      cube.position.y += Math.sin(Date.now() * 0.001 + index) * 0.002
    })
    
    renderer.render(scene, camera)
  }
  
  animate()
}

const animateElements = () => {
  const elements = [
    { ref: sectionTitle, delay: 0 },
    { ref: sectionSubtitle, delay: 200 },
    { ref: storyCard, delay: 400 },
    { ref: stat1, delay: 600 },
    { ref: stat2, delay: 700 },
    { ref: stat3, delay: 800 },
    { ref: stat4, delay: 900 },
    { ref: threeAboutContainer, delay: 500 },
    { ref: floatingCard1, delay: 1000 },
    { ref: floatingCard2, delay: 1100 },
    { ref: valuesTitle, delay: 1200 },
    { ref: value1, delay: 1400 },
    { ref: value2, delay: 1500 },
    { ref: value3, delay: 1600 }
  ]

  elements.forEach(({ ref: elementRef, delay }) => {
    if (elementRef.value) {
      setTimeout(() => {
        elementRef.value.style.transition = 'all 0.8s ease-out'
        elementRef.value.style.opacity = '1'
        elementRef.value.style.transform = 'translateY(0) scale(1)'
      }, delay)
    }
  })
}

onMounted(() => {
  // Wait for Three.js to load
  const checkThreeJS = () => {
    if (window.THREE) {
      initAboutThreeJS()
    } else {
      setTimeout(checkThreeJS, 100)
    }
  }
  
  setTimeout(() => {
    animateElements()
    checkThreeJS()
  }, 500)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@100;200;300;400;500;600;700&display=swap');

.animate-spin {
  animation: spin 10s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Custom gradient text */
.bg-gradient-to-r {
  background-image: linear-gradient(to right, var(--tw-gradient-stops));
}
</style>
