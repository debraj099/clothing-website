# Arch march. — Cinematic Hoodie Showcase

A premium, cinematic streetwear showcase website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. The site features scroll-driven frame-sequence animations that transition between four hoodie products in a film-like experience.

---

## ✨ Features

- **Cinematic Scroll Animation** — Scroll through 360 sequential JPG frames (split across 3 transition folders) rendered on an HTML5 Canvas, creating a smooth product-reveal animation.
- **Preloader with Progress Bar** — All 360 frames are pre-cached in the browser before the site launches, with a live ASCII-style progress bar.
- **Narrative Text Overlays** — Product story text (headline + description) fades in and out at precise scroll percentages, synced with the canvas animation.
- **Final CTA** — A "Find your identity" call-to-action fades in at the very end of the animation, anchored to the bottom-left of the screen.
- **Shop Page** — A dedicated `/shop` page lists all four hoodies with images, prices, descriptions, and a "Buy Now" button.
- **Search** — The header includes a collapsible live search bar that filters products and navigates directly to the relevant product anchor on the shop page.
- **Custom Magnetic Cursor** — A smooth, spring-animated circular cursor that expands to display "View" when hovering over interactive elements (desktop only).
- **Scroll Hint** — An animated scroll indicator appears on load and disappears once the user begins scrolling.
- **Newsletter Footer** — A minimal dark footer with email subscription form, shop links, and social media links.
- **Responsive Design** — Fully responsive across mobile and desktop with graceful layout adjustments.

---

## 🛍️ Products

| Product | Price | Description |
|---|---|---|
| **Archangel Hoodie** | $140 | Winged artwork representing courage, freedom, and fearless individuality |
| **Celestial Hoodie** | $150 | Minimal design blending cosmic inspiration with limitless creativity |
| **Blast Hoodie** | $135 | Underground street culture, graffiti energy, acid-washed finish |
| **Eclipse Hoodie** | $145 | Tech-wear aesthetics with stealth-inspired silhouette |

---

## 🗂️ Project Structure

```
clothing website/
├── public/
│   └── frames/
│       ├── 1-2/          # 120 JPG frames (Archangel → Celestial transition)
│       ├── 2-3/          # 120 JPG frames (Celestial → Blast transition)
│       └── 3-4/          # 120 JPG frames (Blast → Eclipse transition)
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout — loads fonts, mounts CustomCursor
│   │   ├── page.tsx      # Home page — orchestrates all components & scroll logic
│   │   ├── globals.css   # Global base styles
│   │   └── shop/
│   │       └── page.tsx  # Shop page — product grid with images and buy buttons
│   └── components/
│       ├── CustomCursor.tsx      # Spring-animated custom cursor with hover expand
│       ├── FinalCTA.tsx          # "Find your identity" CTA that fades in at 93–98% scroll
│       ├── Footer.tsx            # Dark footer with newsletter, shop links, socials
│       ├── Header.tsx            # Fixed glassmorphism navbar with collapsible search
│       ├── NarrativeSection.tsx  # Scroll-synced product story text overlays
│       ├── Preloader.tsx         # Frame pre-caching screen with ASCII progress bar
│       ├── ProductScroll.tsx     # 800vh scroll container + HTML5 Canvas renderer
│       └── ScrollHint.tsx        # Animated scroll indicator (hides after 60px scroll)
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## ⚙️ How It Works — Step by Step

### 1. Preloader
When the app loads, `Preloader.tsx` takes over the full screen. It sequentially fetches all **360 frames** (in chunks of 20 to avoid browser lockup) and shows a real-time ASCII-style progress bar. Once 100% is loaded, the preloader fades out and the main site appears.

### 2. Frame Paths
`page.tsx` pre-generates the 360 frame paths using `useMemo`:
```
/frames/1-2/ezgif-frame-001.jpg  →  /frames/1-2/ezgif-frame-120.jpg  (frames 0–119)
/frames/2-3/ezgif-frame-001.jpg  →  /frames/2-3/ezgif-frame-120.jpg  (frames 120–239)
/frames/3-4/ezgif-frame-001.jpg  →  /frames/3-4/ezgif-frame-120.jpg  (frames 240–359)
```

### 3. Canvas Animation (`ProductScroll.tsx`)
- An `800vh` tall `<section>` creates the scroll distance.
- The inner `<div>` is `sticky`, so the `<canvas>` stays full-screen while the user scrolls.
- `useScroll` from Framer Motion tracks scroll progress (`0` → `1`) relative to this container.
- `useTransform` maps scroll progress to a frame index (0–359).
- A `requestAnimationFrame` loop reads the current frame index and draws the correct image onto the canvas every frame.
- The canvas uses a **blurred background + contain foreground** rendering strategy: the product image fills the canvas with a dark blurred version as the background, and a crisp "object-contain" version is drawn on top — eliminating black bars on any screen ratio.

### 4. Scroll → Frame Mapping

| Scroll % | Action |
|---|---|
| 0–30% | Archangel hoodie is displayed (frame 0) |
| 30–45% | Transition 1→2 plays (frames 0–119) |
| 45–55% | Celestial hoodie is displayed (frame 119) |
| 55–70% | Transition 2→3 plays (frames 119–239) |
| 70–80% | Blast hoodie is displayed (frame 239) |
| 80–90% | Transition 3→4 plays (frames 239–359) |
| 90–100% | Eclipse hoodie is displayed (frame 359) |

### 5. Narrative Text Overlays (`NarrativeSection.tsx`)
Each product section has a corresponding `NarrativeSection` positioned `fixed` on screen. It uses `useScroll` (also scoped to the `800vh` container ref) and `useTransform` to fade in/out within its specific scroll range. The 20% edges of each range are used for smooth fade transitions.

| Scroll Range | Content |
|---|---|
| 0–15% | "Streetwear Built for Identity" (brand intro, left-aligned) |
| 15–28% | "ARCHANGEL HOODIE" (right-aligned) |
| 45–55% | "CELESTIAL HOODIE" (right-aligned) |
| 70–80% | "BLAST HOODIE" (left-aligned) |
| 90–94% | "ECLIPSE HOODIE" (left-aligned) |

### 6. FinalCTA (`FinalCTA.tsx`)
At 93–98% scroll progress, a persistent "Find your identity" overlay fades in at the bottom-left of the screen. It includes an **Explore Collection** button linking to `/shop`. It is rendered *inside* the `ProductScroll` sticky div so it naturally scrolls up with the hoodie image when the 800vh section ends.

### 7. Header (`Header.tsx`)
A glassmorphism navbar (`backdrop-blur`, semi-transparent border) is fixed at the top of the page. It contains:
- **Brand name** ("Arch march.") linking to `/`
- **Navigation links** (Home, Shop, About — hidden on mobile)
- **Collapsible search** — clicking the search icon animates a text input in. Typing filters the four hoodies and clicking a result navigates to `/shop#productId`.

