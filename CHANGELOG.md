# Changelog

All notable changes to the **Purefusion Filtration** project will be documented in this file.

## [38.4.1] - 2026-04-07
### ✨ Rebranding & New Identity
- Rebranded "FB Purity" to **Purefusion Filtration**.
- Updated all UI headers, tips, and informational text to reflect the new **Purefusion Tools** brand.
- Updated project metadata (`manifest.json`, `package.json`) with new descriptions and authorship.

### 🏗️ Architecture & Build System
- Migrated the build system to **Vite** with the **CRXJS Vite Plugin**.
- Added **Hot Module Replacement (HMR)** support for faster development.
- Implemented a structured directory system:
    - `/src/background`: Logic for the background service worker.
    - `/src/content`: Modularized content scripts.
    - `/src/common`: Shared constants and utilities.
    - `/src/ui`: Refactored UI components.

### 🚀 Manifest V3 Migration
- Fully updated the extension to comply with **Manifest V3**.
- Refactored the background script into an MV3-compliant **Service Worker**.
- Replaced legacy `localStorage` with `chrome.storage.local` for persistent global state.
- Implemented a **Lazy Migration** system to automatically move user settings from the old storage to the new one.

### 🧩 Modularization
- Split the monolithic 12,500-line content script into manageable ESM modules.
- Extracted large data structures (Language maps, option lists, font lists) into dedicated constant files.
- Initiated the extraction of UI rendering logic (Fonts, Tips, Reactions) into clean, standalone components.

---

## [Legacy Versions]
*Historical changelogs for the original "FB Purity" can be found at [fbpurity.com/change-log.htm](https://www.fbpurity.com/change-log.htm)*
