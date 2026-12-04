---
name: expo-design-system
description: Use this skill when architecting or maintaining design tokens, theme systems, typography, color palettes, and reusable component libraries in Expo and React Native apps.
---

# Expo Design System — Tokens, Themes & Component Architecture

This skill governs the structure and implementation of scalable design systems, design tokens, responsive typography, and semantic theming in Expo applications.

---

## 1. Token Taxonomy

Design tokens must be structured logically into three tiers:
1. **Global Tokens (Primitive):** Raw values (e.g. `blue500: '#007AFF'`, `spacing8: 8`).
2. **Semantic Tokens (Purpose-driven):** Mapped to function (e.g. `backgroundPrimary`, `textMuted`, `borderSubtle`).
3. **Component Tokens:** Specific to components (e.g. `buttonPrimaryBackground`).

### Standard 8pt Spacing Scale
```typescript
export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;
```

### Typography Scale
Define line heights and font sizes proportionally to support Dynamic Type accessibility:
```typescript
export const typography = {
  largeTitle: { fontSize: 34, lineHeight: 41, fontWeight: '700' as const },
  title1: { fontSize: 28, lineHeight: 34, fontWeight: '700' as const },
  title2: { fontSize: 22, lineHeight: 28, fontWeight: '600' as const },
  headline: { fontSize: 17, lineHeight: 22, fontWeight: '600' as const },
  body: { fontSize: 17, lineHeight: 22, fontWeight: '400' as const },
  callout: { fontSize: 16, lineHeight: 21, fontWeight: '400' as const },
  subhead: { fontSize: 15, lineHeight: 20, fontWeight: '400' as const },
  footnote: { fontSize: 13, lineHeight: 18, fontWeight: '400' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' as const },
} as const;
```

---

## 2. Dynamic Semantic Theming (Light & Dark Mode)

Use system color appearance with dynamic token resolution:

```typescript
export const lightColors = {
  background: '#FFFFFF',
  surface: '#F2F2F7',
  card: '#FFFFFF',
  text: '#000000',
  textSecondary: '#6C6C70',
  border: '#E5E5EA',
  primary: '#007AFF',
  destructive: '#FF3B30',
};

export const darkColors = {
  background: '#000000',
  surface: '#1C1C1E',
  card: '#2C2C2E',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  border: '#38383A',
  primary: '#0A84FF',
  destructive: '#FF453A',
};
```

Access tokens through a custom hook or theme context:
```tsx
import { useColorScheme } from 'react-native';

export function useTheme() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  return {
    isDark,
    colors: isDark ? darkColors : lightColors,
    spacing,
    typography,
  };
}
```

---

## 3. Component Architecture & Variants

Build components using clean variant props without leaking raw styles:

```tsx
import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { useTheme } from './use-theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
}

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
}: ButtonProps) {
  const { colors, spacing } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        styles[size],
        { backgroundColor: getVariantBg(variant, colors) },
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={[styles.text, { color: getVariantTextColor(variant, colors) }]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sm: { paddingVertical: 8, paddingHorizontal: 12 },
  md: { paddingVertical: 12, paddingHorizontal: 16, minHeight: 44 },
  lg: { paddingVertical: 16, paddingHorizontal: 24, minHeight: 52 },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.4 },
  text: { fontSize: 16, fontWeight: '600' },
});

function getVariantBg(variant: ButtonVariant, colors: typeof lightColors) {
  switch (variant) {
    case 'primary': return colors.primary;
    case 'secondary': return colors.surface;
    default: return 'transparent';
  }
}

function getVariantTextColor(variant: ButtonVariant, colors: typeof lightColors) {
  switch (variant) {
    case 'primary': return '#FFFFFF';
    default: return colors.text;
  }
}
```

---

## 4. Anti-Patterns to Avoid

- ❌ Magic numbers for padding, margins, and hex codes hardcoded directly into components.
- ❌ Ignoring touch target minimum sizes (always ensure interactive elements are ≥ 44x44pt).
- ❌ Neglecting accessible contrast ratios in light/dark themes.
