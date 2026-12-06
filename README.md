# Shree Radha Engineering — Website

One-page website for Shree Radha Engineering (Industrial & Aluminium Roofing Solutions).
Built with **Next.js 16 (App Router) + Motion (Framer Motion) + Lenis** smooth scroll, TypeScript.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export into out/
```
`out/` is a plain static site: deploy it to Vercel, Netlify, GitHub Pages, cPanel, or as a sub-folder of another site
(asset paths are relative).

## Edit content
- Contact details (phone, email, WhatsApp): `components/data.ts` → `CONTACT`
- Services, sectors, process steps, projects, "why us": `components/data.ts`

## Photos (put in `public/images/`)
| File | Where it shows |
|---|---|
| `hero.jpg` | Full-screen hero, behind the animated roof |
| `about.jpg` | About section |
| `service-1.jpg` … `service-5.jpg` | Floating preview when hovering each service |
| `sector-airport.jpg`, `sector-industrial.jpg`, `sector-infra.jpg` | Sector cards |
| `project-1.jpg` … `project-6.jpg` | Selected Work (missing ones are hidden automatically) |

## Motion
Preloader with seam wipe · canvas standing-seam roof that catches light from the cursor · masked line/word reveals ·
scroll-lit About statement · velocity-reactive marquee · service rows with cursor-following preview · sticky horizontal
Sectors · scroll-drawn process line · clip-path image reveals with parallax · magnetic buttons · custom cursor ·
hide-on-scroll nav · full-screen mobile menu. Respects `prefers-reduced-motion`.

## Structure
- `app/` — layout, page, global CSS
- `components/` — `Site.tsx` (shell), `chrome.tsx` (loader, cursor, nav, WhatsApp), `Hero.tsx`, `sections.tsx`, `ui.tsx`, `data.ts`
- `static-version/` — earlier plain HTML + GSAP version, kept for reference
