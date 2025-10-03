# 🌊 3D Animated Wave Banner Component

A high-performance, GPU-optimized 3D animated wave banner built with Three.js for Nuxt 3 applications.

## ✨ Features

- **GPU-Friendly Instanced Particles**: Uses BufferGeometry with instanced rendering for optimal performance
- **Fluid Sine-Wave Animation**: Multiple layered sine waves create realistic fluid movement
- **Neon Gradient Colors**: Purple → Blue → Green gradient with additive blending for glow effects
- **Custom Shader Materials**: Vertex and fragment shaders for advanced visual effects
- **Performance Optimized**: Maintains 60fps with 6,000+ particles
- **Automatic Cleanup**: Proper memory management with component unmount cleanup
- **Responsive Design**: Adapts to different screen sizes
- **Accessibility**: Reduced motion support and ARIA labels

## 🎯 Technical Specifications

### Performance
- **Particle Count**: 6,000 particles (100 × 60 grid)
- **Target FPS**: 60fps
- **Memory Management**: Automatic cleanup on unmount
- **GPU Optimization**: Instanced rendering with custom shaders

### Animation
- **Wave Layers**: 3 overlapping sine waves for fluid motion
- **Wave Speed**: Configurable animation speed
- **Wave Amplitude**: Adjustable wave height
- **Camera Movement**: Subtle camera rotation for depth

### Visual Effects
- **Color Gradient**: Purple → Blue → Green → Pink
- **Glow Effects**: Additive blending with custom fragment shader
- **Distance Fading**: Particles fade based on distance from camera
- **Size Variation**: Random particle sizes for natural look

## 🚀 Usage

### Basic Implementation

```vue
<template>
  <div class="banner-container">
    <WaveBanner />
  </div>
</template>

<script setup>
import WaveBanner from '@/components/features/WaveBanner.vue'
</script>
```

### With Content Overlay

```vue
<template>
  <div class="relative h-screen">
    <WaveBanner />
    
    <!-- Content overlay -->
    <div class="absolute inset-0 z-10 flex items-center justify-center">
      <div class="text-center text-white">
        <h1 class="text-6xl font-bold">Your Content Here</h1>
      </div>
    </div>
  </div>
</template>
```

## ⚙️ Configuration

The component uses a configuration object for easy customization:

```javascript
const WAVE_CONFIG = {
  // Grid dimensions
  gridWidth: 100,        // Number of particles horizontally
  gridHeight: 60,        // Number of particles vertically
  
  // Wave properties
  waveSpeed: 0.02,       // Animation speed
  waveAmplitude: 8,      // Wave height
  waveFrequency: 0.1,    // Wave frequency
  
  // Particle properties
  particleSize: 0.8,     // Base particle size
  particleSpacing: 1.5,  // Distance between particles
  
  // Colors (hex values)
  colors: {
    purple: 0x8b5cf6,
    blue: 0x06b6d4,
    green: 0x10b981,
    pink: 0xec4899
  }
}
```

## 🎨 Customization

### Color Scheme
Modify the `colors` object in the configuration to change the gradient:

```javascript
colors: {
  purple: 0x8b5cf6,  // Purple
  blue: 0x06b6d4,    // Cyan
  green: 0x10b981,   // Emerald
  pink: 0xec4899     // Pink
}
```

### Wave Animation
Adjust wave parameters for different effects:

```javascript
waveSpeed: 0.02,      // Slower = 0.01, Faster = 0.05
waveAmplitude: 8,     // Lower = 4, Higher = 12
waveFrequency: 0.1,   // Lower = 0.05, Higher = 0.2
```

### Performance Tuning
Reduce particle count for lower-end devices:

```javascript
gridWidth: 50,        // Half the particles
gridHeight: 30,       // Half the particles
```

## 🔧 Development Features

### Performance Monitoring
The component includes built-in performance monitoring:

- **FPS Counter**: Real-time frame rate display
- **Particle Count**: Shows total number of particles
- **Development Stats**: Only visible in development mode

### Debug Controls
Access debug information by setting `showStats` to `true`:

```vue
<WaveBanner :showStats="true" />
```

## 📱 Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **WebGL Support**: Required for 3D rendering
- **Mobile Devices**: Optimized for touch devices
- **Fallback**: Graceful degradation for unsupported browsers

## 🎯 Performance Tips

1. **Monitor FPS**: Use the built-in FPS counter to ensure smooth performance
2. **Adjust Particle Count**: Reduce particles on lower-end devices
3. **Limit Pixel Ratio**: Automatically capped at 2x for performance
4. **Memory Management**: Component automatically cleans up on unmount

## 🔍 Troubleshooting

### Common Issues

**Low FPS Performance**
- Reduce `gridWidth` and `gridHeight` values
- Check if other components are consuming GPU resources
- Ensure hardware acceleration is enabled

**Particles Not Visible**
- Verify Three.js CDN is loaded
- Check browser WebGL support
- Ensure component has proper dimensions

**Memory Leaks**
- Verify component is properly unmounting
- Check for multiple instances without cleanup

### Debug Mode
Enable development stats to monitor performance:

```vue
<WaveBanner :showStats="true" />
```

## 📄 File Structure

```
app/components/features/
├── WaveBanner.vue          # Main component
└── ...

app/pages/
├── wave-demo.vue          # Demo page
└── ...
```

## 🌟 Demo

Visit `/wave-demo` to see the component in action with:
- Full-screen wave animation
- Performance statistics
- Interactive controls
- Technical documentation overlay

## 📝 License

This component is part of the WTech homepage project and follows the same licensing terms.
