---
name: expo-native-ui
description: Use this skill when designing and building native-feeling mobile interfaces in Expo adhering to Apple Human Interface Guidelines (HIG) and Android Material 3.
---

# Expo Native UI — Apple HIG & Material 3 Guidelines

This skill guides the construction of mobile user interfaces that feel truly native on iOS and Android by respecting platform conventions, system typography, continuous curves, and platform effects.

---

## 1. Platform Conventions & Visual Language

### iOS (Apple Human Interface Guidelines)
- **Continuous Curves:** Always use `borderCurve: 'continuous'` on rounded elements:
  ```typescript
  borderRadius: 16,
  borderCurve: 'continuous',
  ```
- **SF Symbols:** Use `expo-symbols` for authentic Apple iconography:
  ```tsx
  import { SymbolView } from 'expo-symbols';
  <SymbolView name="heart.fill" size={24} tintColor="#FF2D55" />
  ```
- **Visual Vibrancy & Blur:** Use `expo-blur` (`BlurView`) for headers, tab bars, and modals instead of static opacity overlays.
- **Insets & Scroll Adjustment:** Set `contentInsetAdjustmentBehavior="automatic"` on scroll views.

### Android (Material 3)
- **Ripple Effect:** Use `android_ripple` on `Pressable` components:
  ```tsx
  <Pressable android_ripple={{ color: 'rgba(0, 0, 0, 0.12)', borderless: false }}>
  ```
- **Elevation vs Shadow:** Use `elevation` for Android and `boxShadow` / `shadowColor` for iOS:
  ```typescript
  // Modern React Native cross-platform shadow
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
  ```

---

## 2. Safe Area Handling

Never hardcode top/bottom margins or notches. Always integrate `react-native-safe-area-context`:

```tsx
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, StyleSheet } from 'react-native';

export function ScreenContainer({ children }: { children: React.ReactNode }) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
```

---

## 3. High-Performance Native Media

Always prefer Expo's native media modules over web polyfills:
- **Images:** `expo-image` (includes Blurhash, progressive caching, memory caching, animated WebP/GIF).
  ```tsx
  import { Image } from 'expo-image';

  <Image
    source={{ uri: imageUrl }}
    placeholder={{ blurhash: 'L6PZfSi_.AyE_3t7t7R**0o#DgR4' }}
    contentFit="cover"
    transition={200}
    style={styles.image}
  />
  ```
- **Video:** `expo-video` for native player controls, Picture-in-Picture, and audio session management.

---

## 4. Native Controls Selection

Prioritize platform-native controls:
1. **Forms and Switches:** Use native `Switch` (`trackColor`, `thumbColor`).
2. **Date Pickers:** Use `@react-native-community/datetimepicker` for native iOS wheels and Android dialogs.
3. **Action Sheets & Alerts:** Use `ActionSheetIOS` on iOS and native `Alert.alert` or modal sheets.
4. **SwiftUI / Compose Primitives:** For genuine SwiftUI/Jetpack Compose controls, refer to the `expo-ui` skill.

---

## 5. Anti-Patterns to Avoid

- ❌ Emulating web UI on mobile (tiny click targets under 44x44 points, custom scrollbars, web hover states).
- ❌ Hardcoding status bar or navigation bar heights (e.g. `marginTop: 44`).
- ❌ Using standard `Image` from `react-native` instead of `expo-image`.