### 8. Shop Page (`/shop`)
A clean product listing page with each hoodie displayed in an alternating image + info layout. Features:
- Scroll-triggered fade-in animations (`whileInView`) for each product row
- Rounded image cards (`rounded-3xl`) with a hover zoom effect
- Price, description, and a "Buy Now" button per product
- Anchor IDs (`#archangel`, `#celestial`, etc.) for direct deep-linking from search

### 9. Footer (`Footer.tsx`)
A minimal dark footer that appears below the 800vh scroll section in normal document flow, featuring:
- Newsletter email subscription form
- Shop links (All Products, New Arrivals, Accessories)
- Social links (Instagram, Twitter/X, TikTok)
- Copyright notice with Privacy Policy and Terms of Service links

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm (included with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd "clothing website"

# 2. Install dependencies
npm install
```

### Adding Frame Assets
The site requires **360 animation frames** placed in the `public/frames/` directory:

```
public/frames/
├── 1-2/
│   ├── ezgif-frame-001.jpg
│   ├── ezgif-frame-002.jpg
│   └── ... (up to ezgif-frame-120.jpg)
├── 2-3/
│   ├── ezgif-frame-001.jpg
│   └── ... (up to ezgif-frame-120.jpg)
└── 3-4/
    ├── ezgif-frame-001.jpg
    └── ... (up to ezgif-frame-120.jpg)
```

> **Note:** Each folder contains exactly **120 JPG frames** named `ezgif-frame-001.jpg` through `ezgif-frame-120.jpg`. These are the individual animation frames extracted from a GIF or video for each product transition.

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm run start
```

---

## 🧰 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org/) | 14.2.x | React framework, routing, SSR |
| [TypeScript](https://www.typescriptlang.org/) | ^5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | ^3.4 | Utility-first styling |
| [Framer Motion](https://www.framer-motion.com/) | ^12 | Scroll animations, transitions, spring physics |
| [Lucide React](https://lucide.dev/) | ^0.577 | Icon set (Search, X) |
| HTML5 Canvas API | — | High-performance frame rendering |
| Google Fonts | — | Inter (sans-serif) + Playfair Display (serif) |

---

## 📄 License

This project is private. All rights reserved © Arch march.
