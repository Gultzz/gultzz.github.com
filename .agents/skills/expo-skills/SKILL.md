---
name: expo-skills
description: Use this skill as the master guide and orchestrator for all Expo and EAS agent skills, framework conventions, SDK versioning, and EAS build/update workflows.
---

# Expo Skills — Master Ecosystem & Orchestrator

This skill acts as the master index and orchestrator for all official **Expo Framework** and **EAS (Expo Application Services)** skills, providing unified decision-making, SDK upgrade guidance, and workflow management.

---

## 1. Skill Selection Matrix

When addressing an Expo or React Native task, route to the specialized skill based on the problem domain:

| Domain / Task | Target Skill | Key Responsibilities |
| :--- | :--- | :--- |
| **Routing, Tabs, Stacks & Modals** | `expo-router` | File-based routes, native navigation, deep linking, modal sheets. |
| **New Project Layout & File Naming** | `expo-project-structure` | Folder conventions (`src/app/`, `src/screens/`), kebab-case naming. |
| **Animations & Gestures** | `expo-animation` | Reanimated 3 worklets, Gesture Handler v2, layout transitions. |
| **Platform Look & Apple HIG / Material 3** | `expo-native-ui` | Continuous curves, SF Symbols, `expo-blur`, safe areas. |
| **Authentic SwiftUI & Jetpack Compose** | `expo-ui` | Real native controls via `@expo/ui`, `<Host>` component architecture. |
| **Tokens, Typography & Theme Palettes** | `expo-design-system` | Semantic tokens, 8pt spacing scale, light/dark mode. |
| **API Requests, Caching & Offline State** | `expo-data-fetching` | TanStack Query, the 4 UI states, `expo-secure-store`. |
| **Production Performance Rules** | `vercel-react-native-skills` | FlashList virtualization, interaction timing, GPU transforms. |
| **Deep Optimization & Memory Profiling** | `react-native-best-practices` | Callstack optimization guide, Hermes, bundle size, leak triage. |
| **Third-Party Integrations** | `expo-examples` | Adapting canonical `with-*` examples (Clerk, Supabase, Stripe). |

---

## 2. Core Expo CLI & Environment Commands

- **Version-Safe Package Installation:**
  ```bash
  npx expo install <package-name>
  ```
- **Project Diagnostics:**
  ```bash
  npx expo doctor
  ```
- **Local Development Server:**
  ```bash
  npx expo start
  ```
- **Prebuild (Generate iOS & Android native projects):**
  ```bash
  npx expo prebuild
  ```

---

## 3. EAS (Expo Application Services) Workflows

1. **Cloud Builds:**
   - Configure `eas.json` with `development`, `preview`, and `production` profiles.
   - Run build: `eas build --profile preview --platform all`.
2. **Over-The-Air (OTA) Updates:**
   - Publish live JS/asset updates: `eas update --branch production --message "Bug fix"`.
3. **App Store & Google Play Submission:**
   - Submit binaries: `eas submit --platform ios` / `eas submit --platform android`.

---

## 4. Best Practices Summary

- Always run `npx expo install` rather than raw `npm install` or `pnpm add` for Expo-compatible native modules.
- Regularly run `npx expo doctor` to catch incompatible package dependencies and deprecated configurations.
- Enforce clean separation between file routes (`src/app/`) and screen implementation bodies (`src/screens/`).
