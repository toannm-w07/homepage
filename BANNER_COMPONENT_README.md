# 🎯 Banner Component with Three.js Wave Animation

A high-performance, reusable Banner component featuring GPU-optimized Three.js wave animation using PointsMaterial and BufferGeometry.

## ✨ Features

- **GPU-Friendly Rendering**: Uses PointsMaterial with BufferGeometry for optimal performance
- **Sine-Wave Animation**: Multiple layered sine waves create realistic fluid motion
- **Neon Gradient Colors**: Purple → Blue → Green gradient with customizable colors
- **RequestAnimationFrame**: Smooth 60fps animation with performance monitoring
- **Memory Management**: Comprehensive cleanup to prevent memory leaks
- **Configurable Parameters**: Customizable wave properties and grid dimensions
- **Slot-Based Content**: Flexible content overlay using Vue slots
- **Responsive Design**: Adapts to different screen sizes automatically

## 🎯 Technical Specifications

### Performance
- **Point Count**: 6,000 points (100 × 60 grid by default)
- **Target FPS**: 60fps with performance monitoring
- **GPU Optimization**: PointsMaterial with instanced rendering
- **Memory Management**: Automatic cleanup on component unmount

### Animation System
- **Wave Layers**: 4 overlapping sine waves for complex fluid motion
- **Real-time Updates**: Position attributes updated via requestAnimationFrame
- **Camera Movement**: Subtle camera animation for dynamic depth
- **Time-based Animation**: Smooth, continuous wave progression

### Visual Effects
- **Color Gradient**: Smooth transitions between neon colors
- **Point Sizing**: Variable particle sizes for visual interest
- **Atmospheric Lighting**: Colored point lights for depth
- **Fog Effects**: Optional scene fog for atmospheric depth

## 🚀 Usage

### Basic Implementation

```vue
<template>
  <div class="banner-container">
    <Banner />
  </div>
</template>

<script setup>
import Banner from '@/components/features/Banner.vue'
</script>
```

### With Content Overlay

```vue
<template>
  <div class="relative h-screen">
    <Banner>
      <!-- Your content here -->
      <div class="flex items-center justify-center h-full">
        <div class="text-center text-white">
          <h1 class="text-6xl font-bold">Your Title</h1>
          <p class="text-xl">Your subtitle</p>
        </div>
      </div>
    </Banner>
  </div>
</template>
```

### With Custom Configuration

```vue
<template>
  <Banner 
    :gridWidth="120"
    :gridHeight="80"
    :waveSpeed="0.03"
    :waveAmplitude="10"
    :showStats="true"
  >
    <!-- Content -->
  </Banner>
</template>
```

## ⚙️ Props Configuration

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `gridWidth` | Number | 100 | Number of points horizontally |
| `gridHeight` | Number | 60 | Number of points vertically |
| `waveSpeed` | Number | 0.02 | Animation speed multiplier |
| `waveAmplitude` | Number | 8 | Maximum wave height |
| `waveFrequency` | Number | 0.1 | Wave frequency multiplier |
| `particleSize` | Number | 0.8 | Base particle size |
| `particleSpacing` | Number | 1.5 | Distance between particles |
| `showStats` | Boolean | false | Show performance statistics |
| `enableFog` | Boolean | true | Enable scene fog effects |
| `colors` | Object | See below | Color configuration object |

### Colors Configuration

```javascript
colors: {
  purple: 0x8b5cf6,  // Purple
  blue: 0x06b6d4,    // Cyan
  green: 0x10b981,   // Emerald
  pink: 0xec4899     // Pink
}
```

## 🎨 Customization Examples

### High-Performance Setup (Lower-End Devices)

```vue
<Banner 
  :gridWidth="50"
  :gridHeight="30"
  :waveSpeed="0.01"
  :waveAmplitude="5"
/>
```

### High-Quality Setup (High-End Devices)

```vue
<Banner 
  :gridWidth="150"
  :gridHeight="100"
  :waveSpeed="0.03"
  :waveAmplitude="12"
  :particleSize="1.2"
/>
```

### Custom Color Scheme

