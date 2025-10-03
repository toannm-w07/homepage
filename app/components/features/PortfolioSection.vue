<template>
  <section class="py-20 relative overflow-hidden">
    <!-- 3D Background Elements -->
    <div ref="threeContainer" class="absolute inset-0 opacity-20"></div>
    
    <!-- Floating Orbs -->
    <div class="absolute inset-0 pointer-events-none">
      <div 
        v-for="n in 12" 
        :key="n"
        class="absolute opacity-30"
        :style="{
          left: Math.random() * 100 + '%',
          top: Math.random() * 100 + '%',
          animationDelay: Math.random() * 4 + 's'
        }"
      >
        <div 
          class="w-12 h-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-pulse blur-sm"
          :style="{ animationDuration: (3 + Math.random() * 2) + 's' }"
        ></div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 
          ref="sectionTitle"
          class="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-500 to-blue-600 mb-6 opacity-0 transform translate-y-10"
          style="font-family: 'Josefin Sans', sans-serif;"
        >
          Our Portfolio
        </h2>
        <p 
          ref="sectionSubtitle"
          class="text-xl text-gray-300 max-w-3xl mx-auto opacity-0 transform translate-y-10"
        >
          Showcasing our latest projects and innovative solutions that have transformed businesses worldwide.
        </p>
      </div>

      <!-- Filter Buttons -->
      <div class="flex flex-wrap justify-center gap-4 mb-12">
        <button 
          v-for="category in categories" 
          :key="category"
          @click="filterProjects(category)"
          :class="[
            'px-6 py-3 rounded-full font-semibold transition-all duration-300',
            activeCategory === category 
              ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg' 
              : 'bg-white/10 text-gray-300 hover:bg-white/20'
          ]"
        >
          {{ category }}
        </button>
      </div>

      <!-- Projects Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Project 1 -->
        <div 
          ref="project1"
          class="group relative opacity-0 transform translate-y-10"
          @mouseenter="handleProjectHover($event, 1)"
          @mouseleave="handleProjectLeave($event, 1)"
          data-category="Web Development"
        >
          <div class="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:border-cyan-400/50 transition-all duration-500 h-full">
            <!-- Project Image/3D Preview -->
            <div class="relative h-64 bg-gradient-to-br from-cyan-900 to-blue-900 overflow-hidden">
              <div 
                ref="project3d1"
                class="absolute inset-0 w-full h-full"
              ></div>
              <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div class="absolute top-4 right-4">
                <span class="bg-cyan-500 text-white px-3 py-1 rounded-full text-sm font-semibold">Web App</span>
              </div>
            </div>
            
            <!-- Project Content -->
            <div class="p-6">
              <h3 class="text-2xl font-bold text-white mb-2">E-Commerce Platform</h3>
              <p class="text-gray-300 mb-4">
                Modern e-commerce solution with advanced features, payment integration, and real-time analytics.
              </p>
              <div class="flex flex-wrap gap-2 mb-4">
                <span class="bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded text-xs">React</span>
                <span class="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs">Node.js</span>
                <span class="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs">MongoDB</span>
              </div>
              <div class="flex justify-between items-center">
                <button class="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
                  View Project →
                </button>
                <button class="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition-transform">
                  Live Demo
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Project 2 -->
        <div 
          ref="project2"
          class="group relative opacity-0 transform translate-y-10"
          @mouseenter="handleProjectHover($event, 2)"
          @mouseleave="handleProjectLeave($event, 2)"
          data-category="Mobile Development"
        >
          <div class="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:border-purple-400/50 transition-all duration-500 h-full">
            <div class="relative h-64 bg-gradient-to-br from-purple-900 to-pink-900 overflow-hidden">
              <div 
                ref="project3d2"
                class="absolute inset-0 w-full h-full"
              ></div>
              <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div class="absolute top-4 right-4">
                <span class="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">Mobile App</span>
              </div>
            </div>
            
            <div class="p-6">
              <h3 class="text-2xl font-bold text-white mb-2">Fitness Tracker</h3>
              <p class="text-gray-300 mb-4">
                Comprehensive fitness tracking app with AI-powered workout recommendations and social features.
              </p>
              <div class="flex flex-wrap gap-2 mb-4">
                <span class="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs">React Native</span>
                <span class="bg-pink-500/20 text-pink-400 px-2 py-1 rounded text-xs">Firebase</span>
                <span class="bg-orange-500/20 text-orange-400 px-2 py-1 rounded text-xs">AI/ML</span>
              </div>
              <div class="flex justify-between items-center">
                <button class="text-purple-400 hover:text-purple-300 font-semibold transition-colors">
                  View Project →
                </button>
                <button class="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition-transform">
                  Live Demo
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Project 3 -->
        <div 
          ref="project3"
          class="group relative opacity-0 transform translate-y-10"
          @mouseenter="handleProjectHover($event, 3)"
          @mouseleave="handleProjectLeave($event, 3)"
          data-category="AI & Machine Learning"
        >
          <div class="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:border-green-400/50 transition-all duration-500 h-full">
            <div class="relative h-64 bg-gradient-to-br from-green-900 to-emerald-900 overflow-hidden">
              <div 
                ref="project3d3"
                class="absolute inset-0 w-full h-full"
              ></div>
              <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div class="absolute top-4 right-4">
                <span class="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">AI Solution</span>
              </div>
            </div>
            
            <div class="p-6">
              <h3 class="text-2xl font-bold text-white mb-2">Predictive Analytics</h3>
              <p class="text-gray-300 mb-4">
                Machine learning platform for business intelligence and predictive analytics with real-time insights.
              </p>
              <div class="flex flex-wrap gap-2 mb-4">
                <span class="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">Python</span>
                <span class="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs">TensorFlow</span>
                <span class="bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs">AWS</span>
              </div>
              <div class="flex justify-between items-center">
                <button class="text-green-400 hover:text-green-300 font-semibold transition-colors">
                  View Project →
                </button>
                <button class="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition-transform">
                  Live Demo
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Project 4 -->
        <div 
          ref="project4"
          class="group relative opacity-0 transform translate-y-10"
          @mouseenter="handleProjectHover($event, 4)"
          @mouseleave="handleProjectLeave($event, 4)"
          data-category="Cloud Solutions"
        >
          <div class="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:border-orange-400/50 transition-all duration-500 h-full">
            <div class="relative h-64 bg-gradient-to-br from-orange-900 to-red-900 overflow-hidden">
              <div 
                ref="project3d4"
                class="absolute inset-0 w-full h-full"
              ></div>
              <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div class="absolute top-4 right-4">
                <span class="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">Cloud</span>
              </div>
            </div>
            
            <div class="p-6">
              <h3 class="text-2xl font-bold text-white mb-2">Cloud Migration</h3>
              <p class="text-gray-300 mb-4">
                Complete cloud infrastructure migration with microservices architecture and auto-scaling capabilities.
              </p>
              <div class="flex flex-wrap gap-2 mb-4">
                <span class="bg-orange-500/20 text-orange-400 px-2 py-1 rounded text-xs">AWS</span>
                <span class="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs">Docker</span>
                <span class="bg-purple-500/20 text-purple-400 px-2 py-1 rounded text-xs">Kubernetes</span>
              </div>
              <div class="flex justify-between items-center">
                <button class="text-orange-400 hover:text-orange-300 font-semibold transition-colors">
                  View Project →
                </button>
                <button class="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition-transform">
                  Live Demo
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Project 5 -->
        <div 
          ref="project5"
          class="group relative opacity-0 transform translate-y-10"
          @mouseenter="handleProjectHover($event, 5)"
          @mouseleave="handleProjectLeave($event, 5)"
          data-category="Web Development"
        >
          <div class="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:border-yellow-400/50 transition-all duration-500 h-full">
            <div class="relative h-64 bg-gradient-to-br from-yellow-900 to-orange-900 overflow-hidden">
              <div 
                ref="project3d5"
                class="absolute inset-0 w-full h-full"
              ></div>
              <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div class="absolute top-4 right-4">
                <span class="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">SaaS</span>
              </div>
            </div>
            
            <div class="p-6">
              <h3 class="text-2xl font-bold text-white mb-2">Project Management</h3>
              <p class="text-gray-300 mb-4">
                Collaborative project management platform with advanced team collaboration and workflow automation.
              </p>
              <div class="flex flex-wrap gap-2 mb-4">
                <span class="bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded text-xs">Vue.js</span>
                <span class="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">PostgreSQL</span>
                <span class="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs">Redis</span>
              </div>
              <div class="flex justify-between items-center">
                <button class="text-yellow-400 hover:text-yellow-300 font-semibold transition-colors">
                  View Project →
                </button>
                <button class="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition-transform">
                  Live Demo
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Project 6 -->
        <div 
          ref="project6"
          class="group relative opacity-0 transform translate-y-10"
          @mouseenter="handleProjectHover($event, 6)"
          @mouseleave="handleProjectLeave($event, 6)"
          data-category="Cybersecurity"
        >
          <div class="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:border-red-400/50 transition-all duration-500 h-full">
            <div class="relative h-64 bg-gradient-to-br from-red-900 to-pink-900 overflow-hidden">
              <div 
                ref="project3d6"
                class="absolute inset-0 w-full h-full"
              ></div>
              <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div class="absolute top-4 right-4">
                <span class="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">Security</span>
              </div>
            </div>
            
            <div class="p-6">
              <h3 class="text-2xl font-bold text-white mb-2">Security Dashboard</h3>
              <p class="text-gray-300 mb-4">
                Real-time security monitoring and threat detection system with automated incident response.
              </p>
              <div class="flex flex-wrap gap-2 mb-4">
                <span class="bg-red-500/20 text-red-400 px-2 py-1 rounded text-xs">Python</span>
                <span class="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs">React</span>
                <span class="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">Elasticsearch</span>
              </div>
              <div class="flex justify-between items-center">
                <button class="text-red-400 hover:text-red-300 font-semibold transition-colors">
                  View Project →
                </button>
                <button class="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition-transform">
                  Live Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- View All Projects Button -->
      <div class="text-center mt-12">
        <div 
          ref="viewAllButton"
          class="opacity-0 transform translate-y-10"
        >
          <button class="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl font-semibold hover:scale-105 transition-transform duration-300 shadow-lg">
            View All Projects
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue'

