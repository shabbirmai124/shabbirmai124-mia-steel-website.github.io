# MIA STEEL

> Built for altitude.

An interactive product landing page for the **MIA STEEL** insulated stainless steel flask. Built with **React 19, TypeScript, WebGL2, GSAP, Lenis, and Vite**, designed as a fast, zero-backend static site ready for free hosting on **GitHub Pages**.

**Live Site:** [https://shabbirmai124.github.io/shabbirmai124-mia-steel-website.github.io/](https://shabbirmai124.github.io/shabbirmai124-mia-steel-website.github.io/)  
**Repository:** [https://github.com/shabbirmai124/shabbirmai124-mia-steel-website.github.io](https://github.com/shabbirmai124/shabbirmai124-mia-steel-website.github.io)

---

## Features

- **Shaded WebGL2 Alpine Hero** — Custom procedural WebGL2 terrain shader paired with interactive pointer tilt, contact shadows, and quick finish switching.
- **Pinned Multi-Angle Showcase** — Scroll-scrubbed 4-stage editorial gallery powered by GSAP `ScrollTrigger` and smooth Lenis scrolling (`Alpine Sage Matte`, `Made for the Outside`, `Machined Steel Collar`, and `All-Day Carry`).
- **Thermal Comparison Slider** — Accessible, draggable, and keyboard-navigable split view comparing 24-hour cold retention (`4°C`) and 12-hour heat retention (`85°C`) with segmented quick toggles.
- **Editorial Craft Bento & CAD Cutaway** — Asymmetric 3-tile section featuring a live WebGL2 cutaway schematic canvas that updates dimensions dynamically for the selected bottle size.
- **Finish & Size Configurator** — Interactive product selector with live pricing, weight, diameter, and height specs.
- **Persistent Order Bag Drawer** — Slide-over cart drawer with quantity controls, free shipping progress (`$60` threshold, `$6` flat fee otherwise), simulated order confirmation reference, and `localStorage` persistence (`mia_steel_bag_v1`).
- **Light & Dark Theme Toggle** — Defaults to light mode with instant `data-theme` switching, bundled local fonts (`DM Sans`, `DM Mono`), and reduced-motion respect.

---

## Product Specifications

| Size | Price | Weight | Diameter | Height |
| :--- | :--- | :--- | :--- | :--- |
| **750 ml** | $42 | 440 g | 82 mm | 254 mm |
| **950 ml** | $48 | 520 g | 88 mm | 278 mm |
| **1.2 L** | $54 | 610 g | 94 mm | 302 mm |

**Available Finishes:**
- **Alpine Sage** (`#48634B`) — Matte Powder Coat
- **Basalt Black** (`#222624`) — Anodized Matte Coat
- **Glacier Silver** (`#B4BDB8`) — Satin Brushed Steel

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **UI Framework** | React 19 + TypeScript |
| **Build Tool** | Vite 8 (`base: '/shabbirmai124-mia-steel-website.github.io/'`) |
| **Graphics** | Native WebGL2 (`heroCanvas.ts`, `specsCanvas.ts`) |
| **Animation & Scroll** | GSAP 3 (`ScrollTrigger`) + Lenis |
| **Typography** | Self-hosted `DM Sans` & `DM Mono` (`.ttf`) |
| **Hosting & CI/CD** | GitHub Pages + GitHub Actions |

---

## Project Structure

```text
shabbirmai124-mia-steel-website.github.io/
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy workflow
├── public/
│   ├── .nojekyll                  # Disables Jekyll processing on GitHub Pages
│   ├── favicon.svg                # Site icon
│   └── assets/aistudio/           # Static public assets
├── src/
│   ├── assets/fonts/              # Self-hosted DM Sans & DM Mono font files
│   ├── styles/main.css            # Global design tokens, themes, and responsive layout
│   ├── webgl/
│   │   ├── heroCanvas.ts          # WebGL2 alpine contour terrain renderer
│   │   └── specsCanvas.ts         # WebGL2 dynamic CAD cutaway schematic renderer
│   ├── App.tsx                    # Main landing page, configurator, showcase & cart drawer
│   ├── main.tsx                   # React root entry point
│   └── vite-env.d.ts              # Vite TypeScript declarations
├── index.html                     # HTML entry point & Open Graph metadata
├── metadata.json                  # Project metadata
├── package.json                   # Dependencies and npm scripts
├── tsconfig.json                  # Strict TypeScript configuration
└── vite.config.ts                 # Vite build & dev server configuration
```

---

## Local Development

**Prerequisites:** [Node.js](https://nodejs.org/) 22+ (or 20+) and npm.

```bash
# 1. Clone the repository
git clone https://github.com/shabbirmai124/shabbirmai124-mia-steel-website.github.io.git
cd shabbirmai124-mia-steel-website.github.io

# 2. Install dependencies
npm install

# 3. Start the development server (http://localhost:3000)
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite dev server on `0.0.0.0:3000` |
| `npm run lint` | Runs strict TypeScript type-checking (`tsc --noEmit`) |
| `npm run build` | Builds the optimized static bundle into `dist/` |
| `npm run preview` | Previews the production `dist/` build locally |

---

## Hosting on GitHub Pages

This repository is pre-configured to build and publish automatically with **GitHub Actions** using `base: '/shabbirmai124-mia-steel-website.github.io/'` in `vite.config.ts`, a SHA-256-compatible `git clone` checkout step in `.github/workflows/deploy.yml`, and a `.nojekyll` marker so all styles, scripts, fonts, and icons load correctly on GitHub Pages.

### First-Time Setup

1. Push your latest changes to the `main` branch on GitHub.
2. Go to your repository on GitHub and open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Open the **Actions** tab to watch the **Deploy Vite site to Pages** workflow run (it clones the repo, sets up Node.js 22, installs dependencies, runs `npm run lint`, builds `dist/`, and deploys to GitHub Pages).
5. Once complete, your site is live at:  
   **`https://shabbirmai124.github.io/shabbirmai124-mia-steel-website.github.io/`**

You can also trigger a deployment manually anytime from **Actions → Deploy Vite site to Pages → Run workflow**.

### Troubleshooting

- **Blank page or missing assets on GitHub Pages:** Ensure `vite.config.ts` keeps `base: '/shabbirmai124-mia-steel-website.github.io/'` (matching the repository name) and has only one `export default defineConfig(...)` block, and that **Settings → Pages → Source** is set to **GitHub Actions** (not "Deploy from a branch").
- **Workflow fails during deployment:** Confirm **Settings → Actions → General → Workflow permissions** allows read/write or Pages token permissions, and that `main` matches your default branch name in `.github/workflows/deploy.yml`.

---

## License

This project is licensed under the **Apache License 2.0**. See the [LICENSE](./LICENSE) file for full details.