```vue
<Banner 
  :colors="{
    purple: 0xff6b6b,
    blue: 0x4ecdc4,
    green: 0x45b7d1,
    pink: 0xf9ca24
  }"
/>
```

## 🔧 Performance Optimization

### Built-in Optimizations
- **Pixel Ratio Capping**: Automatically capped at 2x for performance
- **GPU Instancing**: Uses PointsMaterial for efficient rendering
- **Buffer Updates**: Only updates necessary geometry attributes
- **Frame Rate Monitoring**: Real-time FPS tracking

### Performance Monitoring

Enable performance stats to monitor performance:

```vue
<Banner :showStats="true" />
```

This displays:
- **FPS**: Current frame rate
- **Points**: Total number of particles
- **Time**: Animation time in seconds

### Performance Tips

1. **Monitor FPS**: Use `showStats` to ensure smooth performance
2. **Adjust Grid Size**: Reduce `gridWidth` and `gridHeight` for lower-end devices
3. **Limit Particle Size**: Smaller `particleSize` values improve performance
4. **Optimize Wave Speed**: Lower `waveSpeed` values reduce CPU usage

## 🧹 Memory Management

The component includes comprehensive cleanup to prevent memory leaks:

### Automatic Cleanup
- **Animation Loop**: Cancels requestAnimationFrame on unmount
- **Renderer**: Removes canvas from DOM and disposes renderer
- **Geometries**: Disposes all BufferGeometry objects
- **Materials**: Disposes all PointsMaterial objects
- **Scene**: Clears and disposes scene objects
- **Event Listeners**: Removes resize event listeners

### Manual Cleanup
The component automatically handles cleanup, but you can force cleanup by unmounting:

```vue
<script setup>
import { ref } from 'vue'

const bannerRef = ref(null)

const forceCleanup = () => {
  bannerRef.value = null // This will trigger unmount and cleanup
}
</script>
```

## 📱 Browser Support

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **WebGL Support**: Required for 3D rendering
- **Mobile Devices**: Optimized for touch devices with reduced motion support
- **Fallback**: Graceful degradation for unsupported browsers

## 🎯 Animation Details

### Wave Pattern
The animation uses 4 overlapping sine waves:

1. **Primary Wave**: Main wave pattern with highest amplitude
2. **Secondary Wave**: Adds complexity with different frequency
3. **Tertiary Wave**: Creates surface detail
4. **Quaternary Wave**: Adds subtle variation

### Color Gradient
Colors are interpolated based on X position:
- **0-25%**: Purple to Purple-Blue
- **25-50%**: Purple-Blue to Blue
- **50-75%**: Blue to Blue-Green
- **75-100%**: Blue-Green to Green

### Camera Movement
Subtle camera animation creates depth:
- **X Movement**: Sine wave oscillation
- **Z Movement**: Cosine wave oscillation
- **Look Target**: Always focuses on center (0, 0, 0)

## 🔍 Troubleshooting

### Common Issues

**Low FPS Performance**
- Reduce `gridWidth` and `gridHeight`
- Lower `particleSize` values
- Decrease `waveSpeed`
- Check for other GPU-intensive processes

**Particles Not Visible**
- Verify Three.js CDN is loaded
- Check browser WebGL support
- Ensure component has proper dimensions
- Check console for WebGL errors

**Memory Issues**
- Verify component is properly unmounting
- Check for multiple instances without cleanup
- Monitor browser memory usage

### Debug Mode
Enable performance stats for debugging:

```vue
<Banner :showStats="true" />
```

## 📄 File Structure

```
app/components/features/
├── Banner.vue              # Main Banner component
└── ...

app/pages/
├── banner-demo.vue         # Demo page
└── ...
```

## 🌟 Demo

Visit `/banner-demo` to see the component in action with:
- Live performance statistics
- Interactive wave controls
- Technical documentation overlay
- Real-time parameter adjustment

## 📝 License

This component is part of the WTech homepage project and follows the same licensing terms.

## 🔄 Updates

- **v1.0.0**: Initial release with basic wave animation
- **v1.1.0**: Added performance monitoring and cleanup
- **v1.2.0**: Added configurable parameters and color customization
- **v1.3.0**: Added slot-based content overlay system