const threeContainer = ref(null)
const sectionTitle = ref(null)
const sectionSubtitle = ref(null)
const project1 = ref(null)
const project2 = ref(null)
const project3 = ref(null)
const project4 = ref(null)
const project5 = ref(null)
const project6 = ref(null)
const project3d1 = ref(null)
const project3d2 = ref(null)
const project3d3 = ref(null)
const project3d4 = ref(null)
const project3d5 = ref(null)
const project3d6 = ref(null)
const viewAllButton = ref(null)

const categories = ['All', 'Web Development', 'Mobile Development', 'AI & Machine Learning', 'Cloud Solutions', 'Cybersecurity']
const activeCategory = ref('All')

let backgroundScene, backgroundCamera, backgroundRenderer, backgroundAnimationId

const initBackgroundThreeJS = () => {
  if (!window.THREE || !threeContainer.value) return

  backgroundScene = new THREE.Scene()
  backgroundCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
  backgroundRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  
  backgroundRenderer.setSize(window.innerWidth, window.innerHeight)
  backgroundRenderer.setClearColor(0x000000, 0)
  threeContainer.value.appendChild(backgroundRenderer.domElement)
  
  // Create floating geometric shapes
  const shapes = []
  for (let i = 0; i < 20; i++) {
    const geometry = new THREE.OctahedronGeometry(0.2, 0)
    const material = new THREE.MeshLambertMaterial({
      color: new THREE.Color().setHSL(Math.random(), 0.7, 0.6),
      transparent: true,
      opacity: 0.4
    })
    
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.x = (Math.random() - 0.5) * 20
    mesh.position.y = (Math.random() - 0.5) * 20
    mesh.position.z = (Math.random() - 0.5) * 10
    
    shapes.push(mesh)
    backgroundScene.add(mesh)
  }
  
  // Add lighting
  const ambientLight = new THREE.AmbientLight(0x404040, 0.6)
  backgroundScene.add(ambientLight)
  
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
  directionalLight.position.set(1, 1, 1)
  backgroundScene.add(directionalLight)
  
  backgroundCamera.position.z = 5
  
  // Animation loop
  const animate = () => {
    backgroundAnimationId = requestAnimationFrame(animate)
    
    shapes.forEach((shape, index) => {
      shape.rotation.x += 0.01
      shape.rotation.y += 0.01
      shape.position.y += Math.sin(Date.now() * 0.001 + index) * 0.001
    })
    
    backgroundRenderer.render(backgroundScene, backgroundCamera)
  }
  
  animate()
}

