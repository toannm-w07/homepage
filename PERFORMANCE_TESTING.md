# 🧪 Animation Performance Testing Guide

## Quick Start

### 1. View Performance Monitor
Press **`Ctrl + Shift + P`** while on the homepage to toggle the FPS monitor in the bottom-left corner.

You should see:
- **FPS:** Should stay above 55 fps
- **Scroll:** Current scroll percentage
- **Active:** Current section name

---

## Chrome DevTools Testing

### Performance Profiling

1. **Open DevTools** → `F12` or `Cmd+Opt+I` (Mac)
2. **Go to Performance tab**
3. **Click Record** (●)
4. **Scroll through the entire homepage** (top to bottom)
5. **Stop recording**

### What to Look For:

#### ✅ Good Performance:
- **FPS stays around 60** (green line)
- **No red/yellow bars** in the timeline
- **Main thread not heavily blocked**
- **Minimal scripting time** (< 50ms tasks)

#### ❌ Performance Issues:
- **FPS drops below 50**
- **Long yellow bars** (scripting)
- **Red bars** (forced reflow/layout)
- **Excessive garbage collection**

---

## Before vs After Comparison

### Test the Old Version:
```vue
<!-- In app/pages/index.vue, temporarily change: -->
<HighPerformanceScrollAnimations />
<!-- to: -->
<ScrollAnimations />
```

### Record Metrics:

| Test | Old Version | New Version |
|------|-------------|-------------|
| Average FPS | _____ | _____ |
| Lowest FPS | _____ | _____ |
| CPU Usage | _____ % | _____ % |
| Memory Growth | _____ MB | _____ MB |

---

## Mobile Testing

### Using Chrome DevTools Device Emulation:

1. Open **DevTools** → **Device Toolbar** (Cmd+Shift+M)
2. Select device (e.g., iPhone 12, Pixel 5)
3. Enable **CPU throttling** → "4x slowdown"
4. Record Performance profile while scrolling

### Expected Results:
- **Desktop:** 55-60 FPS
- **Mobile (throttled):** 50-55 FPS
- **Mobile (no throttle):** 55-60 FPS

---

## Memory Leak Testing

### Steps:

1. Open **DevTools** → **Memory tab**
2. Take **Heap Snapshot** (before)
3. **Scroll through page** 10 times
4. Take **Heap Snapshot** (after)
5. Compare snapshots

### Expected Results:
- Memory increase should be **< 2 MB**
- No continuous growth on repeated scrolling
- Detached DOM nodes should be minimal

---

## Visual Smoothness Test

### Manual Testing:

1. **Scroll slowly** - animations should be smooth
2. **Scroll quickly** - no jank or stuttering
3. **Hover navigation dots** - tooltips appear smoothly
4. **Move cursor** - trail follows smoothly (desktop only)
5. **Click sections** - smooth scroll to section

### Reduced Motion:

1. Enable reduced motion:
   - **Mac:** System Preferences → Accessibility → Display → Reduce motion
   - **Windows:** Settings → Ease of Access → Display → Show animations
2. Refresh page
3. Animations should be simplified or removed

---

## Network Throttling Test

### Steps:

1. **DevTools** → **Network tab**
2. **Throttling** → Select "Slow 3G"
3. Refresh page
4. Test scrolling while page loads

### Expected Results:
- Animations should still be smooth
- No blocking while assets load
- Progressive enhancement works

---

## Cross-Browser Testing

### Browsers to Test:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile Safari (iOS)
- ✅ Chrome Mobile (Android)

### What to Check:
- Smooth animations across all browsers
- No console errors
- Cursor effects work (desktop)
- Performance consistent

---

## Automated Performance Tests

### Lighthouse Audit:

1. **DevTools** → **Lighthouse tab**
2. **Select Performance**
3. **Click Analyze**

### Target Scores:
- **Performance:** > 90
- **Accessibility:** > 95
- **Best Practices:** > 90

### Key Metrics:
- **FCP (First Contentful Paint):** < 1.8s
- **LCP (Largest Contentful Paint):** < 2.5s
- **TBT (Total Blocking Time):** < 200ms
- **CLS (Cumulative Layout Shift):** < 0.1

