# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (Vite)
npm run build    # Production build
```

No test runner is configured.

## Architecture

This is a React 18 + Vite + TypeScript SPA for **ENSTOCK** — a mobile-first marketplace app for merchants in Réunion. The app is capped at `max-w-[430px]` to simulate a phone screen.

### Two parallel UI layers

**1. `src/imports/AccuelEnstock.tsx` — Figma export (homepage only)**
This is the home page (`/`), generated from Figma's code export. It uses **absolute pixel positioning throughout** — every section has a hardcoded `top-[Npx]` within a single large scrollable `MainContent` div. Key constraints:
- Moving any element requires cascading `top` updates on **all elements below it**.
- The `Container` wrapper uses `pt-[144px]` to push content below the fixed `Header`.
- Component functions (`Section`, `Section1`, `Section2`, etc.) are numbered sequentially from the Figma export and named generically — check their rendered content to identify them.
- Figma assets are imported as `figma:asset/<hash>.png` — resolved by a custom Vite plugin to `src/assets/<hash>.png`.
- SVG paths are stored in `src/imports/svg-a91dm2bmw9.ts` and referenced via `svgPaths.*`.
- Custom components added during development (`HeroSlideshow`, `AnnouncementBar`, `CategoryCarousel`, `NearbyMerchantsCarousel`) live inside this same file using `useState`/`useEffect`.

**2. `src/app/` — Standard React app (all other pages)**
Pages under `/dashboard`, `/products`, `/orders`, `/profile`, `/signup`, etc. use a normal component architecture with Tailwind utility classes and shadcn/ui.
- `DashboardLayout` wraps all merchant pages: sticky header with logo + `MobileNav` bottom bar.
- `MobileNav` uses `useLocation()` to highlight the active tab.
- Routing via `react-router` v7 defined in `src/app/routes.ts`.

### Design system tokens (both layers)
| Token | Value |
|---|---|
| Primary (teal) | `#009FB7` / `#009fb8` |
| Accent (coral) | `#FF7E5F` |
| Lime | `#A8E10C` |
| Text primary | `#0a0a0a` |
| Text secondary | `#717182` |
| Stars | `#FDC700` |

Font classes use Figma-specific names: `font-['Inter:Bold',sans-serif]`, `font-['Inter:Semi_Bold',sans-serif]`, `font-['Inter:Medium',sans-serif]`, `font-['Inter:Regular',sans-serif]`.

### Current section positions in `AccuelEnstock.tsx` (MainContent coordinate space)

| Section | `top` | height |
|---|---|---|
| HeroSlideshow | -2px | 330px |
| Section (CategoryCarousel) | 404px | 200px |
| Section1 (Offres du jour) | 620px | 484px |
| NearbyMerchantsCarousel | 1114px | 280px |
| Section2 | 1410px | 484px |
| Section3 | 1862px | 484px |
| WhyChooseSection | 2354px | 613px |
| Section4 | 2968px | 302px |
| BottomNav (in-page) | 3378px | 73px |
| MainContent height | — | 3460px |
| Container height (`pt-[144px]` + MainContent) | — | 3604px |

When changing any section's height, apply the delta to **every** `top` value below it, plus `MainContent` height and `Container` height.

### Header structure (3 layers, total 144px)
1. `AnnouncementBar` — scrolling ticker (36px)
2. `Container81` — logo centred + hamburger left + bell/cart right (56px)
3. Search row — location chip + search field + filter button (52px)

`Container` has `pt-[144px]` to clear the fixed header.
