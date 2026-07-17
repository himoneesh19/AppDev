# Native Asset Reconstruction and Rebuild Notes

When working with Expo and React Native, updates are categorized into two primary mechanisms:
1. **JavaScript Over-the-Air (OTA) Updates** (e.g., Expo Updates)
2. **Native Binary Builds** (resulting in fresh `.apk`, `.aab`, or `.ipa` wrappers)

Understanding the boundary between these two mechanisms is critical for release management. This document outlines why changes to major app parameters—specifically the **Application Launch Icon** and the **Native Splash Screen**—permanently require a fresh native build.

---

## Why OTA Updates are Insufficient for Native Parameters

An OTA update updates only the **JavaScript bundle** and static assets referenced within the React Native execution context. It runs within a pre-compiled native host container. 

Native parameters defined in `app.json` cannot be updated via OTA because of how the native operating systems load and display them.

### 1. The Boot Sequence Lifecycle
Before the JavaScript engine (Hermes) initializes and before the JS OTA update can even check for a newer version, the OS needs to:
- Render the **App Icon** on the system home screen.
- Launch the app's native process and instantly display the **Native Splash Screen** to prevent user-perceived lag.

Since the JS runtime is not yet active at these lifecycle points, the OS must read these assets directly from the native compilation assets.

### 2. Native System Registration
- **App Icons**: Operating systems register app icons during installation. On Android, this uses the `AndroidManifest.xml` referencing `@mipmap/icon`. On iOS, this is registered in the application's Info.plist and Asset Catalogs. These cannot be changed dynamically at runtime by a JavaScript bundle.
- **Splash Screen Config**: Expo Splash Screen configures the native launch storyboard (`LaunchScreen.storyboard` on iOS) and window background / splash styles (`styles.xml` / splash drawables on Android). The OS renders these views natively at the window level.

---

## Summary of Rebuild Triggers

Here is a quick reference of what can be updated via OTA versus what requires a fresh native binary compilation:

| Parameter / Asset Change | OTA Update Supported? | Requires Native Rebuild? | Technical Reason |
| :--- | :--- | :--- | :--- |
| **JS Code / React Logic** | **Yes** | No | Runs inside the existing JS virtual machine. |
| **Local Images/Fonts** | **Yes** | No | Bundled and resolved via the Expo Assets runtime. |
| **App Icon (`icon`, `adaptiveIcon`)** | No | **Yes** | System-registered launcher resource. |
| **Splash Screen (`splash`)** | No | **Yes** | Loaded natively by OS before Hermes starts. |
| **Native Packages / Native Code** | No | **Yes** | Alters the linked native library binaries. |
| **Package ID / Scheme (`scheme`)** | No | **Yes** | Modifies OS-level URL handling and package routing. |

---

## Conclusion

To apply changes to the App Icon or Native Splash Screen, run:
```bash
npx expo prebuild
# Followed by native compiler run or EAS build:
npx expo run:android # or run:ios
```
This compile step ensures the native resource folders (`android/app/src/main/res` and `ios/Assets.xcassets`) are reconstructed with the new assets.
