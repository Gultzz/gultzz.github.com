---
name: expo-project-structure
description: Use this skill when scaffolding new Expo Router projects or organizing directory layouts, file naming, and component colocation according to official Expo best practices.
---

# Expo Project Structure — Layout, File Naming & Colocation

This skill defines the official directory layout and architectural boundaries for applications built with Expo and Expo Router.

---

## 1. Scope & Core Directives

- **New Projects Only:** This structure is recommended when bootstrapping or architecting new applications. Do NOT forcefully restructure existing codebases with established conventions unless explicitly requested.
- **Routes are Routes:** Every file directly under `src/app/` represents a route in Expo Router. Never place shared components, global types, or helper utilities directly inside `src/app/`.
- **Kebab-Case Naming:** All source files and route directories must use lowercase `kebab-case` (e.g. `user-profile.tsx`, `settings-modal.tsx`).

---

## 2. Recommended Directory Blueprint

```text
├── assets/                  # Static assets: images, fonts, splash screens, icons
├── scripts/                 # CI/CD and build scripts
├── src/
│   ├── app/                 # Expo Router routes ONLY (file-based navigation)
│   │   ├── _layout.tsx      # Root application layout (providers, navigation stacks)
│   │   ├── index.tsx        # Initial landing route
│   │   ├── (auth)/          # Route group for unauthenticated flows
│   │   │   ├── _layout.tsx
│   │   │   ├── login.tsx
│   │   │   └── register.tsx
│   │   ├── (tabs)/          # Route group for main tab navigation
│   │   │   ├── _layout.tsx
│   │   │   ├── home.tsx
│   │   │   └── profile.tsx
│   │   ├── [id].tsx         # Dynamic parameter route
│   │   └── api/             # Server API routes (EAS hosting / API routes)
│   │       ├── health+api.ts
│   │       └── users+api.ts
│   │
│   ├── components/          # Reusable, shared UI components
│   │   ├── button/
│   │   │   ├── button.tsx
│   │   │   └── index.ts
│   │   ├── card.tsx
│   │   └── user-avatar.tsx
│   │
│   ├── screens/             # Screen bodies rendered by routes
│   │   ├── home/
│   │   │   ├── components/  # Screen-specific private components
│   │   │   └── index.tsx    # Imported and rendered by src/app/(tabs)/home.tsx
│   │   └── profile/
│   │       └── index.tsx
│   │
│   ├── server/              # Server-side logic for API routes (+api.ts)
│   │   ├── auth.ts
│   │   └── db.ts
│   │
│   ├── hooks/               # Custom reusable React hooks
│   │   ├── use-auth.ts
│   │   └── use-debounce.ts
│   │
│   ├── utils/               # Pure utility functions with colocated unit tests
│   │   ├── format-date.ts
│   │   └── format-date.test.ts
│   │
│   └── constants/           # Design tokens, theme constants, config
│       ├── colors.ts
│       └── layout.ts
```

---

## 3. Boundary Rules & Colocation

1. **Separation of Route vs Screen:**
   - Keep route files in `src/app/` thin. A route file handles route params and renders the screen body from `src/screens/`:
     ```tsx
     // src/app/(tabs)/home.tsx
     import { HomeScreen } from '@/screens/home';

     export default function HomeRoute() {
       return <HomeScreen />;
     }
     ```
2. **Private Colocation:**
   - If a sub-component is used exclusively by one screen, place it in `src/screens/<feature>/components/`, not in the global `src/components/`.
3. **API Routes:**
   - Files ending with `+api.ts` inside `src/app/` run only in server/node environments. Never import client-only packages (like UI components) inside API routes.

---

## 4. Anti-Patterns to Avoid

- ❌ Placing arbitrary UI components directly in `src/app/` (Expo Router will attempt to turn them into routes!).
- ❌ Using PascalCase or camelCase for file names (stick to `kebab-case.tsx`).
- ❌ Creating monolithic `src/` directories without separation between reusable UI, screens, and pure utilities.
