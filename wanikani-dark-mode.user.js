// ==UserScript==
// @name         WaniKani Dark Mode
// @namespace    https://github.com/tobiasgbg/wanikani-dark-mode
// @version      1.1.5
// @description  A clean modern slate/charcoal dark mode for WaniKani that preserves classic radical, kanji, and vocabulary colors, with a navbar toggle button.
// @author       tobiasgbg
// @license      MIT
// @homepageURL  https://github.com/tobiasgbg/wanikani-dark-mode
// @supportURL   https://github.com/tobiasgbg/wanikani-dark-mode/issues
// @match        https://www.wanikani.com/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function () {
    'use strict';

    const STORAGE_KEY = 'wk_dark_mode_enabled';
    const DARK_CLASS = 'wk-dark-mode';
    const STYLE_ID = 'wk-dark-mode-style';
    const TOGGLE_ID = 'wk-dark-mode-toggle';

    const SUN_SVG =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="4"></circle>' +
        '<path d="M12 2v2"></path>' +
        '<path d="M12 20v2"></path>' +
        '<path d="m4.93 4.93 1.41 1.41"></path>' +
        '<path d="m17.66 17.66 1.41 1.41"></path>' +
        '<path d="M2 12h2"></path>' +
        '<path d="M20 12h2"></path>' +
        '<path d="m6.34 17.66-1.41 1.41"></path>' +
        '<path d="m19.07 4.93-1.41 1.41"></path>' +
        '</svg>';

    const MOON_SVG =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>' +
        '</svg>';

    function isDarkEnabled() {
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY);
            return saved === null ? true : saved === 'true';
        } catch {
            return true;
        }
    }

    function saveDarkEnabled(enabled) {
        try {
            window.localStorage.setItem(STORAGE_KEY, String(enabled));
        } catch {
            // Ignore storage errors (e.g. private browsing restrictions)
        }
    }

    function applyThemeClass(enabled) {
        document.documentElement.classList.toggle(DARK_CLASS, enabled);
    }

    function getThemeCss() {
        return `
            /* === Toggle Button (styled in both light & dark mode to match companion scripts) === */
            #${TOGGLE_ID} {
                display: inline-flex;
                align-items: center;
                align-self: center;
                list-style: none;
                margin: 0 8px 0 0;
                padding: 0;
            }

            #${TOGGLE_ID} .wk-dark-mode__btn {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 6px;
                height: 33px;
                min-width: 38px;
                padding: 6px 10px;
                border-radius: 999px;
                font-size: 16px;
                font-weight: 700;
                line-height: 1;
                cursor: pointer;
                background: var(--color-wk-panel-background, rgba(0, 0, 0, 0.06));
                color: var(--color-text, #333333);
                border: 1px solid var(--color-wk-panel-border, rgba(0, 0, 0, 0.12));
                transition: filter 0.15s ease, border-color 0.15s ease, color 0.15s ease;
            }

            #${TOGGLE_ID} .wk-dark-mode__btn:hover,
            #${TOGGLE_ID} .wk-dark-mode__btn:focus-visible {
                border-color: var(--color-pink, #ff00aa);
                color: var(--color-pink, #ff00aa);
                filter: brightness(0.96);
                outline: none;
            }

            /* Compact icon-style toggle inside Review / Lesson quiz header */
            #${TOGGLE_ID}.wk-dark-mode-item--quiz {
                margin: 0 0 0 8px;
            }

            #${TOGGLE_ID}.wk-dark-mode-item--quiz .wk-dark-mode__btn {
                height: 28px;
                min-width: 28px;
                padding: 4px;
                border-radius: 6px;
                background: rgba(0, 0, 0, 0.18);
                color: #ffffff;
                border: 1px solid rgba(255, 255, 255, 0.25);
            }

            #${TOGGLE_ID}.wk-dark-mode-item--quiz .wk-dark-mode__btn:hover,
            #${TOGGLE_ID}.wk-dark-mode-item--quiz .wk-dark-mode__btn:focus-visible {
                background: rgba(0, 0, 0, 0.32);
                border-color: #ffffff;
                color: #ffffff;
            }

            /* === WaniKani Modern Slate / Charcoal Dark Theme === */
            html.${DARK_CLASS} {
                color-scheme: dark;

                /* Core surfaces */
                --wk-dm-bg: #121417;
                --wk-dm-surface: #1b1e24;
                --wk-dm-surface-alt: #232730;
                --wk-dm-surface-hover: #2a2f3a;
                --wk-dm-border: #2e3440;
                --wk-dm-text: #eceff4;
                --wk-dm-text-muted: #b8c2d1;
                --wk-dm-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);

                /* WaniKani CSS custom properties */
                --color-background: var(--wk-dm-bg);
                --color-widget-background: var(--wk-dm-surface);
                --color-wk-panel-background: var(--wk-dm-surface);
                --color-wk-panel-content-background: var(--wk-dm-surface-alt);
                --color-wk-panel-border: var(--wk-dm-border);
                --color-dashboard-panel-background: var(--wk-dm-surface);
                --color-menu: var(--wk-dm-surface);
                --color-menu-background: var(--wk-dm-surface);
                --color-menu-border: var(--wk-dm-border);
                --color-text: var(--wk-dm-text);
                --color-text-dark: var(--wk-dm-text);
                --color-text-mid: var(--wk-dm-text-muted);
                --color-text-light: var(--wk-dm-text-muted);
                --color-link: #4dc3ff;
                --color-character-grid-header-background: var(--wk-dm-surface-alt);
                --color-character-grid-background: var(--wk-dm-surface);
                --color-subject-character-grid-item-background: var(--wk-dm-surface);
                --color-button-default-background: var(--wk-dm-surface-alt);
                --color-button-default-text: var(--wk-dm-text);
                --color-button-default-border: var(--wk-dm-border);
                --color-button-default-hover-background: var(--wk-dm-surface-hover);
                --color-input-background: var(--wk-dm-surface-alt);
                --color-input-text: var(--wk-dm-text);
                --color-input-border: var(--wk-dm-border);
                --color-quiz-background: var(--wk-dm-bg);
                --color-quiz-input-background: var(--wk-dm-surface);
                --color-quiz-question-type-background: var(--wk-dm-surface-alt);
                --color-footer-background: var(--wk-dm-surface);
                --color-pink: #ff00aa;
                --color-blue: #00aaff;
                --color-purple: #aa00ff;
            }

            /* Page & main containers */
            html.${DARK_CLASS},
            html.${DARK_CLASS} body {
                background-color: var(--wk-dm-bg) !important;
                background-image: none !important;
                color: var(--wk-dm-text) !important;
            }

            html.${DARK_CLASS} main,
            html.${DARK_CLASS} .dashboard,
            html.${DARK_CLASS} .dashboard__content,
            html.${DARK_CLASS} .container {
                color: var(--wk-dm-text);
            }

            /* Global Header & Top Navigation */
            html.${DARK_CLASS} .global-header,
            html.${DARK_CLASS} header.global-header {
                background-color: var(--wk-dm-surface) !important;
                background-image: none !important;
                border-bottom: 1px solid var(--wk-dm-border) !important;
                box-shadow: var(--wk-dm-shadow) !important;
                color: var(--wk-dm-text) !important;
            }

            html.${DARK_CLASS} .sitemap__section-header,
            html.${DARK_CLASS} .sitemap__section-header a,
            html.${DARK_CLASS} .sitemap__section-header span,
            html.${DARK_CLASS} .navigation-shortcut,
            html.${DARK_CLASS} .navigation-shortcut a,
            html.${DARK_CLASS} .search__button {
                color: var(--wk-dm-text) !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .global-header * {
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .sitemap__section-header:hover,
            html.${DARK_CLASS} .sitemap__section-header:focus-visible,
            html.${DARK_CLASS} .search__button:hover {
                color: #ffffff !important;
            }

            html.${DARK_CLASS} .sitemap__expandable-chunk,
            html.${DARK_CLASS} .sitemap__pages,
            html.${DARK_CLASS} .user-summary,
            html.${DARK_CLASS} .search-results,
            html.${DARK_CLASS} .search__dropdown,
            html.${DARK_CLASS} .popover,
            html.${DARK_CLASS} .dropdown-menu {
                background-color: var(--wk-dm-surface) !important;
                border-color: var(--wk-dm-border) !important;
                color: var(--wk-dm-text) !important;
                box-shadow: var(--wk-dm-shadow) !important;
            }

            html.${DARK_CLASS} .sitemap__page a,
            html.${DARK_CLASS} .sitemap__page button,
            html.${DARK_CLASS} .user-summary__username,
            html.${DARK_CLASS} .user-summary__attribute {
                color: var(--wk-dm-text) !important;
            }

            html.${DARK_CLASS} .sitemap__page a:hover,
            html.${DARK_CLASS} .sitemap__page button:hover {
                background-color: var(--wk-dm-surface-hover) !important;
            }

            /* Dashboard Panels & Modern Modular Widgets (neutral cards only; hero cards keep native pink/blue) */
            html.${DARK_CLASS} .wk-panel,
            html.${DARK_CLASS} .dashboard-panel,
            html.${DARK_CLASS} .review-forecast,
            html.${DARK_CLASS} .review-forecast__content,
            html.${DARK_CLASS} .srs-progress,
            html.${DARK_CLASS} .level-progress-dashboard,
            html.${DARK_CLASS} .dashboard-progress,
            html.${DARK_CLASS} .extra-study,
            html.${DARK_CLASS} .dashboard-lists,
            html.${DARK_CLASS} .recent-mistakes-widget,
            html.${DARK_CLASS} .recent-unlocks,
            html.${DARK_CLASS} .critical-condition,
            html.${DARK_CLASS} .burned-items,
            html.${DARK_CLASS} .search-widget,
            html.${DARK_CLASS} .wk-card {
                background-color: var(--wk-dm-surface);
                border-color: var(--wk-dm-border);
                color: var(--wk-dm-text);
            }

            html.${DARK_CLASS} .dashboard__row > turbo-frame > section,
            html.${DARK_CLASS} .dashboard__row > turbo-frame > div,
            html.${DARK_CLASS} .dashboard__row > section {
                color: var(--wk-dm-text);
            }

            /* Review Forecast rows & dividers */
            html.${DARK_CLASS} .review-forecast__day-header,
            html.${DARK_CLASS} .review-forecast__hour,
            html.${DARK_CLASS} .review-forecast__day,
            html.${DARK_CLASS} .wk-panel__content,
            html.${DARK_CLASS} .wk-panel__header,
            html.${DARK_CLASS} .dashboard-lists__list-item {
                border-color: var(--wk-dm-border) !important;
                color: var(--wk-dm-text);
            }

            html.${DARK_CLASS} .review-forecast__day-header:hover,
            html.${DARK_CLASS} .review-forecast__day-header:focus-visible,
            html.${DARK_CLASS} [class*="review-forecast"] button:hover,
            html.${DARK_CLASS} [class*="review-forecast"] button:focus-visible,
            html.${DARK_CLASS} [class*="review-forecast"] summary:hover,
            html.${DARK_CLASS} [class*="review-forecast"] summary:focus-visible,
            html.${DARK_CLASS} [class*="review-forecast"] details[open] > summary,
            html.${DARK_CLASS} [class*="review-forecast"] tr:hover,
            html.${DARK_CLASS} [class*="review-forecast"] tr:hover > td,
            html.${DARK_CLASS} [class*="review-forecast"] tr:hover > th,
            html.${DARK_CLASS} [class*="review-forecast"] [class*="day"]:not([class*="bar"]):not([class*="meter"]):not([class*="fill"]):not([class*="progress"]):hover,
            html.${DARK_CLASS} [class*="review-forecast"] [class*="row"]:not([class*="bar"]):not([class*="meter"]):not([class*="fill"]):not([class*="progress"]):hover,
            html.${DARK_CLASS} .dashboard-lists__list-item:hover {
                background-color: var(--wk-dm-surface-hover) !important;
                color: var(--wk-dm-text) !important;
            }

            /* Buttons: WaniKani composite .wk-button & dashboard action buttons */
            html.${DARK_CLASS} .wk-button:not(.wk-button--modal-primary):not(.wk-button--primary),
            html.${DARK_CLASS} .wk-button--default,
            html.${DARK_CLASS} .wk-button--secondary,
            html.${DARK_CLASS} .button--default,
            html.${DARK_CLASS} .extra-study-multi-button-widget__button,
            html.${DARK_CLASS} [class*="extra-study"] a.wk-button,
            html.${DARK_CLASS} [class*="extra-study"] button.wk-button {
                color: var(--wk-dm-text) !important;
                border-color: var(--wk-dm-border) !important;
            }

            html.${DARK_CLASS} .wk-button:not(.wk-button--modal-primary):not(.wk-button--primary) .wk-button__content,
            html.${DARK_CLASS} .wk-button--default,
            html.${DARK_CLASS} .wk-button--secondary,
            html.${DARK_CLASS} .button--default,
            html.${DARK_CLASS} .extra-study-multi-button-widget__button,
            html.${DARK_CLASS} .todays-lessons__button--start,
            html.${DARK_CLASS} .todays-lessons__button--advanced,
            html.${DARK_CLASS} .reviews-dashboard__button--start {
                background-color: var(--wk-dm-surface-alt) !important;
                color: var(--wk-dm-text) !important;
                border-color: var(--wk-dm-border) !important;
            }

            html.${DARK_CLASS} .wk-button:not(.wk-button--modal-primary):not(.wk-button--primary) .wk-button__content *,
            html.${DARK_CLASS} .extra-study-multi-button-widget__button *,
            html.${DARK_CLASS} .todays-lessons__button--start *,
            html.${DARK_CLASS} .todays-lessons__button--advanced *,
            html.${DARK_CLASS} .reviews-dashboard__button--start * {
                color: var(--wk-dm-text) !important;
            }

            html.${DARK_CLASS} .wk-button:not(.wk-button--modal-primary):not(.wk-button--primary) .wk-button__edge {
                background: #0d0f12 !important;
            }

            html.${DARK_CLASS} .wk-button:not(.wk-button--modal-primary):not(.wk-button--primary):hover .wk-button__content,
            html.${DARK_CLASS} .wk-button--default:hover,
            html.${DARK_CLASS} .wk-button--secondary:hover,
            html.${DARK_CLASS} .button--default:hover,
            html.${DARK_CLASS} .extra-study-multi-button-widget__button:hover,
            html.${DARK_CLASS} .todays-lessons__button--start:hover,
            html.${DARK_CLASS} .todays-lessons__button--advanced:hover,
            html.${DARK_CLASS} .reviews-dashboard__button--start:hover {
                background-color: var(--wk-dm-surface-hover) !important;
            }

            /* Action buttons inside bright Lessons/Reviews hero tiles (elevated dark buttons with crisp separation) */
            html.${DARK_CLASS} [class*="todays-lessons"] .wk-button__content,
            html.${DARK_CLASS} [class*="lessons-widget"] .wk-button__content,
            html.${DARK_CLASS} [class*="reviews-dashboard"] .wk-button__content,
            html.${DARK_CLASS} [class*="reviews-widget"] .wk-button__content {
                background-color: #1e222b !important;
                color: #ffffff !important;
                border: 1px solid rgba(255, 255, 255, 0.18) !important;
                box-shadow: 0 3px 8px rgba(0, 0, 0, 0.28) !important;
            }

            html.${DARK_CLASS} [class*="todays-lessons"] .wk-button *,
            html.${DARK_CLASS} [class*="lessons-widget"] .wk-button *,
            html.${DARK_CLASS} [class*="reviews-dashboard"] .wk-button *,
            html.${DARK_CLASS} [class*="reviews-widget"] .wk-button * {
                color: #ffffff !important;
            }

            html.${DARK_CLASS} [class*="todays-lessons"] .wk-button:hover .wk-button__content,
            html.${DARK_CLASS} [class*="lessons-widget"] .wk-button:hover .wk-button__content,
            html.${DARK_CLASS} [class*="reviews-dashboard"] .wk-button:hover .wk-button__content,
            html.${DARK_CLASS} [class*="reviews-widget"] .wk-button:hover .wk-button__content {
                background-color: #292f3b !important;
                border-color: rgba(255, 255, 255, 0.3) !important;
            }

            /* Keep transparent icon buttons inside Recent Mistakes card clean */
            html.${DARK_CLASS} [class*="recent-mistakes"] .wk-button,
            html.${DARK_CLASS} [class*="recent-mistakes"] .wk-button__content {
                background-color: rgba(0, 0, 0, 0.18) !important;
                border-color: rgba(255, 255, 255, 0.25) !important;
                color: #ffffff !important;
            }

            /* Keyboard shortcut keycaps (A / S / D in Recent Mistakes, hotkeys, lessons) */
            html.${DARK_CLASS} kbd,
            html.${DARK_CLASS} .wk-key,
            html.${DARK_CLASS} [class*="keycap"],
            html.${DARK_CLASS} [class*="hotkey-key"],
            html.${DARK_CLASS} [class*="shortcut-key"],
            html.${DARK_CLASS} [class*="flashcard"] [class*="key"],
            html.${DARK_CLASS} [class*="recent-mistakes"] [class*="key"] {
                background-color: var(--wk-dm-surface-alt) !important;
                background-image: none !important;
                color: var(--wk-dm-text) !important;
                border: 1px solid #3a4252 !important;
                box-shadow: 0 2px 0 #0b0d10 !important;
                text-shadow: none !important;
            }

            /* Item Spread widget (Apprentice, Guru, Master, Enlightened, Burned rows & totals) */
            html.${DARK_CLASS} .item-spread-table-widget {
                background-color: var(--wk-dm-surface) !important;
                border-color: var(--wk-dm-border) !important;
                color: var(--wk-dm-text) !important;
            }

            html.${DARK_CLASS} .item-spread-table-row {
                background-color: var(--wk-dm-surface-alt) !important;
                border-color: var(--wk-dm-border) !important;
                color: var(--wk-dm-text) !important;
            }

            html.${DARK_CLASS} .item-spread-table-row__total {
                background-color: var(--wk-dm-surface) !important;
                border-color: var(--wk-dm-border) !important;
                color: var(--wk-dm-text) !important;
            }

            html.${DARK_CLASS} .item-spread-table-row svg {
                color: var(--wk-dm-text) !important;
            }

            /* Extra Study cards, buttons & count pills */
            html.${DARK_CLASS} [class*="extra-study"] p,
            html.${DARK_CLASS} .extra-study p {
                color: var(--wk-dm-text-muted) !important;
            }

            html.${DARK_CLASS} [class*="extra-study"] a,
            html.${DARK_CLASS} [class*="extra-study"] button {
                background-color: var(--wk-dm-surface-alt) !important;
                color: var(--wk-dm-text) !important;
                border-color: var(--wk-dm-border) !important;
            }

            html.${DARK_CLASS} [class*="extra-study"] a:hover,
            html.${DARK_CLASS} [class*="extra-study"] button:hover {
                background-color: var(--wk-dm-surface-hover) !important;
            }

            html.${DARK_CLASS} [class*="extra-study"] [class*="count"],
            html.${DARK_CLASS} [class*="extra-study"] [class*="badge"],
            html.${DARK_CLASS} [class*="extra-study"] [class*="pill"] {
                background-color: var(--wk-dm-surface) !important;
                color: var(--wk-dm-text) !important;
                border-color: var(--wk-dm-border) !important;
            }

            /* Reviews, Lessons & Extra Study Interface */
            html.${DARK_CLASS} .quiz,
            html.${DARK_CLASS} .quiz-body,
            html.${DARK_CLASS} .quiz-footer,
            html.${DARK_CLASS} .subject-slides,
            html.${DARK_CLASS} .lesson-picker {
                background-color: var(--wk-dm-bg) !important;
                background-image: none !important;
                color: var(--wk-dm-text) !important;
            }

            html.${DARK_CLASS} .quiz-input__question-type-container {
                background-color: var(--wk-dm-surface) !important;
                background-image: none !important;
                color: var(--wk-dm-text) !important;
                border-top: 1px solid var(--wk-dm-border) !important;
                border-bottom: 1px solid var(--wk-dm-border) !important;
                box-shadow: none !important;
                text-shadow: none !important;
                transition: background-color 0.2s ease, border-color 0.2s ease;
            }

            /* Preserve native Meaning vs Reading visual distinction in dark mode (Meaning = light, Reading = dark) */
            html.${DARK_CLASS} .quiz-input__question-type-container[data-wk-dm-question-type="meaning"]:not([data-wk-color-hint]),
            html.${DARK_CLASS} .quiz-input__question-type-container[data-question-type="meaning"]:not([data-wk-color-hint]) {
                background-color: #e5e7eb !important;
                border-top-color: #d1d5db !important;
                border-bottom-color: #d1d5db !important;
                color: #121417 !important;
            }

            html.${DARK_CLASS} .quiz-input__question-type-container[data-wk-dm-question-type="meaning"]:not([data-wk-color-hint]) .quiz-input__question-type,
            html.${DARK_CLASS} .quiz-input__question-type-container[data-wk-dm-question-type="meaning"]:not([data-wk-color-hint]) .quiz-input__question-category,
            html.${DARK_CLASS} .quiz-input__question-type-container[data-question-type="meaning"]:not([data-wk-color-hint]) .quiz-input__question-type,
            html.${DARK_CLASS} .quiz-input__question-type-container[data-question-type="meaning"]:not([data-wk-color-hint]) .quiz-input__question-category {
                color: #121417 !important;
            }

            html.${DARK_CLASS} .quiz-input__question-type-container[data-wk-dm-question-type="reading"]:not([data-wk-color-hint]),
            html.${DARK_CLASS} .quiz-input__question-type-container[data-question-type="reading"]:not([data-wk-color-hint]) {
                background-color: #14171c !important;
                border-top-color: var(--wk-dm-border) !important;
                border-bottom-color: var(--wk-dm-border) !important;
                color: #eceff4 !important;
            }

            html.${DARK_CLASS} .quiz-input__question-type-container[data-wk-dm-question-type="reading"]:not([data-wk-color-hint]) .quiz-input__question-type,
            html.${DARK_CLASS} .quiz-input__question-type-container[data-wk-dm-question-type="reading"]:not([data-wk-color-hint]) .quiz-input__question-category,
            html.${DARK_CLASS} .quiz-input__question-type-container[data-question-type="reading"]:not([data-wk-color-hint]) .quiz-input__question-type,
            html.${DARK_CLASS} .quiz-input__question-type-container[data-question-type="reading"]:not([data-wk-color-hint]) .quiz-input__question-category {
                color: #eceff4 !important;
            }

            html.${DARK_CLASS} .quiz-input__question-type,
            html.${DARK_CLASS} .quiz-input__question-category {
                background: transparent !important;
                color: var(--wk-dm-text) !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .quiz-input__input-container:not([correct="true"]):not([correct="false"]):not([data-wk-color-hint]) {
                background-color: var(--wk-dm-surface-alt);
                border: 1px solid var(--wk-dm-border);
                box-shadow: 0 2px 0 #0b0d10;
            }

            html.${DARK_CLASS} .quiz-input__input-container[correct="true"],
            html.${DARK_CLASS} .quiz-input__input-container[correct="true"] .quiz-input__input {
                background-color: #88cc00 !important;
                color: #ffffff !important;
                border-color: #6ea600 !important;
                box-shadow: 0 2px 0 #558000 !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .quiz-input__input-container[correct="false"],
            html.${DARK_CLASS} .quiz-input__input-container[correct="false"] .quiz-input__input {
                background-color: #ff0033 !important;
                color: #ffffff !important;
                border-color: #cc0029 !important;
                box-shadow: 0 2px 0 #99001f !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .quiz-input__input-container[correct="true"] .quiz-input__submit-button,
            html.${DARK_CLASS} .quiz-input__input-container[correct="false"] .quiz-input__submit-button {
                color: #ffffff !important;
            }

            html.${DARK_CLASS} .quiz-input__input-container:not([correct="true"]):not([correct="false"]):not([data-wk-color-hint]) .quiz-input__input {
                background-color: var(--wk-dm-surface-alt);
                color: var(--wk-dm-text);
                border-color: var(--wk-dm-border);
                box-shadow: none;
                text-shadow: none !important;
                caret-color: #ffffff;
            }

            html.${DARK_CLASS} .quiz-input__input-container:not([correct="true"]):not([correct="false"]) .quiz-input__input::placeholder {
                color: #7c8799 !important;
                opacity: 1 !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .quiz-input__submit-button {
                background: transparent !important;
                color: var(--wk-dm-text) !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .additional-content__menu {
                background-color: transparent !important;
                border-color: var(--wk-dm-border) !important;
                box-shadow: none !important;
            }

            html.${DARK_CLASS} .additional-content__item,
            html.${DARK_CLASS} .additional-content__menu-item,
            html.${DARK_CLASS} .additional-content__menu-item button,
            html.${DARK_CLASS} .additional-content__menu-item a {
                background-color: var(--wk-dm-surface) !important;
                background-image: none !important;
                border: 1px solid var(--wk-dm-border) !important;
                border-radius: 4px;
                color: var(--wk-dm-text) !important;
                text-shadow: none !important;
                box-shadow: 0 2px 0 #0b0d10 !important;
            }

            html.${DARK_CLASS} .additional-content__item--disabled,
            html.${DARK_CLASS} .additional-content__item[disabled] {
                background-color: #16181d !important;
                color: var(--wk-dm-text-muted) !important;
                opacity: 0.65;
                box-shadow: 0 2px 0 #0b0d10 !important;
            }

            html.${DARK_CLASS} .additional-content__item:not(.additional-content__item--disabled):hover,
            html.${DARK_CLASS} .additional-content__item--open {
                background-color: var(--wk-dm-surface-hover) !important;
                border-color: #3d4555 !important;
            }

            html.${DARK_CLASS} .additional-content__item--open::after,
            html.${DARK_CLASS} .additional-content__item::after {
                border-bottom-color: var(--wk-dm-border) !important;
            }

            /* Remove light-mode white text-shadow across panels & item info to keep text crisp */
            html.${DARK_CLASS} .additional-content *,
            html.${DARK_CLASS} .subject-info *,
            html.${DARK_CLASS} .subject-section *,
            html.${DARK_CLASS} .reading-with-audio *,
            html.${DARK_CLASS} .dashboard *,
            html.${DARK_CLASS} .wk-panel * {
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .additional-content__content,
            html.${DARK_CLASS} .subject-info,
            html.${DARK_CLASS} .subject-section,
            html.${DARK_CLASS} .subject-collocations__patterns,
            html.${DARK_CLASS} .subject-collocations__collocations,
            html.${DARK_CLASS} .quiz-queue__content,
            html.${DARK_CLASS} .subject-slide,
            html.${DARK_CLASS} .lesson-picker__section {
                background-color: var(--wk-dm-surface) !important;
                border-color: var(--wk-dm-border) !important;
                color: var(--wk-dm-text) !important;
                box-shadow: none !important;
            }

            /* Lesson Picker bottom bar & "Batch, Please" / "Start Lessons" button */
            html.${DARK_CLASS} .lesson-picker__footer,
            html.${DARK_CLASS} .lesson-picker__actions,
            html.${DARK_CLASS} [class*="lesson-picker"] [class*="footer"],
            html.${DARK_CLASS} [class*="lesson-picker"] [class*="actions"] {
                background-color: rgba(27, 30, 36, 0.92) !important;
                border-color: var(--wk-dm-border) !important;
                color: var(--wk-dm-text) !important;
            }

            html.${DARK_CLASS} .lesson-picker__footer button,
            html.${DARK_CLASS} .lesson-picker__footer a,
            html.${DARK_CLASS} .lesson-picker__footer .wk-button__content,
            html.${DARK_CLASS} [class*="lesson-picker"] [class*="footer"] button,
            html.${DARK_CLASS} [class*="lesson-picker"] [class*="footer"] a,
            html.${DARK_CLASS} [class*="lesson-picker"] [class*="footer"] .wk-button__content {
                background-color: var(--wk-dm-surface-alt) !important;
                color: #ffffff !important;
                border: 1px solid #3a4252 !important;
                box-shadow: 0 2px 0 #0b0d10 !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .lesson-picker__footer button *,
            html.${DARK_CLASS} .lesson-picker__footer a *,
            html.${DARK_CLASS} [class*="lesson-picker"] [class*="footer"] button *,
            html.${DARK_CLASS} [class*="lesson-picker"] [class*="footer"] a * {
                color: #ffffff !important;
            }

            /* Selected item count badge inside Lesson Picker "Start Lessons" button */
            html.${DARK_CLASS} .lesson-picker__footer [class*="count"],
            html.${DARK_CLASS} .lesson-picker__footer [class*="badge"],
            html.${DARK_CLASS} .lesson-picker__footer .wk-button__content > span:not(.wk-button__text):not(.wk-button__icon),
            html.${DARK_CLASS} [class*="lesson-picker"] [class*="footer"] [class*="count"],
            html.${DARK_CLASS} [class*="lesson-picker"] [class*="footer"] [class*="badge"],
            html.${DARK_CLASS} [class*="lesson-picker"] [class*="footer"] button > span:not([class*="text"]):not([class*="icon"]):not([class*="content"]):not([class*="edge"]):not([class*="shadow"]),
            html.${DARK_CLASS} [class*="lesson-picker"] [class*="footer"] a > span:not([class*="text"]):not([class*="icon"]):not([class*="content"]):not([class*="edge"]):not([class*="shadow"]) {
                background-color: #121417 !important;
                color: #ffffff !important;
                border: 1px solid #3a4252 !important;
                box-shadow: none !important;
            }

            html.${DARK_CLASS} .lesson-picker__footer button:hover,
            html.${DARK_CLASS} .lesson-picker__footer a:hover,
            html.${DARK_CLASS} .lesson-picker__footer .wk-button:hover .wk-button__content,
            html.${DARK_CLASS} [class*="lesson-picker"] [class*="footer"] button:hover,
            html.${DARK_CLASS} [class*="lesson-picker"] [class*="footer"] a:hover {
                background-color: var(--wk-dm-surface-hover) !important;
                border-color: var(--color-pink, #ff00aa) !important;
            }

            /* Quiz footer buttons (keyboard shortcuts, help/chat icons) */
            html.${DARK_CLASS} .quiz-footer button,
            html.${DARK_CLASS} .quiz-footer a,
            html.${DARK_CLASS} .hotkeys-menu__toggle,
            html.${DARK_CLASS} .hotkeys-menu__content {
                background-color: var(--wk-dm-surface-alt) !important;
                color: var(--wk-dm-text) !important;
                border: 1px solid var(--wk-dm-border) !important;
                box-shadow: none !important;
            }

            html.${DARK_CLASS} .quiz-footer button:hover,
            html.${DARK_CLASS} .quiz-footer a:hover,
            html.${DARK_CLASS} .hotkeys-menu__toggle:hover {
                background-color: var(--wk-dm-surface-hover) !important;
            }

            html.${DARK_CLASS} .subject-section__title,
            html.${DARK_CLASS} .subject-section__subtitle,
            html.${DARK_CLASS} .subject-section__text,
            html.${DARK_CLASS} .subject-section__meanings-title,
            html.${DARK_CLASS} .subject-section__meanings-items,
            html.${DARK_CLASS} .subject-readings__reading-title,
            html.${DARK_CLASS} .subject-readings__reading-items,
            html.${DARK_CLASS} .context-sentences__sentence,
            html.${DARK_CLASS} .subject-hint__title,
            html.${DARK_CLASS} .subject-hint__text,
            html.${DARK_CLASS} .wk-hint__title,
            html.${DARK_CLASS} .wk-hint__text,
            html.${DARK_CLASS} .wk-hint__content,
            html.${DARK_CLASS} .wk-hint__icon,
            html.${DARK_CLASS} .wk-hint wk-icon {
                color: var(--wk-dm-text) !important;
                border-color: var(--wk-dm-border) !important;
            }

            html.${DARK_CLASS} .subject-hint,
            html.${DARK_CLASS} .wk-hint,
            html.${DARK_CLASS} .subject-info aside,
            html.${DARK_CLASS} .subject-section aside,
            html.${DARK_CLASS} .additional-content aside,
            html.${DARK_CLASS} .user-note__text,
            html.${DARK_CLASS} .user-synonyms__synonym {
                background-color: var(--wk-dm-surface-alt) !important;
                border: 1px solid var(--wk-dm-border) !important;
                color: var(--wk-dm-text) !important;
                box-shadow: none !important;
            }

            /* Preserve classic inline subject tags in mnemonics */
            html.${DARK_CLASS} mark.radical-highlight {
                background-color: #00aaff !important;
                color: #ffffff !important;
            }

            html.${DARK_CLASS} mark.kanji-highlight {
                background-color: #ff00aa !important;
                color: #ffffff !important;
            }

            html.${DARK_CLASS} mark.vocabulary-highlight {
                background-color: #aa00ff !important;
                color: #ffffff !important;
            }

            html.${DARK_CLASS} mark.reading-highlight {
                background-color: #3b4252 !important;
                color: #ffffff !important;
            }

            /* Level, Radical, Kanji, Vocabulary & Subject Directory Pages */
            html.${DARK_CLASS} .page-header,
            html.${DARK_CLASS} .page-nav,
            html.${DARK_CLASS} .subject-legend,
            html.${DARK_CLASS} .subject-progress,
            html.${DARK_CLASS} .wk-table,
            html.${DARK_CLASS} table {
                background-color: var(--wk-dm-surface) !important;
                border-color: var(--wk-dm-border) !important;
                color: var(--wk-dm-text) !important;
            }

            html.${DARK_CLASS} .page-header__title,
            html.${DARK_CLASS} .page-header__title-text,
            html.${DARK_CLASS} .page-header h1 {
                color: #ffffff !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .page-header__title-subtext,
            html.${DARK_CLASS} .page-header__subtitle,
            html.${DARK_CLASS} .subject-legend__item-title,
            html.${DARK_CLASS} .subject-legend__item,
            html.${DARK_CLASS} .page-nav__title {
                color: var(--wk-dm-text-muted) !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .page-nav a,
            html.${DARK_CLASS} .page-nav button,
            html.${DARK_CLASS} .page-nav__item a,
            html.${DARK_CLASS} .page-nav__link {
                background-color: var(--wk-dm-surface-alt) !important;
                background-image: none !important;
                color: var(--wk-dm-text) !important;
                border: 1px solid var(--wk-dm-border) !important;
                box-shadow: none !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .page-nav a:hover,
            html.${DARK_CLASS} .page-nav button:hover,
            html.${DARK_CLASS} .page-nav__item a:hover,
            html.${DARK_CLASS} .page-nav__link:hover {
                background-color: var(--wk-dm-surface-hover) !important;
                border-color: var(--color-pink, #ff00aa) !important;
                color: #ffffff !important;
            }

            html.${DARK_CLASS} .character-grid,
            html.${DARK_CLASS} .subject-character-grid {
                background-color: transparent !important;
                border-color: var(--wk-dm-border) !important;
                color: var(--wk-dm-text) !important;
            }

            html.${DARK_CLASS} .character-grid__header,
            html.${DARK_CLASS} .subject-character-grid__header,
            html.${DARK_CLASS} .subject-character-grid > header,
            html.${DARK_CLASS} .subject-character-grid header,
            html.${DARK_CLASS} .character-grid > header,
            html.${DARK_CLASS} .character-grid header,
            html.${DARK_CLASS} .page-list-header,
            html.${DARK_CLASS} .subject-section__header,
            html.${DARK_CLASS} [class*="character-grid"] > header,
            html.${DARK_CLASS} [class*="character-grid"] > div:first-child:not([class*="items"]):not([class*="progress"]) {
                background-color: var(--wk-dm-surface) !important;
                background-image: none !important;
                border-color: var(--wk-dm-border) !important;
                color: var(--wk-dm-text) !important;
                box-shadow: none !important;
            }

            html.${DARK_CLASS} .character-grid__header-text,
            html.${DARK_CLASS} .subject-character-grid__title,
            html.${DARK_CLASS} .subject-character-grid header h1,
            html.${DARK_CLASS} .subject-character-grid header h2,
            html.${DARK_CLASS} .subject-character-grid header h3,
            html.${DARK_CLASS} .subject-character-grid header h4,
            html.${DARK_CLASS} .subject-character-grid > div:first-child h1,
            html.${DARK_CLASS} .subject-character-grid > div:first-child h2,
            html.${DARK_CLASS} .subject-character-grid > div:first-child h3,
            html.${DARK_CLASS} .subject-character-grid > div:first-child h4,
            html.${DARK_CLASS} .character-grid header h1,
            html.${DARK_CLASS} .character-grid header h2,
            html.${DARK_CLASS} .character-grid header h3,
            html.${DARK_CLASS} .character-grid > div:first-child h2,
            html.${DARK_CLASS} .character-grid > div:first-child h3,
            html.${DARK_CLASS} .page-list-header h2,
            html.${DARK_CLASS} .page-list-header h3,
            html.${DARK_CLASS} [class*="character-grid"] [class*="title"] {
                color: #ffffff !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .subject-character-grid__header-subtext,
            html.${DARK_CLASS} .subject-character-grid__count,
            html.${DARK_CLASS} .page-list-header__subtext,
            html.${DARK_CLASS} [class*="character-grid"] [class*="subtext"],
            html.${DARK_CLASS} [class*="character-grid"] [class*="unlocked"] {
                color: var(--wk-dm-text-muted) !important;
            }

            /* Individual item cards on Level / Radicals / Kanji / Vocabulary pages */
            html.${DARK_CLASS} .subject-character--grid,
            html.${DARK_CLASS} .subject-character-grid__item > a,
            html.${DARK_CLASS} .subject-character--grid .subject-character__content {
                background-color: var(--wk-dm-surface) !important;
                border-color: var(--wk-dm-border) !important;
                color: var(--wk-dm-text) !important;
                box-shadow: 0 2px 6px rgba(0, 0, 0, 0.28) !important;
            }

            html.${DARK_CLASS} .subject-character--grid:hover,
            html.${DARK_CLASS} .subject-character-grid__item > a:hover {
                background-color: var(--wk-dm-surface-alt) !important;
                border-color: #3d4555 !important;
            }

            html.${DARK_CLASS} .subject-character--grid .subject-character__meaning,
            html.${DARK_CLASS} .subject-character--grid .subject-character__info {
                color: var(--wk-dm-text) !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .subject-character--grid .subject-character__reading {
                color: var(--wk-dm-text-muted) !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} th,
            html.${DARK_CLASS} td {
                color: var(--wk-dm-text) !important;
                border-color: var(--wk-dm-border) !important;
            }

            /* Forms, Inputs, Modals & Settings Pages */
            html.${DARK_CLASS} input[type="text"]:not(.quiz-input__input),
            html.${DARK_CLASS} input[type="search"],
            html.${DARK_CLASS} input[type="email"],
            html.${DARK_CLASS} input[type="password"],
            html.${DARK_CLASS} input[type="number"],
            html.${DARK_CLASS} textarea,
            html.${DARK_CLASS} select {
                background-color: var(--wk-dm-surface-alt) !important;
                color: var(--wk-dm-text) !important;
                border-color: var(--wk-dm-border) !important;
            }

            html.${DARK_CLASS} input::placeholder,
            html.${DARK_CLASS} textarea::placeholder {
                color: var(--wk-dm-text-muted) !important;
            }

            /* Form & action buttons (Settings, Account, API Tokens, etc.) */
            html.${DARK_CLASS} input[type="submit"],
            html.${DARK_CLASS} button[type="submit"]:not(.quiz-input__submit-button),
            html.${DARK_CLASS} .button:not([class*="danger"]),
            html.${DARK_CLASS} .btn:not([class*="danger"]),
            html.${DARK_CLASS} form .wk-button:not([class*="danger"]),
            html.${DARK_CLASS} form .wk-button:not([class*="danger"]) .wk-button__content,
            html.${DARK_CLASS} .wk-button--primary,
            html.${DARK_CLASS} .wk-button--primary .wk-button__content,
            html.${DARK_CLASS} .wk-button--modal-primary,
            html.${DARK_CLASS} .wk-button--modal-primary .wk-button__content,
            html.${DARK_CLASS} .wk-panel a.wk-button:not([class*="danger"]),
            html.${DARK_CLASS} .wk-panel a.wk-button:not([class*="danger"]) .wk-button__content {
                background-color: #2a303c !important;
                background-image: none !important;
                color: #ffffff !important;
                border: 1px solid #3e4656 !important;
                box-shadow: 0 2px 0 #0b0d10 !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} input[type="submit"]:hover,
            html.${DARK_CLASS} button[type="submit"]:not(.quiz-input__submit-button):hover,
            html.${DARK_CLASS} .button:not([class*="danger"]):hover,
            html.${DARK_CLASS} .btn:not([class*="danger"]):hover,
            html.${DARK_CLASS} form .wk-button:not([class*="danger"]):hover,
            html.${DARK_CLASS} form .wk-button:not([class*="danger"]):hover .wk-button__content,
            html.${DARK_CLASS} .wk-button--primary:hover,
            html.${DARK_CLASS} .wk-button--primary:hover .wk-button__content,
            html.${DARK_CLASS} .wk-button--modal-primary:hover,
            html.${DARK_CLASS} .wk-button--modal-primary:hover .wk-button__content,
            html.${DARK_CLASS} .wk-panel a.wk-button:not([class*="danger"]):hover,
            html.${DARK_CLASS} .wk-panel a.wk-button:not([class*="danger"]):hover .wk-button__content {
                background-color: #353d4c !important;
                border-color: var(--color-pink, #ff00aa) !important;
                color: #ffffff !important;
            }

            html.${DARK_CLASS} code,
            html.${DARK_CLASS} pre {
                background-color: var(--wk-dm-surface-alt) !important;
                color: #ff6ec7 !important;
                border-color: var(--wk-dm-border) !important;
            }

            html.${DARK_CLASS} input[type="submit"][class*="danger"],
            html.${DARK_CLASS} button[class*="danger"],
            html.${DARK_CLASS} .wk-button--danger,
            html.${DARK_CLASS} .wk-button--danger .wk-button__content {
                background-color: #b91c1c !important;
                color: #ffffff !important;
                border-color: #ef4444 !important;
                text-shadow: none !important;
            }

            html.${DARK_CLASS} .wk-modal__content,
            html.${DARK_CLASS} .modal-content,
            html.${DARK_CLASS} dialog {
                background-color: var(--wk-dm-surface) !important;
                color: var(--wk-dm-text) !important;
                border: 1px solid var(--wk-dm-border) !important;
            }

            /* Footer */
            html.${DARK_CLASS} footer,
            html.${DARK_CLASS} .global-footer,
            html.${DARK_CLASS} .footer {
                background-color: var(--wk-dm-surface) !important;
                border-top: 1px solid var(--wk-dm-border) !important;
                color: var(--wk-dm-text-muted) !important;
            }

            html.${DARK_CLASS} footer a,
            html.${DARK_CLASS} .global-footer a {
                color: var(--wk-dm-text) !important;
            }

            /* WKOF Settings & Progress Dialogs */
            html.${DARK_CLASS} #wkof_ds .ui-dialog,
            html.${DARK_CLASS} #wkof_ds .ui-dialog-content,
            html.${DARK_CLASS} #wkof_ds .ui-tabs,
            html.${DARK_CLASS} #wkof_ds .ui-tabs-panel,
            html.${DARK_CLASS} #wkof_ds .ui-widget-content,
            html.${DARK_CLASS} #wkof_progbar_dlg {
                background: var(--wk-dm-surface) !important;
                color: var(--wk-dm-text) !important;
                border-color: var(--wk-dm-border) !important;
            }

            html.${DARK_CLASS} #wkof_ds .ui-dialog-titlebar,
            html.${DARK_CLASS} #wkof_ds .ui-widget-header,
            html.${DARK_CLASS} #wkof_ds .ui-tabs-nav {
                background: var(--wk-dm-surface-alt) !important;
                color: var(--wk-dm-text) !important;
                border-color: var(--wk-dm-border) !important;
            }

            html.${DARK_CLASS} #wkof_ds .ui-button,
            html.${DARK_CLASS} #wkof_ds button {
                background: var(--wk-dm-surface-alt) !important;
                color: var(--wk-dm-text) !important;
                border-color: var(--wk-dm-border) !important;
            }

            html.${DARK_CLASS} #wkof_ds .ui-button:hover,
            html.${DARK_CLASS} #wkof_ds button:hover {
                background: var(--wk-dm-surface-hover) !important;
            }
        `;
    }

    function injectStyles() {
        const existing = document.getElementById(STYLE_ID);
        if (existing) {
            if (document.head && existing.parentElement !== document.head) {
                document.head.appendChild(existing);
            }
            return true;
        }

        if (!document.head) return false;

        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = getThemeCss();
        document.head.appendChild(style);
        return true;
    }

    function ensureStylesInHead() {
        injectStyles();
    }

    function updateToggleButton(btn, enabled) {
        if (!btn) return;
        btn.innerHTML = enabled ? SUN_SVG : MOON_SVG;
        btn.title = enabled
            ? 'Switch to light mode (Alt+Shift+D)'
            : 'Switch to dark mode (Alt+Shift+D)';
        btn.setAttribute(
            'aria-label',
            enabled ? 'Switch to light mode' : 'Switch to dark mode'
        );
        btn.setAttribute('aria-pressed', String(enabled));
    }

    function toggleDarkMode() {
        const next = !document.documentElement.classList.contains(DARK_CLASS);
        applyThemeClass(next);
        saveDarkEnabled(next);
        const btn = document.querySelector(`#${TOGGLE_ID} .wk-dark-mode__btn`);
        updateToggleButton(btn, next);
    }

    function isVisible(el) {
        return Boolean(el && el.isConnected && el.getClientRects().length > 0);
    }

    function findFirstVisible(selector, transform) {
        const nodes = document.querySelectorAll(selector);
        for (const node of nodes) {
            const target = transform ? transform(node) : node;
            if (isVisible(target)) {
                return target;
            }
        }
        return null;
    }

    function findHeaderInsertTarget() {
        // Insert directly to the left of the visible avatar section
        const accountFromBtn = findFirstVisible(
            '.sitemap__section-header--account',
            (el) => el.closest('.sitemap__section, li') || el
        );
        if (accountFromBtn) {
            return { mode: 'before', anchor: accountFromBtn, isQuiz: false };
        }

        const accountSection = findFirstVisible('.sitemap__section--account');
        if (accountSection) {
            return { mode: 'before', anchor: accountSection, isQuiz: false };
        }

        const avatarAnchor = findFirstVisible(
            'header .sitemap__avatar, header .user-avatar, .global-header .sitemap__avatar',
            (el) => el.closest('.sitemap__section, li, button, a') || el
        );
        if (avatarAnchor) {
            return { mode: 'before', anchor: avatarAnchor, isQuiz: false };
        }

        const lastSitemapItem = findFirstVisible(
            '.global-header ul.sitemap > li:last-child, header ul.sitemap > li:last-child'
        );
        if (lastSitemapItem) {
            return { mode: 'before', anchor: lastSitemapItem, isQuiz: false };
        }

        // Quiz pages (Reviews / Lessons / Extra Study): place next to home & settings icons
        const quizMenu = findFirstVisible(
            '.character-header__menu-navigation, .character-header__menu-navigation-link'
        );
        if (quizMenu) {
            const container = quizMenu.classList.contains('character-header__menu-navigation')
                ? quizMenu
                : quizMenu.parentElement;
            if (container) {
                return { mode: 'append', anchor: container, isQuiz: true };
            }
        }

        return null;
    }

    let sitemapOrderObserver = null;

    function keepNextToAvatar(wrapper, anchor) {
        if (sitemapOrderObserver) {
            sitemapOrderObserver.disconnect();
            sitemapOrderObserver = null;
        }
        const parent = anchor.parentElement;
        if (!parent) return;

        sitemapOrderObserver = new MutationObserver(() => {
            if (!wrapper.isConnected || !anchor.isConnected) {
                sitemapOrderObserver?.disconnect();
                sitemapOrderObserver = null;
                return;
            }
            if (wrapper.nextElementSibling !== anchor) {
                anchor.before(wrapper);
            }
        });
        sitemapOrderObserver.observe(parent, { childList: true });
    }

    function mountToggle() {
        injectStyles();
        const enabled = document.documentElement.classList.contains(DARK_CLASS);
        const target = findHeaderInsertTarget();

        const existing = document.getElementById(TOGGLE_ID);
        if (existing && isVisible(existing)) {
            updateToggleButton(existing.querySelector('.wk-dark-mode__btn'), enabled);
            if (target && target.mode === 'before' && existing.nextElementSibling !== target.anchor) {
                target.anchor.before(existing);
            }
            if (target && target.mode === 'before') {
                keepNextToAvatar(existing, target.anchor);
            }
            return;
        }
        if (existing) {
            existing.remove();
        }

        if (!target) return;

        const parentEl =
            target.mode === 'append' ? target.anchor : target.anchor.parentElement;
        const parentTag = parentEl?.tagName;
        const tagName = parentTag === 'UL' || parentTag === 'OL' ? 'li' : 'div';

        const wrapper = document.createElement(tagName);
        wrapper.id = TOGGLE_ID;
        wrapper.className = target.isQuiz
            ? 'wk-dark-mode-item wk-dark-mode-item--quiz'
            : tagName === 'li'
              ? 'sitemap__section wk-dark-mode-item'
              : 'wk-dark-mode-item';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wk-dark-mode__btn';
        btn.addEventListener('click', toggleDarkMode);
        updateToggleButton(btn, enabled);

        wrapper.append(btn);

        if (target.mode === 'append') {
            target.anchor.append(wrapper);
        } else {
            target.anchor.before(wrapper);
            keepNextToAvatar(wrapper, target.anchor);
        }
    }

    let mountObserver = null;
    let mountObserverTimer = null;

    function stopMountObserver() {
        if (mountObserver) {
            mountObserver.disconnect();
            mountObserver = null;
        }
        if (mountObserverTimer) {
            clearTimeout(mountObserverTimer);
            mountObserverTimer = null;
        }
    }

    function syncQuizQuestionType(explicitType) {
        const container = document.querySelector('.quiz-input__question-type-container');
        if (!container) return;

        let qType = explicitType ? String(explicitType).toLowerCase() : '';
        if (!qType) {
            const typeEl = container.querySelector('.quiz-input__question-type');
            const text = typeEl?.textContent?.trim().toLowerCase() || '';
            if (text.includes('reading')) qType = 'reading';
            else if (text.includes('meaning')) qType = 'meaning';
        }

        if (qType === 'reading' || qType === 'meaning') {
            container.setAttribute('data-wk-dm-question-type', qType);
        }
    }

    function waitForHeaderAndMount() {
        applyThemeClass(isDarkEnabled());
        ensureStylesInHead();
        syncQuizQuestionType();

        const existing = document.getElementById(TOGGLE_ID);
        if (existing && isVisible(existing)) {
            updateToggleButton(
                existing.querySelector('.wk-dark-mode__btn'),
                document.documentElement.classList.contains(DARK_CLASS)
            );
            stopMountObserver();
            return;
        }

        if (findHeaderInsertTarget()) {
            mountToggle();
            stopMountObserver();
            return;
        }

        if (!document.body) return;

        stopMountObserver();
        mountObserver = new MutationObserver(() => {
            if (findHeaderInsertTarget()) {
                mountToggle();
                stopMountObserver();
            }
        });

        mountObserver.observe(document.body, {
            childList: true,
            subtree: true,
        });

        mountObserverTimer = setTimeout(stopMountObserver, 5000);
    }

    let mountScheduled = false;
    function scheduleMount() {
        if (mountScheduled) return;
        mountScheduled = true;
        window.requestAnimationFrame(() => {
            mountScheduled = false;
            waitForHeaderAndMount();
        });
    }

    // Apply theme as soon as the DOM is ready (document-end avoids racing with WKOF / Reorder Omega)
    applyThemeClass(isDarkEnabled());
    ensureStylesInHead();

    // Keyboard shortcut: Alt+Shift+D toggles dark mode from any page (including reviews)
    window.addEventListener('keydown', (event) => {
        if (event.altKey && event.shiftKey && event.code === 'KeyD') {
            event.preventDefault();
            toggleDarkMode();
        }
    });

    // Keep state synced across tabs
    window.addEventListener('storage', (event) => {
        if (event.key !== STORAGE_KEY) return;
        const enabled = event.newValue !== 'false';
        applyThemeClass(enabled);
        const btn = document.querySelector(`#${TOGGLE_ID} .wk-dark-mode__btn`);
        updateToggleButton(btn, enabled);
    });

    // Mount toggle on initial load and Turbo navigation events (never mutating DOM inside turbo:render)
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', scheduleMount, { once: true });
    } else {
        scheduleMount();
    }

    document.addEventListener('turbo:load', scheduleMount);
    document.addEventListener('turbo:frame-load', scheduleMount);
    window.addEventListener('pageshow', scheduleMount);
    window.addEventListener('willShowNextQuestion', (event) => {
        const qType = event?.detail?.questionType;
        syncQuizQuestionType(qType);
        window.requestAnimationFrame(() => syncQuizQuestionType(qType));
    });
})();