const initProject3D = (container, color1, color2) => {
  if (!window.THREE || !container) return

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000)
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  
  renderer.setSize(container.offsetWidth, container.offsetHeight)
  renderer.setClearColor(0x000000, 0)
  container.appendChild(renderer.domElement)
  
  // Create 3D elements
  const geometry = new THREE.TorusGeometry(0.5, 0.2, 16, 100)
  const material = new THREE.MeshLambertMaterial({
    color: new THREE.Color().setHex(color1),
    transparent: true,
    opacity: 0.8
  })
  
  const torus = new THREE.Mesh(geometry, material)
  scene.add(torus)
  
  // Add particles
  const particleGeometry = new THREE.BufferGeometry()
  const particleCount = 50
  const positions = new Float32Array(particleCount * 3)
  
  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 2
  }
  
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  
  const particleMaterial = new THREE.PointsMaterial({
    color: new THREE.Color().setHex(color2),
    size: 0.02,
    transparent: true,
    opacity: 0.6
  })
  
  const particles = new THREE.Points(particleGeometry, particleMaterial)
  scene.add(particles)
  
  // Add lighting
  const ambientLight = new THREE.AmbientLight(0x404040, 0.6)
  scene.add(ambientLight)
  
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
  directionalLight.position.set(1, 1, 1)
  scene.add(directionalLight)
  
  camera.position.z = 3
  
  // Animation loop
  const animate = () => {
    requestAnimationFrame(animate)
    
    torus.rotation.x += 0.01
    torus.rotation.y += 0.01
    particles.rotation.x += 0.005
    particles.rotation.y += 0.005
    
    renderer.render(scene, camera)
  }
  
  animate()
}

