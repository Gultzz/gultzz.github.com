---
name: vercel-react-native-skills
description: Use this skill to apply Vercel's production-grade performance rules, list optimizations, animation constraints, and architectural guidelines for React Native and Expo.
---

# Vercel React Native Skills — Performance & Architecture Rules

This skill incorporates Vercel Labs' official rules and guidelines for high-performance React Native and Expo mobile applications.

---

## 1. Rule Hierarchy by Priority

Rules are prioritized to address the highest-impact performance bottlenecks first:
- **CRITICAL:** List Performance & Virtualization
- **HIGH:** Animations & Gesture Offloading
- **HIGH:** Screen Transitions & Interaction Timing
- **MEDIUM:** State Management & Component Granularity
- **LOW:** Asset Bundling & Config Plugins

---

## 2. List Performance (CRITICAL)

Unoptimized lists cause major frame drops and memory spikes on low-to-mid-tier devices.

### Rules:
1. **Adopt FlashList for Large Datasets:**
   - Use `@shopify/flash-list` instead of standard `FlatList` when rendering lists over 50 items.
   - Always supply `estimatedItemSize` based on actual layout measurements.
2. **Stable `renderItem` References:**
   - Never define inline arrow functions inside `renderItem` props:
     ```tsx
     // ❌ INCORRECT (new function instance every parent render)
     <FlashList
       renderItem={({ item }) => <UserRow user={item} />}
     />

     // ✅ CORRECT
     const renderItem = useCallback(({ item }: ListRenderItemInfo<User>) => (
       <UserRow user={item} />
     ), []);

     <FlashList renderItem={renderItem} estimatedItemSize={64} />
     ```
3. **Memoize List Items:**
   - Wrap row components with `React.memo` using fine-grained props.
4. **Avoid Inline Style Objects:**
   - Hoist `StyleSheet.create` definitions outside the component scope to avoid allocating new objects during list scroll.

---

## 3. Animations & Gestures (HIGH)

### Rules:
1. **GPU-Accelerated Properties Only:**
   - Restrict animations to `transform` (`translateX`, `translateY`, `scale`, `rotate`) and `opacity`.
   - Never animate `width`, `height`, `left`, `right`, `top`, `bottom`, `margin`, or `padding`.
2. **Native Driver & Worklets:**
   - If using the Animated API: always configure `useNativeDriver: true`.
   - If using Reanimated: execute all logic in worklets running on the UI thread.

---

## 4. Interaction Timing & Transitions (HIGH)

### Rules:
1. **Defer Heavy Work During Transitions:**
   - Screen transitions must maintain 60fps/120fps. Defer data loading or heavy computing until the screen transition completes:
     ```tsx
     import { InteractionManager } from 'react-native';

     useEffect(() => {
       const task = InteractionManager.runAfterInteractions(() => {
         // Expensive computation or non-critical state updates
         initializeHeavyAnalytics();
       });
       return () => task.cancel();
     }, []);
     ```

---

## 5. State Management & Re-renders (MEDIUM)

### Rules:
1. **Localized State:** Keep state as close to the leaf node that needs it as possible. Do not hoist local input state to global contexts.
2. **Selective Context Subscriptions:** Avoid monolithic context objects where any update triggers re-rendering of all consumers. Split into multiple distinct contexts or use lightweight atomic state (Zustand, Jotai).

---

## 6. Checklist for PR Audits

- [ ] All lists with >50 items utilize FlashList with `estimatedItemSize`.
- [ ] No anonymous functions in `renderItem` or `keyExtractor`.
- [ ] No non-GPU properties animated.
- [ ] Safe area insets properly accounted for without hardcoded constants.
- [ ] Images consume `expo-image` with explicit width/height and caching headers.
