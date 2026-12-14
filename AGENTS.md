# AGENTS.md

Guidance for agents working in this repository.

## What this is

A small, static, bilingual (German/English) website for **Tokyo Restaurant – Sushi & Wok** in Frauenkirchen, Austria. It helps guests on a phone, often on a weak connection, answer three questions fast: what is on the menu, is it open now, where is it.

`PRODUCT.md` is the product brief and the source of truth for scope and principles. Read it before adding features or copy. Its hard rule: **never invent facts** (opening hours, prices, phone number, address, testimonials, awards, history, staff, seat counts). When a fact is unknown, leave it out or mark it for the owner.

> Note: `PRODUCT.md` was written before the brand was settled and still describes the restaurant generically. The implemented site uses the confirmed identity in `data/restaurant-info.md` (name, address, phone, hours, logo). Treat `PRODUCT.md`'s *principles and scope* as binding, and `data/` as the factual source for concrete details.

## Stack and constraints

- Hand-written **HTML + CSS + vanilla JavaScript**. No framework, no bundler, no package manager, no dependencies.
- **No build step.** The site must run as plain files from `file://` and from any cheap static host. Do not introduce npm, a compiler, a CSS preprocessor, or a JS framework.
- Fast and lightweight on weak mobile connections; content is mostly static, JS only enhances.
- Maintained by people without a web toolchain: keep edits simple, literal, and easy to change later.

## Layout

```
index.html          Home: hero, hours snapshot, menu teasers, location
speisekarte.html    Full menu (rendered from JS)
mittagsmenue.html   Lunch menu (rendered from JS)
ueber-uns.html      About
kontakt.html        Contact, opening hours, map, directions
impressum.html      Imprint and privacy (Austrian legal requirements)

assets/css/site.css       Single stylesheet — the whole design system
assets/js/site.js         All behaviour (language, hours, nav, menu rendering, filters)
assets/js/menu-data.js    Menu dataset (window.TOKYO_MENU); loaded only on menu + lunch pages
assets/img/               Photos, logo variants, menu scans

data/menu-front.md        Human-readable menu source (front of printed card)
data/menu-back.md         Human-readable menu source (back: lunch menu)
data/restaurant-info.md   Facts: address, phone, WhatsApp, hours, logo, allergen codes

PRODUCT.md                Product brief and principles
prototypes/               Scratch scaffolding for design explorations; NOT part of the live site
```

Each page duplicates the shared header/nav/footer markup by hand. When changing navigation, language button, call button, or footer, update **every** page — they are not templated.

## Bilingual system (important)

German is the default and primary language; English must be equal in depth, never a thinner afterthought.

- Visible text is paired: `<span class="l-de">…</span><span class="l-en">…</span>`. CSS hides the opposite language based on `html[lang]`.
- Translated attributes use parallel data attributes: `data-de-title` / `data-en-title`, `data-de-desc` / `data-en-desc`, `data-de-alt` / `data-en-alt`, `data-de-aria` / `data-en-aria`. `site.js` (`applyAttributes`) swaps them when the language changes.
- The language toggle persists the choice in `localStorage` under `tokyo-panda-lang` and updates `<html lang>`.
- Menu data carries both languages inline (`de` / `en` fields, plus optional `descDe` / `descEn`, `noteDe` / `noteEn`).
- **Whenever you add UI text, add both languages in the same edit.** Missing a translation is a bug.

## Menu data and content pipeline

- `data/*.md` are the readable source of truth transcribed from the printed menu. `assets/js/menu-data.js` is the runtime mirror consumed by `speisekarte.html` and `mittagsmenue.html`.
- When a dish, price, or allergen changes: update the markdown source **and** `menu-data.js` together, keeping them consistent. Prices are in Euro.
- `window.TOKYO_MENU` holds `allergens`, `groups` (which order `categories`), `categories` (each with items), and `lunch`. Allergen codes follow the printed card (see `data/restaurant-info.md`).
- `site.js` escapes all data through `esc()` before injecting HTML. Keep that discipline for any new rendered field.
- The printed menu contains real quirks (e.g. a duplicated item number); the data keeps printed numbering as-is. Do not "fix" numbering unless the owner confirms.

## Opening hours

- `site.js` computes the live "open now / opens at / closed" status in the `Europe/Vienna` timezone, refresh every minute, with Tuesday as the rest day.
- The hours constants live inside `statusState` and `nextOpen` in `site.js`. The visible hours table is duplicated in `kontakt.html` markup (and prose in `data/restaurant-info.md`).
- If hours change, update `site.js` **and** the visible markup **and** `restaurant-info.md`.

## Design system

- The stylesheet header identifies the visual direction as **"02 — Panda Club"**: a mascot-led, playful neighbourhood-restaurant look.
- Core tokens are CSS custom properties in `:root` (`--sky`, `--red`, `--butter`, `--ink`, `--cream`, `--green`, radii, offset shadows, fonts). Reuse tokens rather than hard-coding colors.
- Type: `Bricolage Grotesque` for display, `Gabarito` for body, loaded from Google Fonts. Chunky offset shadows, rounded cards, sticker/seal motifs, a panda mascot.
- Keep new UI consistent with this language. Do not swap fonts, palette, or shadow style without reason.

## Conventions

- Readable, semantic hand-written HTML with two-space indentation and section-level comments.
- `site.js` is a single IIFE in `"use strict"` ES5 style (`var`, `function`). Match that style when editing it rather than introducing modern module syntax.
- CSS is organised in commented sections (type, header, hero, sections, menu, lunch, about, contact, legal, footer, reveal, responsive). Add styles to the matching section.
- No inline styles except the rare one-off spacing override already present in pages; prefer classes.
- Accessibility is expected: skip link, `:focus-visible` outlines, `aria-*` labels, `aria-pressed` on toggles, and reduced-motion handling in `initReveal`. Preserve and extend these.
- Keep everything working without a server: relative paths, no absolute URLs, no server-side logic.

## Not in scope (unless the owner asks)

Reservations, online ordering, delivery, daily specials beyond the printed lunch menu, events, multiple locations, any backend/CMS, any payment flow. Do not add dependencies or analytics.

## Verifying a change

There is no test suite or linter. Verify manually in a browser:

- Load every page; toggle DE/EN and confirm all text, titles, alt text, and aria labels switch.
- On the menu and lunch pages, confirm the menu renders, the veggie filter, allergen toggle, and print button behave.
- Confirm the live open-status text and dot look correct for the current time and on Tuesday.
- Check narrow/mobile width, keyboard navigation (nav burger, Escape, focus order), and that assets load from `file://`.
- Confirm both language versions of any new or changed copy read equally well.
