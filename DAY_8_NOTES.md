# Day 8: Authentication Boundaries & Protected Routing in Expo

## Overview
Today's training focuses on implementing authentication as a strict product security boundary in a mobile application rather than a simple visual UI toggle. 

Key architectural components implemented:
1. **Asynchronous Secure Storage Wrapper**: High-portability storage handlers implementing asynchronous token persistence.
2. **Global Auth Context Provider**: A centralized authentication state manager coordinating token resolution and login/logout state transitions.
3. **Protected Directory Layout Guard**: Layout-level route interception that blocks unauthenticated navigation and forces redirection.
4. **Interactive Validation Screens**: Public entry and private dashboard screens with input boundaries and session destruction capabilities.

---

## 1. Asynchronous Persistence Pattern

Authentication tokens require asynchronous persistence layer lookups. We implemented a unified storage helper:
- **Service Location**: `src/services/authStorage.ts`
- **Portability**: Adapts dynamically between web platforms (browser `localStorage`) and native app runtimes (in-memory state backup) to avoid platform-specific dependency failures.
- **Asynchronous simulation**: Utilizes a simulated latency delay to model secure keychain or database access overhead, letting UI components gracefully transition through loading fallbacks.

---

## 2. Authentication Context (`AuthContext`)

We created a central state hub at `src/context/AuthContext.tsx`:
- **States Managed**: 
  - `token` (`string | null`): The active session identifier.
  - `isLoading` (`boolean`): Track whether storage lookup is in progress.
- **Mount Routine**: On provider initialization, it queries `authStorage` asynchronously to restore any active session token, shifting `isLoading` from `true` to `false`.
- **Validation boundary**: The login handler strictly requires input emails to match standard validation formats using a Regex matching wrapper before storing the session.

---

## 3. Protected Routing Infrastructure

Expo Router's folder-based routing matches directory structure to route trees. We designed the following layout-level routing boundaries:

- **Root Layout (`app/_layout.tsx`)**:
  - Wraps the application stack with the global `<AuthProvider>`.
  - Checks the initial context state. If `isLoading` is true, it renders a clean native `<ActivityIndicator>` centering fallback to block flash-of-unstyled-content (FOUC).
  
- **Protected Layout (`app/(protected)/_layout.tsx`)**:
  - Automatically guards all routes nested under the `(protected)` directory group.
  - Checks if a valid token is present. If missing, it immediately intercepts rendering and returns a `<Redirect href="/login" />` to push signed-out users back to safety.

---

## 4. UI Entries & Session Destruction

- **Login Entry Screen (`app/login.tsx`)**:
  - Provides a high-fidelity input card with a controlled email TextInput.
  - Performs strict validation check to display visual error messages for blank inputs or malformed emails.
  - Submits valid inputs to the context's async `login` handler, triggering route redirection to `/(protected)/dashboard` upon success.
- **Private Dashboard View (`app/(protected)/dashboard.tsx`)**:
  - Access-controlled screen rendering active session metadata details.
  - Provides a high-fidelity "Destroy Session" button.
  - Clicking logout immediately updates storage, sets `token` to null, triggers the layout redirection guard, and verifies the dashboard route becomes completely unreachable.
