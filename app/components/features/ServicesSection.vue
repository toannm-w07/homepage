<template>
  <section class="py-20 relative overflow-hidden">
    <!-- Background 3D Particles -->
    <div ref="particlesContainer" class="absolute inset-0 opacity-30"></div>
    
    <!-- Floating Background Elements -->
    <div class="absolute inset-0 pointer-events-none">
      <div 
        v-for="n in 15" 
        :key="n"
        class="absolute opacity-20"
        :style="{
          left: Math.random() * 100 + '%',
          top: Math.random() * 100 + '%',
          animationDelay: Math.random() * 3 + 's'
        }"
      >
        <div 
          class="w-8 h-8 border border-cyan-400 rounded-full animate-ping"
          :style="{ animationDuration: (2 + Math.random() * 2) + 's' }"
        ></div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 
          ref="sectionTitle"
          class="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 mb-6 opacity-0 transform translate-y-10"
          style="font-family: 'Josefin Sans', sans-serif;"
        >
          Our Services
        </h2>
        <p 
          ref="sectionSubtitle"
          class="text-xl text-gray-300 max-w-3xl mx-auto opacity-0 transform translate-y-10"
        >
          Comprehensive technology solutions designed to accelerate your business growth and digital transformation.
        </p>
      </div>

      <!-- Services Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Service Card 1 -->
        <div 
          ref="service1"
          class="group relative opacity-0 transform translate-y-10"
          @mouseenter="handleCardHover($event, 1)"
          @mouseleave="handleCardLeave($event, 1)"
        >
          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-500 h-full">
            <div class="relative mb-6">
              <div class="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                </svg>
              </div>
              <div 
                ref="card3d1"
                class="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300"
              ></div>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4">Web Development</h3>
            <p class="text-gray-300 mb-6 leading-relaxed">
              Modern, responsive websites and web applications built with cutting-edge technologies for optimal performance and user experience.
            </p>
            <ul class="space-y-2 text-gray-400">
              <li class="flex items-center">
                <svg class="w-4 h-4 text-cyan-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                React, Vue, Angular
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 text-cyan-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Node.js, Python, PHP
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 text-cyan-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Responsive Design
              </li>
            </ul>
            <div class="mt-6 pt-6 border-t border-white/20">
              <button class="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>

        <!-- Service Card 2 -->
        <div 
          ref="service2"
          class="group relative opacity-0 transform translate-y-10"
          @mouseenter="handleCardHover($event, 2)"
          @mouseleave="handleCardLeave($event, 2)"
        >
          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-500 h-full">
            <div class="relative mb-6">
              <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                </svg>
              </div>
              <div 
                ref="card3d2"
                class="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300"
              ></div>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4">Mobile Development</h3>
            <p class="text-gray-300 mb-6 leading-relaxed">
              Native and cross-platform mobile applications that deliver exceptional user experiences across iOS and Android devices.
            </p>
            <ul class="space-y-2 text-gray-400">
              <li class="flex items-center">
                <svg class="w-4 h-4 text-purple-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                React Native, Flutter
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 text-purple-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Swift, Kotlin
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 text-purple-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Cross-Platform
              </li>
            </ul>
            <div class="mt-6 pt-6 border-t border-white/20">
              <button class="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>

        <!-- Service Card 3 -->
        <div 
          ref="service3"
          class="group relative opacity-0 transform translate-y-10"
          @mouseenter="handleCardHover($event, 3)"
          @mouseleave="handleCardLeave($event, 3)"
        >
          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-500 h-full">
            <div class="relative mb-6">
              <div class="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path>
                </svg>
              </div>
              <div 
                ref="card3d3"
                class="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300"
              ></div>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4">Cloud Solutions</h3>
            <p class="text-gray-300 mb-6 leading-relaxed">
              Scalable cloud infrastructure and services that ensure your applications are secure, reliable, and performant.
            </p>
            <ul class="space-y-2 text-gray-400">
              <li class="flex items-center">
                <svg class="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                AWS, Azure, GCP
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Docker, Kubernetes
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                DevOps & CI/CD
              </li>
            </ul>
            <div class="mt-6 pt-6 border-t border-white/20">
              <button class="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>

        <!-- Service Card 4 -->
        <div 
          ref="service4"
          class="group relative opacity-0 transform translate-y-10"
          @mouseenter="handleCardHover($event, 4)"
          @mouseleave="handleCardLeave($event, 4)"
        >
          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-500 h-full">
            <div class="relative mb-6">
              <div class="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                </svg>
              </div>
              <div 
                ref="card3d4"
                class="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300"
              ></div>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4">AI & Machine Learning</h3>
            <p class="text-gray-300 mb-6 leading-relaxed">
              Intelligent solutions powered by artificial intelligence and machine learning to automate processes and gain insights.
            </p>
            <ul class="space-y-2 text-gray-400">
              <li class="flex items-center">
                <svg class="w-4 h-4 text-orange-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                TensorFlow, PyTorch
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 text-orange-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Python, R
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 text-orange-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Data Analytics
              </li>
            </ul>
            <div class="mt-6 pt-6 border-t border-white/20">
              <button class="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>

        <!-- Service Card 5 -->
        <div 
          ref="service5"
          class="group relative opacity-0 transform translate-y-10"
          @mouseenter="handleCardHover($event, 5)"
          @mouseleave="handleCardLeave($event, 5)"
        >
          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-500 h-full">
            <div class="relative mb-6">
              <div class="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <div 
                ref="card3d5"
                class="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300"
              ></div>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4">Digital Marketing</h3>
            <p class="text-gray-300 mb-6 leading-relaxed">
              Strategic digital marketing campaigns that drive engagement, increase brand visibility, and generate qualified leads.
            </p>
            <ul class="space-y-2 text-gray-400">
              <li class="flex items-center">
                <svg class="w-4 h-4 text-yellow-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                SEO & SEM
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 text-yellow-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Social Media
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 text-yellow-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Content Strategy
              </li>
            </ul>
            <div class="mt-6 pt-6 border-t border-white/20">
              <button class="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>

        <!-- Service Card 6 -->
        <div 
          ref="service6"
          class="group relative opacity-0 transform translate-y-10"
          @mouseenter="handleCardHover($event, 6)"
          @mouseleave="handleCardLeave($event, 6)"
        >
          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-500 h-full">
            <div class="relative mb-6">
              <div class="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <div 
                ref="card3d6"
                class="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300"
              ></div>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4">Cybersecurity</h3>
            <p class="text-gray-300 mb-6 leading-relaxed">
              Comprehensive security solutions to protect your digital assets and ensure compliance with industry standards.
            </p>
            <ul class="space-y-2 text-gray-400">
              <li class="flex items-center">
                <svg class="w-4 h-4 text-indigo-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Security Audits
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 text-indigo-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Penetration Testing
              </li>
              <li class="flex items-center">
                <svg class="w-4 h-4 text-indigo-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                </svg>
                Compliance
              </li>
            </ul>
            <div class="mt-6 pt-6 border-t border-white/20">
              <button class="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition-transform duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA Section -->
      <div class="text-center mt-16">
        <div 
          ref="ctaSection"
          class="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-md rounded-2xl p-8 border border-white/20 opacity-0 transform translate-y-10"
        >
          <h3 class="text-3xl font-bold text-white mb-4">Ready to Transform Your Business?</h3>
          <p class="text-gray-300 mb-6">Let's discuss how our services can help you achieve your goals.</p>
          <button class="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:scale-105 transition-transform duration-300 shadow-lg">
            Get Free Consultation
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const particlesContainer = ref(null)
const sectionTitle = ref(null)
const sectionSubtitle = ref(null)
const service1 = ref(null)
const service2 = ref(null)
const service3 = ref(null)
const service4 = ref(null)
const service5 = ref(null)
const service6 = ref(null)
const card3d1 = ref(null)
const card3d2 = ref(null)
const card3d3 = ref(null)
const card3d4 = ref(null)
const card3d5 = ref(null)
const card3d6 = ref(null)
const ctaSection = ref(null)