---

## Load Testing

### Test Different Scenarios:

#### 1. Fresh Page Load:
```bash
# Clear cache
# Hard refresh: Cmd+Shift+R (Mac) / Ctrl+Shift+R (Windows)
```

#### 2. With Service Worker:
```bash
# Second visit - cached resources
```

#### 3. With Throttling:
- **Fast 3G**
- **Slow 3G**
- **Offline**

---

## Console Monitoring

### Open Console and Check For:

#### ❌ Should NOT See:
- `[Vue warn]` messages
- Memory leak warnings
- Uncaught exceptions
- ScrollTrigger errors

#### ✅ Should See:
- Clean console (no errors)
- GSAP loaded successfully
- ScrollTrigger registered

---

## Performance Metrics Comparison

### Run This in Console:

```javascript
// Measure animation frame time
let frames = 0;
let totalTime = 0;
let lastTime = performance.now();

const measureFPS = () => {
  const now = performance.now();
  const delta = now - lastTime;
  lastTime = now;
  frames++;
  totalTime += delta;
  
  if (frames >= 60) {
    const avgFPS = 1000 / (totalTime / frames);
    console.log(`Average FPS: ${avgFPS.toFixed(2)}`);
    frames = 0;
    totalTime = 0;
  }
  
  requestAnimationFrame(measureFPS);
};

measureFPS();
```

---

## Regression Testing Checklist

After any changes, verify:

- [ ] FPS stays above 55 on desktop
- [ ] FPS stays above 50 on mobile (throttled)
- [ ] No memory leaks (< 2MB growth)
- [ ] Smooth scrolling throughout
- [ ] Cursor effects work (desktop only)
- [ ] Navigation dots highlight correctly
- [ ] Back to top button appears/works
- [ ] Reduced motion respected
- [ ] No console errors
- [ ] Lighthouse score > 90

---

## Known Performance Patterns

### Good Signs:
- 🟢 Consistent 60 FPS
- 🟢 CPU usage < 10%
- 🟢 Memory stable
- 🟢 No layout thrashing
- 🟢 requestAnimationFrame optimized

### Warning Signs:
- 🟡 FPS between 30-50
- 🟡 CPU spikes > 20%
- 🟡 Memory slowly growing
- 🟡 Occasional frame drops

### Critical Issues:
- 🔴 FPS below 30
- 🔴 CPU constantly > 30%
- 🔴 Memory continuously growing
- 🔴 Frequent jank/stuttering
- 🔴 Scroll blocking

---

## Reporting Issues

### If You Find Performance Problems:

1. **Capture Performance Profile:**
   - Record 5-10 seconds
   - Export as JSON
   
2. **Note Environment:**
   - Browser/version
   - OS/version
   - Device specs
   
3. **Describe Issue:**
   - When does it occur?
   - Reproducible steps?
   - Expected vs actual behavior?

---

## Quick Fixes Reference

### If FPS Drops:
```javascript
// Check if cursor effects are causing issues:
// Disable cursor effects temporarily:
const showCursorEffects = computed(() => false)
```

### If Memory Grows:
```javascript
// Verify cleanup is happening:
// Check onUnmounted() is called
// Check ScrollTrigger.killAll() is executed
```

### If Scroll Lags:
```javascript
// Increase throttle value:
const SCROLL_THROTTLE = 32 // From 16 to 32ms
```

---

## Success Criteria

Your homepage performance is **optimized** when:

1. ✅ **FPS:** Consistent 55-60 fps
2. ✅ **CPU:** Under 10% during animations
3. ✅ **Memory:** Stable (< 2MB growth)
4. ✅ **Scroll:** Smooth with < 16ms lag
5. ✅ **Mobile:** 50+ fps on throttled devices
6. ✅ **Lighthouse:** 90+ performance score
7. ✅ **No Errors:** Clean console
8. ✅ **Accessibility:** Reduced motion works

---

**Testing Tools:**
- Chrome DevTools Performance
- Chrome DevTools Memory
- Lighthouse
- Built-in FPS monitor (Ctrl+Shift+P)

**Remember:** Test on **real devices**, not just emulation!
