# Day 10: Debug Lab, Controlled Failure Scenarios, & React Error Boundaries in Expo

## Overview
Today's training focuses on implementing defense-in-depth debugging patterns and graceful error recovery systems. We built a dedicated "Debug Lab" workspace, simulating controlled client/server failures, and introduced a reusable React Error Boundary to catch render-time exceptions.

Key architectural and debugging components implemented:
1. **Interactive Failure Simulator (Debug Lab)**: A testing dashboard to manually trigger rendering crashes, simulated network request failures, missing environment flags, and image loading errors.
2. **Graceful React Error Boundary**: A component utilizing React lifecycle hooks (`getDerivedStateFromError` and `componentDidCatch`) to intercept runtime UI exceptions and display localized recovery options.
3. **Comprehensive Incident Logging (Bug Report)**: A detailed system post-mortem tracing a critical null property access crash and outlining its resolution.

---

## 1. Interactive Failure Simulator (Debug Lab)

To test the application's resilience under unstable operating conditions, we built a testing dashboard at `app/debug-lab.tsx`:
- **JS Render Crash Trigger**: Toggles a state that renders a component designed to read property attributes of `undefined`.
- **API Failure Simulator**: Fires network requests targeting intentionally invalid remote resources to verify HTTP status handlers (specifically catching 404 responses).
- **Environment Checks**: Verifies public configuration variable availability (`EXPO_PUBLIC_API_URL`) and triggers Native System Alerts based on verification.
- **Asset Fallback Trigger**: Enforces loading of broken file paths or images to evaluate fallback renders.

---

## 2. Reusable React Error Boundary

To prevent unexpected Javascript crashes from breaking the global application state:
- **Location**: `src/components/ErrorBoundary.tsx`
- **Mechanism**: Implements class-based lifecycle interceptors:
  - `getDerivedStateFromError`: Updates state parameters (`hasError: true`) to swap out broken view hierarchies for standard fallback displays.
  - `componentDidCatch`: Catches error stack traces and logs details down to terminal/console collectors.
- **UI Recovery Block**: Renders a stylized fallback block featuring the error name/message, component stack trace, and a "Try Again" trigger to reset context.

---

## 3. Incident Logging & Bug Report

We created a structured bug report template at `BUG_REPORT.md`:
- **Purpose**: Defines standard protocols for documenting crashes.
- **Components Traced**: Captures exact environmental variables, detailed stack traces, expected vs actual behaviors, root cause diagnoses, and mitigation instructions.
