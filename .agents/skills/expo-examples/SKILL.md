---
name: expo-examples
description: Use this skill when searching, referencing, and adapting canonical integration examples from the official expo/examples repository (Stripe, Clerk, Supabase, Maps, Authentication, etc.).
---

# Expo Examples — Canonical Integration Patterns

This skill guides finding, referencing, and adapting official examples from the `expo/examples` repository (containing ~70+ canonical `with-*` templates).

---

## 1. Directory of Common Canonical Examples

The `expo/examples` repository contains maintained patterns for major integrations:
- **Authentication:** `with-clerk`, `with-supabase`, `with-auth0`, `with-firebase`
- **Payments:** `with-stripe`
- **Navigation & Layout:** `with-router-tab-screen`, `with-drawer`
- **Styling:** `with-tailwind`, `with-nativewind`
- **Database & Offline:** `with-sqlite`, `with-powersync`
- **Hardware & Sensors:** `with-camera`, `with-ble`, `with-nfc`, `with-maps`

---

## 2. Adaptation Workflow (Integrating into an Existing Project)

**Default approach:** Non-destructively adapt patterns from `expo/examples` into the user's project:

1. **Check Compatibility & Align Packages:**
   - Always install dependencies using `npx expo install` to ensure SDK version compatibility:
     ```bash
     npx expo install @clerk/clerk-expo
     ```
2. **Merge Configuration Plugins:**
   - Check the example's `app.json` or `app.config.ts`.
   - Add necessary config plugins to the user's `app.json` under `plugins`:
     ```json
     {
       "expo": {
         "plugins": [
           ["expo-camera", { "cameraPermission": "Allow $(PRODUCT_NAME) to access camera." }]
         ]
       }
     }
     ```
3. **Environment Variables:**
   - Add variables to `.env` using the `EXPO_PUBLIC_` prefix for client-accessible keys:
     ```env
     EXPO_PUBLIC_SUPABASE_URL=https://xyz.supabase.co
     EXPO_PUBLIC_SUPABASE_ANON_KEY=ey...
     ```
4. **Colocate Files Following Project Structure:**
   - Place utilities in `src/utils/`, hooks in `src/hooks/`, and components in `src/components/`.

---

## 3. Scaffolding a New Project via Example

When initializing a completely new project from an example:
```bash
npx create-expo --example with-supabase my-supabase-app
```

---

## 4. Anti-Patterns to Avoid

- ❌ Blindly copying `package.json` versions from examples without running `npx expo install` (can cause SDK version mismatches).
- ❌ Overwriting existing user routing or config files wholesale.
- ❌ Exposing private secret keys (like Stripe Secret Key or Supabase Service Key) on client-side React Native bundles.
