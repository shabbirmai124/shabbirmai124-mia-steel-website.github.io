# MIA STEEL

> Built for altitude. Crafted for everyday utility. *(Educational Learning Storefront)*

An interactive multi-category e-commerce storefront demo featuring **74 unique winning products across 10 divisions** (zero duplicates, each with 4–6 color options), editorial showcase chapters, a redesigned side-by-side product detail modal, an **owner-only Admin Marketing Studio**, and a **sandbox Demo Visa & Mastercard checkout** — built with **React 19, TypeScript, WebGL2, GSAP, Lenis, and Vite** with zero backend required.

## Live Hosting Links

| Environment | URL |
| :--- | :--- |
| **GitHub Pages (Live Host)** | [https://shabbirmai124.github.io/shabbirmai124-mia-steel-website.github.io/](https://shabbirmai124.github.io/shabbirmai124-mia-steel-website.github.io/) |
| **AI Studio Preview (Shared)** | [https://ais-pre-iuhx23l6e7yy3rkemk6in6-126873748428.asia-southeast1.run.app](https://ais-pre-iuhx23l6e7yy3rkemk6in6-126873748428.asia-southeast1.run.app) |
| **Source Repository** | [https://github.com/shabbirmai124/shabbirmai124-mia-steel-website.github.io](https://github.com/shabbirmai124/shabbirmai124-mia-steel-website.github.io) |

---

## Key Features

### Storefront & Product Experience
- **WebGL2 Alpine Hero & CAD Cutaway** — Shaded procedural contour terrain, pointer-tilt hero flask, thermal split-comparison slider (`4°C` cold / `85°C` hot), and live WebGL2 cutaway schematic canvas.
- **74-Product Unique Master Catalog (10 Lines)** — Zero duplicate products; every item offers **4–6 distinct color options** with live visual finish feedback, search, sort, category filter tabs, max-price slider, in-stock toggle, paginated Load More (`12` per page), wishlist saves, and Quick Add.
  - Bottles & Hydration (`APEX-PURE Filtration Flask`, tumblers, jugs, UV bottles)
  - Wearable Blanket Hoodies & Comfort Throws
  - Performance Activewear Studio (seamless tops, leggings, shorts, outerwear, lifting gear)
  - Lounge & Beauty
  - Recovery & Modular Pods
  - Kitchen & Damascus Knives
  - Countertop Appliances & Cold Plunge
  - Architectural Steel Doors & Smart Safes
  - Desk & Tech Lab (CNC keyboards, mice, risers, stands, hubs, lightbars + **Build Your Desk** configurator)
  - Luxury Accessories & Bundles
- **Market-Researched Flagship (`APEX-PURE`)** — Modular filtration flask blueprint with refill 3-pack ecosystem, photo view toggle, honest repeat-rate benchmarks, and an interactive unit-economics planner.
- **Redesigned Side-by-Side Product Detail Modal** — Anchored zoomable gallery, 4 quick specs, finish & variant pickers, `Specifications` / `Shipping & Care` / `Preview Note` tabs, related-item switcher, and a pinned **Add to Bag** bar on desktop and mobile.
- **Dedicated About Us & Trust Center** — Craft pillars, roadmap timeline, transparency cards, policy center, sample serial verification lab, and counterfeit reporting modal.
- **Light & Dark Theme** — Instant `data-theme` toggle using self-hosted `DM Sans` and `DM Mono` fonts with full `prefers-reduced-motion` support.

### Checkout, Security & Admin Marketing Controls
- **Persistent Cart Drawer & Wishlist** — Local `localStorage` persistence with catalog price re-verification, free standard shipping over `$75` (`$8` flat fee below, `$18` express, `$140` curbside freight for doors), undo remove, and promo codes (`FORGE10`, `MIA10`, `FIT15`, `WARM15`, `STEEL15`, `MIAVIP20`).
- **Demo Visa & Mastercard Sandbox Checkout** — Step 2 offers clearly marked **non-editable test cards** (`Demo Visa ••4242` and `Demo Mastercard ••5555`) with zero raw card number, CVV, or expiry inputs collected. Confirming saves a local preview order with a SHA-256 tamper-check receipt hash.
- **Owner-Only Admin Marketing Studio** — Accessible via **Admin Studio (Owner)** in the footer. Protected by an owner-chosen passphrase (no hardcoded default password), salted **PBKDF2-SHA256** (`150,000` iterations), a 5-attempt / 60-second lockout timer, and session lock. Controls:
  - Create, pause/resume, and remove promo discount codes (`1%–50%`, min spend `$0–$10,000`)
  - Toggle and edit the top announcement banner and highlighted promo codes
  - Enable or disable the Demo Visa / Demo Mastercard sandbox cards at checkout
- **Baseline Browser Hardening** — Content Security Policy & `nosniff` meta headers, `no-referrer` policy, strict input sanitization, zero `dangerouslySetInnerHTML` or hardcoded secrets, and timing-safe digest comparison.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **UI Framework** | React 19 + TypeScript |
| **Build Tool** | Vite 8 (`base: './'` for portable relative hosting) |
| **Graphics** | Native WebGL2 (`heroCanvas.ts`, `specsCanvas.ts`) |
| **Animation & Scroll** | GSAP 3 (`ScrollTrigger`) + Lenis |
| **Typography** | Self-hosted `DM Sans` & `DM Mono` (`.ttf`) |
| **Hosting & CI/CD** | GitHub Pages + GitHub Actions (Node.js 24-native actions) |

---

## Project Structure

```text
shabbirmai124-mia-steel-website.github.io/
├── .github/workflows/deploy.yml   # GitHub Pages workflow (Node 24, checkout@v6, deploy-pages@v5)
├── public/
│   ├── .nojekyll                  # Disables Jekyll processing on GitHub Pages
│   └── favicon.svg                # Site icon
├── src/
│   ├── assets/
│   │   ├── fonts/                 # Self-hosted DM Sans & DM Mono fonts
│   │   └── images/                # Bundled local product & editorial photography
│   ├── components/                # Catalog, modals, Admin Studio, Demo Checkout, Footer, About, etc.
│   ├── data/
│   │   ├── products.ts            # 74 unique products, 4–6 color options, promo registry & shipping rules
│   │   └── marketing.ts           # Admin-managed banner, promo rules & demo card toggles
│   ├── styles/
│   │   ├── main.css               # Design tokens, dual themes, base typography & header
│   │   └── store.css              # Storefront sections, modals, demo cards, admin & responsive rules
│   ├── utils/security.ts          # PBKDF2-SHA256, sanitization, cart digest & receipt verification
│   ├── webgl/                     # WebGL2 terrain & cutaway schematic renderers
│   ├── App.tsx                    # App shell, state coordination & modals
│   └── main.tsx                   # React root entry point
├── index.html                     # CSP, nosniff, Open Graph & HTML entry
├── metadata.json                  # Project metadata
├── package.json                   # Dependencies and npm scripts
├── tsconfig.json                  # Strict TypeScript config
└── vite.config.ts                 # Vite build config (base: './')
```

---

## Local Development

**Prerequisites:** [Node.js](https://nodejs.org/) 24+ (or 22+) and npm.

```bash
# 1. Clone the repository
git clone https://github.com/shabbirmai124/shabbirmai124-mia-steel-website.github.io.git
cd shabbirmai124-mia-steel-website.github.io

# 2. Install dependencies
npm install

# 3. Start the development server (http://localhost:3000)
npm run dev
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite dev server on `0.0.0.0:3000` |
| `npm run lint` | Runs strict TypeScript type-checking (`tsc --noEmit`) |
| `npm run build` | Builds the optimized static bundle into `dist/` |
| `npm run preview` | Previews the production `dist/` build locally |

---

## Deploying to GitHub Pages (Conflict-Free Setup)

This repository uses `base: './'` in `vite.config.ts` so built assets resolve cleanly on GitHub Pages subpaths, custom domains, and preview hosts with zero path conflicts.

1. Push your latest commits to the `main` branch.
2. On GitHub, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The workflow `.github/workflows/deploy.yml` runs on **Node.js 24** with `actions/checkout@v6` (`ref: ${{ github.ref }}` to avoid stale commit SHA fetch errors), `actions/setup-node@v6`, `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5`, and `actions/deploy-pages@v5`.
4. After deployment succeeds, verify the site at:  
   **`https://shabbirmai124.github.io/shabbirmai124-mia-steel-website.github.io/`**

### Troubleshooting
- **GitHub Actions `couldn't find remote ref`:** Ensure your local changes are pushed to `main` and `.github/workflows/deploy.yml` keeps `ref: ${{ github.ref }}` on `actions/checkout@v6`.
- **Blank page or missing images:** Keep `base: './'` in `vite.config.ts` and ensure **Settings → Pages → Source** is set to **GitHub Actions**.
- **Admin Studio passphrase forgotten (local browser):** Clear the site's `localStorage` entry `mia_steel_admin_cred_v1` in browser DevTools to reset the local demo lock.

---

## License

This project is licensed under the **Apache License 2.0**. See the [LICENSE](./LICENSE) file for full details.

---

## Educational & Learning Project Notice (Not a Real Website)

**Important:** This website is built strictly for **educational, portfolio, and learning purposes**. It is **not a real commercial e-commerce business**.

- All **74 unique products, prices, stock badges, reviews, ratings, serial codes, and unit-economics figures** are illustrative demo data.
- The **Demo Visa (`•••• 4242`)** and **Demo Mastercard (`•••• 5555`)** checkout cards are **non-real sandbox displays** — no real card numbers, CVVs, or live charges are collected or processed.
- User accounts, order receipts, promo codes, and the **Admin Marketing Studio** are stored locally inside your browser (`localStorage` / `sessionStorage`) to demonstrate frontend architecture and security patterns. Before launching a real online store, real authentication, admin authorization, payment processing, inventory, and discount validation must run on a secure backend server.