const filterProjects = (category) => {
  activeCategory.value = category
  
  // Animate project cards based on filter
  const projects = [project1, project2, project3, project4, project5, project6]
  
  projects.forEach((projectRef, index) => {
    if (projectRef.value) {
      const projectElement = projectRef.value
      const projectCategory = projectElement.getAttribute('data-category')
      
      if (category === 'All' || projectCategory === category) {
        projectElement.style.display = 'block'
        projectElement.style.animation = 'fadeInUp 0.5s ease-out'
      } else {
        projectElement.style.animation = 'fadeOut 0.3s ease-out'
        setTimeout(() => {
          projectElement.style.display = 'none'
        }, 300)
      }
    }
  })
}

const handleProjectHover = (event, projectNumber) => {
  // Add 3D tilt effect
  const rect = event.currentTarget.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  
  const centerX = rect.width / 2
  const centerY = rect.height / 2
  
  const rotateX = (y - centerY) / 20
  const rotateY = (centerX - x) / 20
  
  event.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`
}

const handleProjectLeave = (event, projectNumber) => {
  event.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
}

const animateElements = () => {
  const elements = [
    { ref: sectionTitle, delay: 0 },
    { ref: sectionSubtitle, delay: 200 },
    { ref: project1, delay: 400 },
    { ref: project2, delay: 500 },
    { ref: project3, delay: 600 },
    { ref: project4, delay: 700 },
    { ref: project5, delay: 800 },
    { ref: project6, delay: 900 },
    { ref: viewAllButton, delay: 1200 }
  ]

  elements.forEach(({ ref: elementRef, delay }) => {
    if (elementRef.value) {
      setTimeout(() => {
        elementRef.value.style.transition = 'all 0.8s ease-out'
        elementRef.value.style.opacity = '1'
        elementRef.value.style.transform = 'translateY(0)'
      }, delay)
    }
  })
}

const handleResize = () => {
  if (backgroundCamera && backgroundRenderer) {
    backgroundCamera.aspect = window.innerWidth / window.innerHeight
    backgroundCamera.updateProjectionMatrix()
    backgroundRenderer.setSize(window.innerWidth, window.innerHeight)
  }
}

onMounted(() => {
  // Wait for Three.js to load
  const checkThreeJS = () => {
    if (window.THREE) {
      initBackgroundThreeJS()
      
      // Initialize project 3D elements
      setTimeout(() => {
        if (project3d1.value) initProject3D(project3d1.value, 0x00ffff, 0x0080ff)
        if (project3d2.value) initProject3D(project3d2.value, 0xff00ff, 0xff0080)
        if (project3d3.value) initProject3D(project3d3.value, 0x00ff00, 0x80ff00)
        if (project3d4.value) initProject3D(project3d4.value, 0xff8000, 0xff4000)
        if (project3d5.value) initProject3D(project3d5.value, 0xffff00, 0xff8000)
        if (project3d6.value) initProject3D(project3d6.value, 0xff0000, 0xff0080)
      }, 500)
    } else {
      setTimeout(checkThreeJS, 100)
    }
  }
  
  setTimeout(() => {
    animateElements()
    checkThreeJS()
  }, 500)
  
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (backgroundAnimationId) {
    cancelAnimationFrame(backgroundAnimationId)
  }
  if (backgroundRenderer && threeContainer.value) {
    threeContainer.value.removeChild(backgroundRenderer.domElement)
  }
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@100;200;300;400;500;600;700&display=swap');

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.8;
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeOut {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(-30px);
  }
}

/* Glass morphism effect */
.backdrop-blur-md {
  backdrop-filter: blur(12px);
}

/* Smooth transitions */
* {
  transition: all 0.3s ease;
}
</style>
