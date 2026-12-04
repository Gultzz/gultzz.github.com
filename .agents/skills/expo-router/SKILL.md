---
name: expo-router
description: Use this skill when configuring navigation, routes, native stacks, tabs, modals, and deep linking with Expo Router.
---

# Expo Router — Navigation, Layouts & Deep Linking

This skill guides the implementation of file-based routing, native stacks, native tabs, modals, typed navigation, and search bars using **Expo Router**.

---

## 1. Routing Concepts & File Conventions

- **`_layout.tsx`**: Defines navigation structure (Stack, Tabs, Drawer) for all sibling and child routes.
- **Route Groups `(name)`**: Group routes logically without modifying URL paths (e.g. `(tabs)/feed.tsx` resolves to `/feed`).
- **Dynamic Routes `[id].tsx`**: Captures dynamic URL parameters.
- **Catch-All `[...slug].tsx`**: Captures wildcard/nested URL segments.
- **API Routes `*+api.ts`**: Server-rendered endpoints executed on the server/edge.

---

## 2. Native Stack & Modal Configuration

Use the native Stack navigator for authentic platform transitions:

```tsx
// src/app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      {/* Main flow with hidden header */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

      {/* Detail screen with dynamic title */}
      <Stack.Screen
        name="details/[id]"
        options={{
          headerTitle: 'Details',
          headerBackTitle: 'Back',
        }}
      />

      {/* Modal / Form Sheet */}
      <Stack.Screen
        name="modal"
        options={{
          presentation: 'formSheet',
          sheetGrabberVisible: true,
          sheetCornerRadius: 20,
          headerTitle: 'Quick Action',
        }}
      />
    </Stack>
  );
}
```

---

## 3. Native Tabs Configuration

```tsx
// src/app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => (
            <SymbolView name="house.fill" tintColor={color} size={22} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => (
            <SymbolView name="person.crop.circle.fill" tintColor={color} size={22} />
          ),
        }}
      />
    </Tabs>
  );
}
```

---

## 4. Navigation & Link Patterns

Prefer declarative `<Link>` navigation, or imperative `router` when responding to events:

```tsx
import { Link, useRouter, useLocalSearchParams } from 'expo-router';
import { Pressable, Text } from 'react-native';

export function NavigationExamples() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <>
      {/* Declarative Navigation with Link */}
      <Link href="/details/123" asChild>
        <Pressable>
          <Text>Go to Details</Text>
        </Pressable>
      </Link>

      {/* Imperative Navigation */}
      <Pressable onPress={() => router.push({ pathname: '/details/[id]', params: { id: '456' } })}>
        <Text>Imperative Push</Text>
      </Pressable>
    </>
  );
}
```

---

## 5. SDK Versioning & Import Rules

- **SDK 56+ Rule:** Never import navigation primitives directly from `@react-navigation/*`. Always import from `expo-router` or `expo-router/react-navigation`.
- **Typed Routes:** Enable experimental typed routes in `app.json`:
  ```json
  {
    "expo": {
      "experiments": {
        "typedRoutes": true
      }
    }
  }
  ```

---

## 6. Anti-Patterns to Avoid

- ❌ Navigating without typed routes or using manual string concatenation for query parameters.
- ❌ Using non-native JavaScript-emulated tabs when native tabs are supported.
- ❌ Nesting components inside `src/app/` that are not valid routes.
