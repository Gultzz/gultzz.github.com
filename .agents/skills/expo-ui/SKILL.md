---
name: expo-ui
description: Use this skill when building native UI using @expo/ui universal components and real platform-native SwiftUI (iOS) and Jetpack Compose (Android) elements.
---

# Expo UI — Native Primitives with SwiftUI & Jetpack Compose

This skill guides the use of `@expo/ui`, which renders real native **SwiftUI** views on iOS and **Jetpack Compose** views on Android directly from React.

---

## 1. Core Architecture & The `<Host>` Component

Unlike standard React Native components that render through the React Native view manager hierarchy, `@expo/ui` renders authentic platform views:
- **iOS:** Real SwiftUI views.
- **Android:** Real Jetpack Compose composables.

### The `<Host>` Rule:
Every `@expo/ui` component tree (universal or platform-specific) **MUST** be wrapped in a `<Host>` container component:

```tsx
import { Host, Button, Column, Text } from '@expo/ui';

export function NativeCard() {
  return (
    <Host style={{ padding: 16 }}>
      <Column spacing={8}>
        <Text font="headline">Welcome to Native UI</Text>
        <Text font="subheadline" color="secondary">
          Rendered directly with SwiftUI & Jetpack Compose.
        </Text>
        <Button
          title="Native Button"
          variant="borderedProminent"
          onPress={() => console.log('Pressed!')}
        />
      </Column>
    </Host>
  );
}
```

---

## 2. Universal vs Platform-Specific Components

1. **Universal Components (Cross-Platform):**
   - Import directly from `@expo/ui`:
     - `Host`, `Column`, `Row`, `Button`, `Text`, `Switch`, `Slider`, `Picker`, `List`.
2. **Platform-Specific Components:**
   - When specialized platform capabilities are required, use platform file splits:
     - `MyWidget.ios.tsx`: `import * as SwiftUI from '@expo/ui/swift-ui';`
     - `MyWidget.android.tsx`: `import * as Compose from '@expo/ui/jetpack-compose';`

---

## 3. Native Bottom Sheets & Drop-in Replacements

`@expo/ui` provides drop-in native replacements for common third-party JS components:

### Native Bottom Sheet:
```tsx
import { Host, BottomSheet, Text, Button } from '@expo/ui';
import { useState } from 'react';

export function SheetDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button title="Open Native Sheet" onPress={() => setIsOpen(true)} />

      <Host>
        <BottomSheet
          isPresented={isOpen}
          onDismiss={() => setIsOpen(false)}
          detents={['medium', 'large']}
        >
          <Text font="headline">Authentic System Sheet</Text>
        </BottomSheet>
      </Host>
    </>
  );
}
```

---

## 4. Important Caveat: Lists in `@expo/ui`

- The `List` component in `@expo/ui` renders native grouped settings forms (like the iOS Settings app table).
- It is **NOT** a virtualized list designed for 1,000+ dynamic items.
- For large dynamic datasets, continue to use `@shopify/flash-list`.

---

## 5. Anti-Patterns to Avoid

- ❌ Forgetting the `<Host>` container wrapper (the components will fail to mount).
- ❌ Using `@expo/ui` `List` for infinite scrolling or high-volume feeds.
- ❌ Trying to mix non-`@expo/ui` standard React Native views directly inside an inner SwiftUI/Compose layout without bridging.
