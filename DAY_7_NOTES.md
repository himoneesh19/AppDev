# Day 7: State Management & App Architecture in React Native

## Overview
Today's training focuses on two core pillars of production-grade React Native development:
1. **Feature-Based Directory Structure**: Moving away from flat/layer-based organization (like putting all components in `components/`, all APIs in `services/`) to co-locating code by domain/feature (e.g., `src/features/catalog/` and `src/features/favorites/`).
2. **Global State Management via React Context**: Defining a clean, scoped Context API to manage shared state across screens (favorited items, user layout preferences) without cluttering local component state.

---

## 1. Feature-Based Directory Structure

### Why Feature-Based?
- **High Cohesion, Low Coupling**: All files related to a specific product feature (components, hooks, state, types, APIs) live in one folder. This makes features self-contained and easy to find, scale, or delete.
- **Thin App Routes**: Expo Router files inside the `app/` folder should only act as navigation entry points. They should import orchestrator components from `src/features/` and mount them, keeping layout, navigation structure, and feature views clean.

### Refactored Structure Diagram
```
src/
├── components/           # Global shared components (Avatar, MetricCard, etc.)
├── data/                 # Global mock data
└── features/
    ├── catalog/          # Catalog Feature Domain
    │   ├── api.ts        # Catalog API functions
    │   ├── types.ts      # Catalog data types
    │   └── components/
    │       ├── CatalogItemCard.tsx
    │       └── CatalogScreen.tsx
    └── favorites/        # Favorites & Global settings Domain
        ├── FavoritesContext.tsx
        └── components/
            └── FavoritesCountBadge.tsx
```

---

## 2. Global State via React Context

React Context allows us to broadcast state globally to the entire React Native component tree. 

### Best Practices:
1. **No Global Bloat**: Local UI states (such as search phrase input values, active loading indicators, or temporary error states) should remain **local** to their respective screens or components. Only state that is truly global (such as the favorited item IDs, user theme/layout preferences) belongs in the global Context.
2. **Context Provider at the Root**: In Expo Router, we wrap the root `<Stack>` inside `app/_layout.tsx` with `<FavoritesProvider>` to ensure every routed screen can access the context values.
3. **Custom Hooks**: Expose the context through a custom hook (`useFavorites`) rather than importing the raw context object everywhere. This allows for validation (throwing an error if consumed outside the provider) and clean, readable code.

---

## 3. UI/UX Adaptations
- **Layout Selection**: The `isCompactLayout` preference allows switching between two distinct layout systems:
  - **Large/Grid view**: Showcase items with large cards, rich descriptions, and clear pricing.
  - **Compact view**: Space-optimized row list, useful for dense catalogs or smaller screens.
- **Favorites Badge**: Read dynamically from global state `favorites.length` and show it at the header navigation.
- **Heart Toggle**: Inline favorite button using React Native Vector Icons to allow instant catalog bookmarking.
