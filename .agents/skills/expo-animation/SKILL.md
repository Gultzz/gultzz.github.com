---
name: expo-animation
description: Use this skill when implementing animations, transitions, gestures, and physics-driven micro-interactions in React Native and Expo using Reanimated, Gesture Handler, and Expo Router.
---

# Expo Animation — Motion & Gesture Guidelines

This skill provides guidelines and patterns for building fluid, 60fps/120fps animations and gesture-driven interactions in Expo and React Native applications.

---

## 1. Core Principles

1. **Always Animate on the UI Thread (Worklets):**
   - Never execute animation calculations on the JavaScript thread.
   - Use `react-native-reanimated` (v3+) shared values (`useSharedValue`) and animated styles (`useAnimatedStyle`).
   - Prefix worklet functions with `'worklet'` when extracting helper logic executed on the UI thread.

2. **Springs over Timings for User Interactions:**
   - For gestures, sheet drags, touches, and interactive elements, use `withSpring` to feel physically responsive:
     ```typescript
     offset.value = withSpring(target, {
       damping: 15,
       stiffness: 150,
       mass: 0.8,
     });
     ```
   - Reserve `withTiming` strictly for non-interactive state changes (e.g., opacity fades, looping spinners, progress bars).

3. **Restricted Animatable Properties:**
   - Prioritize hardware-accelerated transforms and opacity:
     - `transform: [{ translateX }, { translateY }, { scale }, { rotate }]`
     - `opacity`
   - Avoid animating layout triggers (`width`, `height`, `margin`, `top`, `left`, `padding`) unless using Reanimated layout transitions (`Layout.springify()`).

---

## 2. Gesture Handling with `react-native-gesture-handler`

Always use modern Gesture Handler v2 API (`GestureDetector` + `Gesture` objects):

```tsx
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

export function DraggableCard() {
  const translationX = useSharedValue(0);
  const translationY = useSharedValue(0);
  const prevTranslationX = useSharedValue(0);
  const prevTranslationY = useSharedValue(0);

  const triggerHaptic = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const panGesture = Gesture.Pan()
    .onStart(() => {
      prevTranslationX.value = translationX.value;
      prevTranslationY.value = translationY.value;
      runOnJS(triggerHaptic)();
    })
    .onUpdate((event) => {
      translationX.value = prevTranslationX.value + event.translationX;
      translationY.value = prevTranslationY.value + event.translationY;
    })
    .onEnd(() => {
      translationX.value = withSpring(0);
      translationY.value = withSpring(0);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translationX.value },
      { translateY: translationY.value },
    ],
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.card, animatedStyle]} />
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 120,
    height: 120,
    borderRadius: 20,
    backgroundColor: '#007AFF',
  },
});
```

---

## 3. Entering, Exiting & Layout Transitions

Use built-in Reanimated layout transitions for seamless list additions and deletions:

```tsx
import Animated, {
  FadeInDown,
  FadeOutUp,
  LinearTransition,
} from 'react-native-reanimated';

// List item with entrance, exit, and reorder animation
<Animated.View
  entering={FadeInDown.duration(250).springify()}
  exiting={FadeOutUp.duration(200)}
  layout={LinearTransition.springify().damping(14)}
  style={styles.itemContainer}
>
  {/* Content */}
</Animated.View>
```

---

## 4. Haptic Feedback Integration

Integrate `expo-haptics` with micro-interactions:
- **Selection Change:** `Haptics.selectionAsync()`
- **Impacts (Light/Medium/Heavy):** `Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)`
- **Success/Warning/Error:** `Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)`

---

## 5. Anti-Patterns to Avoid

- ❌ **Animating with React State (`useState`):** Never drive animations by setting state in `requestAnimationFrame` or tight loops.
- ❌ **Blocking JS thread in gesture callbacks:** Heavy computations inside `.onUpdate()` must be offloaded using `runOnJS` or deferred via `InteractionManager`.
- ❌ **Mixing Legacy Animated with Reanimated:** Do not import `Animated` from `react-native` alongside `react-native-reanimated`.
