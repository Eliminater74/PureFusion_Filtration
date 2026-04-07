# Purefusion Filtration (formerly FB Purity)

**Purefusion Filtration** is a powerful, feature-rich browser extension designed to clean up and customize your Facebook experience. It gives you total control over your newsfeed by filtering out ads, spam, and unwanted cluttered content.

Part of the **Purefusion Tools** ecosystem.

## Key Features

### 🛡️ Advanced Filtering
- **Ad Blocking**: Automatically hides sponsored posts and "Paid Partnership" content.
- **Story Filtering**: Block specific post types such as:
    - Shared links/photos/videos
    - Liked posts/pages
    - Group joins and event attendance
    - Recommendations and "People You May Know"
- **Text Filter**: Define custom keywords or phrases to auto-hide matching posts.

### 🎨 UI Customization
- **Modern Themes**: Support for dark mode and custom background images/colors.
- **Typography**: Change the default Facebook font from a library of 100+ Google Fonts.
- **Layout Control**: 
    - Hide the entire left or right column.
    - Revert rounded profile pictures to classic square designs.
    - Normalize big/colorful status updates to standard text.

### 📊 Feed Controls
- **News Sort**: Force your feed into "Most Recent" mode automatically.
- **Hide Newsfeed**: A "Focus Mode" that hides the entire central column while keeping navigation intact.
- **Notifications**: Chronological sorting and cleaner styling for the notification dropdown.

### 🕵️ Privacy & Utilities
- **Link Cleaning**: Automatically strips tracking parameters (like `?fbclid`) from external links.
- **Deleted Friend Alerts**: Get notified when someone unfriends you or deactivates their account.
- **Photo Theater**: Enhanced viewing experience with deep filtering options for image tags (e.g., hide smoking, food, or pokes).

---

## Technical Modernization (v38.4.x)
Originally based on the legendary "FB Purity" codebase, this project has been fully modernized by the **Purefusion** team:
- **Manifest V3 Compliant**: Fully updated for Google's newest extension platform.
- **Vite & CRXJS**: Built with a state-of-the-art bundling system for speed and security.
- **Modular Architecture**: Refactored from a single massive file into maintainable ESM modules.
- **Storage 2.0**: Migrated from legacy `localStorage` to the modern, persistent `chrome.storage.local`.

---

## Getting Started

### Installation (Developer Mode)
1. Download or clone this repository.
2. Run `npm install` to install build dependencies.
3. Run `npm run build` to generate the production bundle.
4. Open Chrome and navigate to `chrome://extensions/`.
5. Enable **Developer mode** toggle.
6. Click **Load unpacked** and select the `dist/` folder in this project directory.

### Development
- `npm run dev`: Starts the Vite development server with hot module replacement.
- `npm run build`: Compiles the extension into the `dist/` directory.

---

## About
**Purefusion Filtration** is maintained as part of the **Purefusion Tools** suite. Our goal is to provide high-performance, privacy-respecting tools for power users.

- **Website**: [Purefusion Tools](https://purefusion.tools) (Coming Soon)
- **Support & FAQ**: [Legacy FAQ Reference](https://faq.fbpurity.com)
- **Donations**: [Purefusion Donation Portal](https://donate.fbpurity.com)

---
*Disclaimer: This project is an independent modification and is not affiliated with or endorsed by Meta Platforms, Inc.*
