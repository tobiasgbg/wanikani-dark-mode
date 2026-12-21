# WaniKani Dark Mode

A clean modern slate/charcoal dark mode userscript for **WaniKani** that preserves WaniKani's signature radical, kanji, and vocabulary colors, complete with an instant toggle button in the top navigation bar.

Designed to pair seamlessly with **[WaniKani Dashboard Level Display](https://github.com/tobiasgbg/wanikani-level-display)** and **[WaniKani Dashboard Level Progress Bar](https://github.com/tobiasgbg/wanikani-level-progress)**.

## Features

- **Modern slate/charcoal palette:** Dark neutral backgrounds (`#121417` / `#1b1e24`) with crisp readable text (`#eceff4`) while keeping classic WaniKani accent colors for radicals, kanji, and vocabulary.
- **Full-site coverage:** Themes the dashboard (including modular widgets), reviews, lessons, extra study, level/subject pages, dropdowns, modals, footer, and WKOF settings dialogs — while preserving clear visual distinction between **Meaning** (neutral dark slate) and **Reading** (deep ocean cyan) quiz banners.
- **Clean startup & compatibility:** Runs at `document-end` so it stays fully compatible with WKOF and queue-manipulating userscripts such as Reorder Omega.
- **Navbar toggle button + shortcut:** Click the sun/moon pill button in the top-right header (or press `Alt+Shift+D` on any page, including during reviews) to toggle between dark and light mode. Your preference is saved in `localStorage` and synced across tabs.
- **No external dependencies required:** Works standalone and automatically themes WaniKani Open Framework (WKOF) dialogs and companion scripts.

## Prerequisites

1. A browser userscript manager such as **Tampermonkey** or **Violentmonkey**.

## Installation

### From Greasy Fork (Recommended)

Install directly from **[Greasy Fork](https://greasyfork.org/en/scripts/612178-wanikani-dark-mode)** and reload [WaniKani](https://www.wanikani.com/dashboard).

### Manual Installation

1. Open Tampermonkey / Violentmonkey and create a new script.
2. Copy the contents of `wanikani-dark-mode.user.js` and paste them into the editor.
3. Save the script and reload [WaniKani](https://www.wanikani.com/dashboard).
