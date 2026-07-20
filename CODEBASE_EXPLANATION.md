# 📋 Codebase Structure & Training Topics Mapping

This document provides a comprehensive explanation of every folder, file, and component within the repository, detailed by their function and how they map to the 10 core training topics.

---

## 📂 Directory Layout Overview

```text
my-expo-training-app/
├── app/                      # Expo Router Navigation & Screen Controllers
│   ├── (protected)/          # Auth-guarded private route group
│   │   ├── _layout.tsx       # Route interception guard
│   │   └── dashboard.tsx     # Private user dashboard
│   ├── people/               # Mini Directory screen components
│   │   ├── [id].tsx          # Dynamic profile detail screen
│   │   └── index.tsx         # Directory list screen
│   ├── +not-found.tsx        # Fallback wildcard route
│   ├── _layout.tsx           # App entry layout & Context wrapper
│   ├── debug-lab.tsx         # Testing playground for failures
│   ├── index.tsx             # Media feed (app landing screen)
│   ├── login.tsx             # Public entry login portal
│   └── settings.tsx          # Configuration preferences screen
├── src/                      # Source Core Code
│   ├── components/           # Reusable UI primitives and layouts
│   ├── context/              # Global state managers (Auth, Favorites)
│   ├── data/                 # Static local data stores
│   ├── docs/                 # Platform documentation
│   ├── features/             # Feature-isolated domains (Catalog, Favorites)
│   ├── hooks/                # Custom React Native hooks
│   └── services/             # Platform storage abstractions
└── components/               # Legacy/Root reusable profile primitives
```

---

## 🗺️ Mapping Components to Training Topics

Below is a detailed breakdown of how each code component directly supports or maps to the 10 training topics.

### Topic 1: Setup & Hello Production Screen
> **Goal:** Run a fresh Expo app on device/emulator and build a Hello Production App setup-status screen.

