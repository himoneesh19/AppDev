# Day 9: Media Feed Integration, Custom Font Assets, & Rendering Defense in Expo

## Overview
Today's training focuses on building a high-performance "Media Feed" screen utilizing strict asset rendering defense mechanisms and custom font configurations within an Expo TypeScript project.

Key architectural and UI components implemented:
1. **Asynchronous Typography Loading Hook**: A utility hook utilizing Expo's async font loading system (`expo-font`) to asynchronously load custom fonts.
2. **Defensive Reusable Component (`MediaCard`)**: A card component designed using React Native primitives and `expo-image` that guarantees UI layout stability by defending against media streaming failures and supporting dual-source asset loads.
3. **Route Loading Lifecyle Blocker**: A layout configuration blocking the index route view until custom font assets are fully loaded and allocated.
4. **Asset Architecture Notes**: Detailed guide outlining why native parameters (icons/splash screens) in `app.json` require a fresh native compilation instead of Over-The-Air (OTA) updates.

---

## 1. Asynchronous Font Loader Hook

Custom typography files require asynchronous loading before rendering UI text elements to prevent unstyled system font flashes or layout flickers.
- **Hook Location**: `src/hooks/useCustomFonts.ts`
- **Implementation**: Imports `useFonts` from `expo-font` to asynchronously load physical `.ttf` font files (`Inter-Regular` and `Inter-Bold`) saved locally under `assets/fonts/`.
- **Interface**: Returns `loaded` and `error` parameters to help the parent layout control screen visibility.

---

## 2. Defensive Reusable Media Card

The `MediaCard` component was built to meet strict production-level media loading defenses:
- **Location**: `src/components/MediaCard.tsx`
- **Dual-Source Requirement**: Accepts and renders at least one local static asset via `require()` (such as `react-logo.png` or `profile-photo.png`) and one remote image via a URL source within a grid layout.
- **Network Placeholders**: Displays a loading indicator overlay (`ActivityIndicator` + placeholder overlay) while the remote image is fetching to provide smooth transitions.
- **Strict Fallback UI Blocks**: Handles invalid or broken image URLs (using `onError` callback handlers) by rendering a stylized visual fallback warning block instead of crashing the app or collapsing the card container layout.

---

## 3. Route Loading Lifecycle Blocker

To ensure custom font loading does not cause layout shifts:
- **Route File**: `app/index.tsx`
- **Splash Screen Lockout**: Integrates `expo-splash-screen` to keep the native launch splash visible during assets preparation.
- **JS Loading Fallback**: If the app rendering falls back to JavaScript, it locks the screen behind a centered spinner state until the typography hook confirms the fonts have successfully loaded.
- **Test Feed Verification**: Renders a list of cards, including an intentionally faulty URL (`https://invalid-image-domain.xyz/pic.jpg`), to verify that our error fallback activates gracefully.

---

## 4. Native Rebuild vs OTA Update Dynamics

- **Documentation Location**: `src/docs/ASSET_REBUILD_NOTES.md`
- **Core Concept**: Over-the-Air updates (like Expo Updates) update the JavaScript application bundle and assets referenced within the JS thread context.
- **Native Rebuild Requirement**: Modifying native properties like `icon` or `splash` configurations in `app.json` changes system-level attributes that the operating system must register during installation (e.g., in `AndroidManifest.xml` or `Info.plist`). These views are rendered natively by the OS before the JavaScript runtime or Hermes starts, necessitating a fresh native binary build (`npx expo run:android` / `npx expo run:ios`).
