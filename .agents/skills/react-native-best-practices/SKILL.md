---
name: react-native-best-practices
description: Use this skill to apply Callstack's expert React Native optimization guidelines covering 60fps performance, Time to Interactive (TTI), bundle size reduction, memory leak prevention, and native engine tuning.
---

# React Native Best Practices — Callstack Optimization Guide

This skill implements Callstack’s industry-standard performance and architecture guidelines from *The Ultimate Guide to React Native Optimization*.

---

## 1. Measurement-First Methodology

Never optimize blindly. Always measure before and after applying optimizations:
1. **Frame Rate & Drops (FPS):** Inspect JS Thread FPS vs UI Thread FPS using React Native DevTools or Flashlight.
2. **Startup Time (TTI):** Profile native initialization, bundle evaluation, and first paint times.
3. **Memory & Leaks:** Monitor memory usage across navigation push/pop cycles.
4. **Bundle Composition:** Analyze production bundle with `react-native-bundle-visualizer`.

---

## 2. JavaScript & React Runtime (FPS & Jank)

### Eliminate Thread Blocking:
- **JS Thread:** Responsible for business logic, React reconciler, and API responses. If JS thread drops below 60fps, touch inputs become sluggish.
- **UI Thread:** Responsible for native layout and animations. Keep animations on UI thread using Reanimated.

### Proper Memoization:
- Use `React.memo`, `useMemo`, and `useCallback` deliberately where the cost of component re-rendering exceeds the cost of shallow comparison.
- Avoid passing new object/array literals or inline arrow functions into memoized child components.

---

## 3. Startup Time (Time to Interactive - TTI)

1. **Hermes Engine:**
   - Always verify that Hermes is enabled in `app.json` (enabled by default in modern Expo SDKs):
     ```json
     { "expo": { "jsEngine": "hermes" } }
     ```
   - Hermes precompiles JavaScript into bytecode at build time, drastically eliminating JS parsing time on device startup.
2. **Deferred Initialization:**
   - Do not load heavy third-party SDKs (analytics, crash reporting, ads) synchronously during app bootstrap. Defer non-critical SDK initialization after first frame render.

---

## 4. Memory Management & Leak Prevention

Common sources of mobile memory leaks:
1. **Uncleaned Timers / Listeners:** Always clear intervals, timeouts, and event listeners in cleanup functions:
   ```tsx
   useEffect(() => {
     const sub = AppState.addEventListener('change', handleAppStateChange);
     return () => sub.remove();
   }, []);
   ```
2. **Image Caching Bounds:**
   - Unbounded in-memory image caches cause Out-Of-Memory (OOM) crashes on low-RAM devices.
   - Use `expo-image` with explicit downsampling or thumbnail sizing.
3. **Retained Navigation Stacks:**
   - Ensure unneeded screens in large stacks are popped or replaced (`router.replace`) rather than continuously pushed.

---

## 5. Android & iOS Platform Tuning

1. **Android 16KB Page Alignment:**
   - Ensure all native libraries and NDK dependencies are compatible with Android 15's 16KB memory page size.
2. **TurboModules & New Architecture:**
   - Align project configurations with the New Architecture (Fabric renderer and TurboModule system) for direct synchronous C++ bindings without JSON bridge serialization.
3. **R8 / ProGuard Shrinking:**
   - Enable code shrinking and resource optimization in Android release builds to prune unused native classes.