*   **[SETUP_NOTES.md](file:///home/himoneesh-sharma/my-expo-training-app/SETUP_NOTES.md)**: Logs the environmental hurdles (Ubuntu Chrome Sandbox security blocks, Expo SDK 54 setup, NVM installation, physical Android device rendering offload).
*   **[app/_layout.tsx](file:///home/himoneesh-sharma/my-expo-training-app/app/_layout.tsx)**: Integrates the fundamental routing stack and standard root configuration.

---

### Topic 2: Developer Profile & Reusable Typed Components
> **Goal:** Build Developer Profile with avatar, stats, editable bio, validation, and reusable typed components.

*   **[components/Avatar.tsx](file:///home/himoneesh-sharma/my-expo-training-app/components/Avatar.tsx)** & **[src/components/Avatar.tsx](file:///home/himoneesh-sharma/my-expo-training-app/src/components/Avatar.tsx)**: Reusable, typed avatar component with dynamic sizing and image constraints.
*   **[components/StatRow.tsx](file:///home/himoneesh-sharma/my-expo-training-app/components/StatRow.tsx)** & **[src/components/StatRow.tsx](file:///home/himoneesh-sharma/my-expo-training-app/src/components/StatRow.tsx)**: Custom layout component grouping multiple stats cleanly.
*   **[components/MetricCard.tsx](file:///home/himoneesh-sharma/my-expo-training-app/components/MetricCard.tsx)** & **[src/components/MetricCard.tsx](file:///home/himoneesh-sharma/my-expo-training-app/src/components/MetricCard.tsx)**: Layout blocks for displaying individual key metrics.
*   **[components/PrimaryButton.tsx](file:///home/himoneesh-sharma/my-expo-training-app/components/PrimaryButton.tsx)** & **[src/components/PrimaryButton.tsx](file:///home/himoneesh-sharma/my-expo-training-app/src/components/PrimaryButton.tsx)**: A customizable, reusable button component built on standard React Native `Pressable`.

---

### Topic 3: Responsive Dashboard with Loading, Empty & Error Toggles
> **Goal:** Build Responsive Dashboard with loading, empty, and error toggles.

*   **[app/(protected)/dashboard.tsx](file:///home/himoneesh-sharma/my-expo-training-app/app/(protected)/dashboard.tsx)**: Implements dashboard screens designed for differing screen sizes. It details active session parameters and includes state controls to demonstrate and verify UI response.

---

### Topic 4: Mini Directory & Router Navigation
> **Goal:** Build Mini Directory with /people, /people/[id], /settings, not-found route, and back navigation.

*   **[app/people/index.tsx](file:///home/himoneesh-sharma/my-expo-training-app/app/people/index.tsx)**: Team directory screen listing available personnel using `FlatList`.
*   **[app/people/\[id\].tsx](file:///home/himoneesh-sharma/my-expo-training-app/app/people/[id].tsx)**: Detail view for profiles using Expo Router dynamic segments (`[id]`) to pull relevant user credentials.
*   **[src/components/CustomBackButton.tsx](file:///home/himoneesh-sharma/my-expo-training-app/src/components/CustomBackButton.tsx)**: Encapsulates navigation back commands, providing custom back control.
*   **[app/settings.tsx](file:///home/himoneesh-sharma/my-expo-training-app/app/settings.tsx)**: Dedicated settings route.
*   **[app/+not-found.tsx](file:///home/himoneesh-sharma/my-expo-training-app/app/+not-found.tsx)**: Intercepts dead links or unregistered routes, providing a stylized recovery screen.
*   **[src/data/directoryData.ts](file:///home/himoneesh-sharma/my-expo-training-app/src/data/directoryData.ts)**: Static array containing mock user records (names, roles, emails) served into directory lists.

---

### Topic 5: Daily Tasks State & Filters
> **Goal:** Build Daily Tasks with add, complete, delete, filters, validation, refresh, and empty states.

*   **[src/components/TaskItem.tsx](file:///home/himoneesh-sharma/my-expo-training-app/src/components/TaskItem.tsx)**: Presentational element representing single tasks with checkbox selectors and delete triggers.

---

### Topic 6: Remote Catalog & Offline States
> **Goal:** Build Remote Catalog with typed API helper, local search, retry, and failed/offline message.

*   **[src/features/catalog/api.ts](file:///home/himoneesh-sharma/my-expo-training-app/src/features/catalog/api.ts)**: Simulates mock API network requests with artificial latency and controlled error failure-rates.
*   **[src/features/catalog/types.ts](file:///home/himoneesh-sharma/my-expo-training-app/src/features/catalog/types.ts)**: Strongly-typed interface enforcing structure for catalog items.
*   **[src/features/catalog/components/CatalogScreen.tsx](file:///home/himoneesh-sharma/my-expo-training-app/src/features/catalog/components/CatalogScreen.tsx)**: Core feature coordinator containing local search fields, retry triggers, and offline/error screens when data fetch fails.
*   **[src/features/catalog/components/CatalogItemCard.tsx](file:///home/himoneesh-sharma/my-expo-training-app/src/features/catalog/components/CatalogItemCard.tsx)**: Renders list items dynamically supporting both compact and grid formats.

---

### Topic 7: Favorites Persistence & Feature Co-location
> **Goal:** Add Favorites with persisted compact-list/theme preference and refactor into feature folders.

*   **[src/features/favorites/FavoritesContext.tsx](file:///home/himoneesh-sharma/my-expo-training-app/src/features/favorites/FavoritesContext.tsx)**: Broadcasts favorite counts, app theme (dark/light), and layout preferences (compact/grid) using local React Context and `AsyncStorage` persistence.
*   **[src/features/favorites/components/FavoritesCountBadge.tsx](file:///home/himoneesh-sharma/my-expo-training-app/src/features/favorites/components/FavoritesCountBadge.tsx)**: Mini badge displaying how many products have been favorited.
*   **Feature Folders (`src/features/`)**: Directory arrangement grouping relevant logic, subcomponents, hooks, and types by feature namespace instead of technical layers.

---

### Topic 8: Mock Authentication & Route Guards
> **Goal:** Build Mock Auth Area with email validation, fake session, protected route group, and logout.

*   **[src/context/AuthContext.tsx](file:///home/himoneesh-sharma/my-expo-training-app/src/context/AuthContext.tsx)**: Holds active user tokens and triggers route recalculations when users log in or out.
*   **[src/services/authStorage.ts](file:///home/himoneesh-sharma/my-expo-training-app/src/services/authStorage.ts)**: Abstracted interface saving/restoring credentials to local state (or localStorage on Web).
*   **[app/login.tsx](file:///home/himoneesh-sharma/my-expo-training-app/app/login.tsx)**: Login page carrying regex validators that blocks empty or invalid formats.
*   **[app/(protected)/_layout.tsx](file:///home/himoneesh-sharma/my-expo-training-app/app/(protected)/_layout.tsx)**: Gatekeeper component monitoring authentication state, preventing unauthenticated access by redirecting visitors to the `/login` route.

---

### Topic 9: Media Feed & Typography Blockers
> **Goal:** Build Media Feed with local/remote images, loading placeholders, broken-image fallback, and splash/icon note.

*   **[app/index.tsx](file:///home/himoneesh-sharma/my-expo-training-app/app/index.tsx)**: The starting screen rendering the feed stream and holding back navigation mounts until custom typography successfully resolves.
*   **[src/components/MediaCard.tsx](file:///home/himoneesh-sharma/my-expo-training-app/src/components/MediaCard.tsx)**: Component that displays side-by-side local assets and web URLs, featuring loading indicators and fallback blocks for broken image links.
*   **[src/hooks/useCustomFonts.ts](file:///home/himoneesh-sharma/my-expo-training-app/src/hooks/useCustomFonts.ts)**: Asynchronous loader leveraging `expo-font` to bind Inter font files.
*   **[src/docs/ASSET_REBUILD_NOTES.md](file:///home/himoneesh-sharma/my-expo-training-app/src/docs/ASSET_REBUILD_NOTES.md)**: Details the boundaries between OTA dynamic assets and system configurations (e.g. `icon`/`splash` in `app.json`) that require native recompilation.

---

### Topic 10: Debug Lab & Error Boundaries
> **Goal:** Build Debug Lab with controlled failures, fixes, fallback UI, and one complete bug report.

*   **[app/debug-lab.tsx](file:///home/himoneesh-sharma/my-expo-training-app/app/debug-lab.tsx)**: Playground workspace enabling users to trigger JS crashes, API errors, environment checks, and broken images.
*   **[src/components/ErrorBoundary.tsx](file:///home/himoneesh-sharma/my-expo-training-app/src/components/ErrorBoundary.tsx)**: Catch-all component preventing system-wide screen failure on runtime rendering crashes.
*   **[BUG_REPORT.md](file:///home/himoneesh-sharma/my-expo-training-app/BUG_REPORT.md)**: Detailed post-mortem report format explaining reproduction steps and solutions for bugs.
