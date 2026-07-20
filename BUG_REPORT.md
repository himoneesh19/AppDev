# Bug Report: JS Render Error (Null Property Access Crash) in Debug Lab

## Title
[CRITICAL] React Native Application Crash on Null/Undefined Property Access in Debug Lab Component

---

## Environment
* **Device:** iOS Simulator (iPhone 16 Pro) / Android Emulator (Pixel 8)
* **OS:** iOS 18.2 / Android 15 (API 35)
* **Expo SDK Version:** 54.0.34
* **Build Type:** Development / Expo Go
* **React Native Version:** 0.81.5

---

## Description
A critical Javascript execution runtime crash occurs when rendering the `CrashyComponent` within the Debug Lab screen when the state `shouldCrash` is enabled. The application throws a standard `TypeError: Cannot read properties of undefined (reading 'invalidField')` which prevents the component sub-tree from rendering and causes a full screen red screen in development mode or silent/crash failure in production if unhandled.

---

## Reproduction Steps
1. Launch the Expo development server: `npx expo start`.
2. Open the application on the Simulator or physical device via Expo Go.
3. Navigate to the **Debug Lab** screen (`app/debug-lab.tsx`).
4. Click on the button labeled **"Trigger JS Render Error"** under Scenario 1.
5. Observe the execution behavior and error output.

---

## Expected Behavior
The application should safely catch the rendering error using the local `ErrorBoundary` component, prevent a total application-level crash, and display a user-friendly fallback card indicating that a localized error occurred, alongside a "Try Again" option to reset the component state.

---

## Actual Behavior (Stack Trace)

```
TypeError: Cannot read properties of undefined (reading 'invalidField')

This error occurred at:
  CrashyComponent (app/debug-lab.tsx:11:34)
  ErrorBoundary (src/components/ErrorBoundary.tsx:49:13)
  DebugLabScreen (app/debug-lab.tsx:75:11)
  ...
```

---

## Root Cause
Inside `CrashyComponent` (located in `app/debug-lab.tsx`):
```tsx
const CrashyComponent = ({ shouldCrash }: { shouldCrash: boolean }) => {
  if (shouldCrash) {
    const obj: any = undefined;
    return <Text>{obj.nonExistentProperty.invalidField}</Text>;
  }
  ...
}
```
When `shouldCrash` is evaluated as `true`, the code attempts to read the property `nonExistentProperty` of `undefined` (which evaluates to `undefined`), and then immediately attempts to read `invalidField` from it. This triggers a standard Javascript `TypeError`.

---

## Fix & Mitigation
1. **Container Wrapper (Implemented):** Wrap the component in the reusable `<ErrorBoundary>` component. The `ErrorBoundary` intercepts render-time errors in its child sub-tree using `getDerivedStateFromError` and renders a graceful warning view instead of terminating the app process.
2. **Defensive Coding Practices:** Avoid using `any` and enforce strict optional chaining (`obj?.nonExistentProperty?.invalidField`) or explicit null checks before accessing nested fields in production environments.