let particlesScene, particlesCamera, particlesRenderer, particles, animationId

const initParticles = () => {
  if (!window.THREE || !particlesContainer.value) return

  particlesScene = new THREE.Scene()
  particlesCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
  particlesRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  
  particlesRenderer.setSize(window.innerWidth, window.innerHeight)
  particlesRenderer.setClearColor(0x000000, 0)
  particlesContainer.value.appendChild(particlesRenderer.domElement)
  
  // Create particle system
  const particleCount = 100
  const geometry = new THREE.BufferGeometry()
  const positions = new Float32Array(particleCount * 3)
  
  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 100
  }
  
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  
  const material = new THREE.PointsMaterial({
    color: 0x00ffff,
    size: 0.1,
    transparent: true,
    opacity: 0.6
  })
  
  particles = new THREE.Points(geometry, material)
  particlesScene.add(particles)
  
  particlesCamera.position.z = 5
  
  // Animation loop
  const animate = () => {
    animationId = requestAnimationFrame(animate)
    
    particles.rotation.x += 0.001
    particles.rotation.y += 0.002
    
    particlesRenderer.render(particlesScene, particlesCamera)
  }
  
  animate()
}

const handleCardHover = (event, cardNumber) => {
  const card3dRef = eval(`card3d${cardNumber}`)
  if (card3dRef.value) {
    card3dRef.value.style.opacity = '0.1'
    card3dRef.value.style.background = 'linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))'
  }
  
  // Add 3D tilt effect
  const rect = event.currentTarget.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  
  const centerX = rect.width / 2
  const centerY = rect.height / 2
  
  const rotateX = (y - centerY) / 10
  const rotateY = (centerX - x) / 10
  
  event.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`
}

const handleCardLeave = (event, cardNumber) => {
  const card3dRef = eval(`card3d${cardNumber}`)
  if (card3dRef.value) {
    card3dRef.value.style.opacity = '0'
  }
  
  event.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)'
}

const animateElements = () => {
  const elements = [
    { ref: sectionTitle, delay: 0 },
    { ref: sectionSubtitle, delay: 200 },
    { ref: service1, delay: 400 },
    { ref: service2, delay: 500 },
    { ref: service3, delay: 600 },
    { ref: service4, delay: 700 },
    { ref: service5, delay: 800 },
    { ref: service6, delay: 900 },
    { ref: ctaSection, delay: 1200 }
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
  if (particlesCamera && particlesRenderer) {
    particlesCamera.aspect = window.innerWidth / window.innerHeight
    particlesCamera.updateProjectionMatrix()
    particlesRenderer.setSize(window.innerWidth, window.innerHeight)
  }
}

onMounted(() => {
  // Wait for Three.js to load
  const checkThreeJS = () => {
    if (window.THREE) {
      initParticles()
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
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  if (particlesRenderer && particlesContainer.value) {
    particlesContainer.value.removeChild(particlesRenderer.domElement)
  }
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@100;200;300;400;500;600;700&display=swap');

.animate-ping {
  animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes ping {
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}

/* Custom hover effects */
.group:hover .group-hover\:scale-110 {
  transform: scale(1.1);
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
