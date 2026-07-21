# Day 10 Notes: Build Debug Lab & Diagnostics Setup

Today's focus was on implementing advanced debugging capabilities, error handling structures, a dedicated **Debug Lab**, and establishing standardized QA bug report formatting.

---

## 1. Reusable Error Boundary
* **File**: `src/components/ErrorBoundary.tsx`

We implemented a custom, robust React class-based `ErrorBoundary` component to capture render-time JavaScript exceptions in child sub-trees.

### Key Features:
- **Error Interception**: Uses lifecycle methods `getDerivedStateFromError` and `componentDidCatch` to intercept render crashes gracefully.
- **Graceful Fallback UI**: Displays an interactive safety screen with error details (name, error message) and localized component stack trace instead of crashing the entire application.
- **State Recovery**: Features a `"Try Again"` button to reset the boundary's error state, allowing components to attempt re-rendering once the issue is mitigated.

---

## 2. Debug Lab Environment
* **File**: `app/debug-lab.tsx`

Created a testing screen accessible via the header of the main application feed. It demonstrates four controlled failure and fallback scenarios:

1. **Scenario 1: JS Render Error (Error Boundary)**:
   - Employs a `CrashyComponent` designed to read nested properties of `undefined`.
   - Wrapped inside the custom `<ErrorBoundary>` component to show the fallback screen and reset behavior.
2. **Scenario 2: Failed Network Request**:
   - Triggers an asynchronous `fetch` call to a non-existent endpoint (404 status).
   - Handles the error using an inline warning banner displaying HTTP status code and description without crashing.
3. **Scenario 3: Environment Variable Check**:
   - Asserts the availability of `EXPO_PUBLIC_API_URL` dynamically using `process.env` and alerts status.
4. **Scenario 4: Asset Error Handling**:
   - Requests a broken remote image URL using `expo-image`.
   - Utilizes a local fallback image (`react-logo.png`) as a placeholder automatically.

---

## 3. Standardized Bug Reporting
* **File**: `BUG_REPORT.md`

Created a comprehensive, structured template documenting the JS rendering crash observed in Scenario 1 of the Debug Lab. 

### Structure:
- **Environment**: Device details, OS version, Expo SDK version, build type.
- **Reproduction**: Step-by-step guidance on how to trigger the failure.
- **Behavior logs**: Expected behavior vs actual crash stack traces.
- **Root Cause & Fix**: Technical explanation of why the crash occurred (undefined property access) and the resolution using Error Boundary integration.
