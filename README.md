# Shree Radha Engineering — Website

Premium one-page website for Shree Radha Engineering (Industrial & Aluminium Roofing Solutions).
Plain HTML/CSS/JS with GSAP + ScrollTrigger + Lenis (bundled in `vendor/`) — host on GitHub Pages, Netlify, Vercel or any web host.

## Motion
Preloader with seam wipe · interactive canvas standing-seam roof that catches light from the cursor · masked line/word reveals · scroll-lit About statement · velocity-reactive marquee · service rows with cursor-following preview · pinned horizontal Sectors · scroll-drawn process line · clip-path image reveals with parallax · magnetic buttons · custom cursor · hide-on-scroll nav · full-screen mobile menu. Honours `prefers-reduced-motion`.

## Photos (put in `images/`)
| File | Where it shows | Best photo |
|---|---|---|
| `hero.jpg` | Full-screen top banner | Wide shot of a big finished roof / airport |
| `about.jpg` | About section (portrait) | Team on site / installation close-up |
| `sector-airport.jpg` | Sectors – Airports | Airport roof |
| `sector-industrial.jpg` | Sectors – Industrial | Factory / warehouse roof |
| `sector-infra.jpg` | Sectors – Infrastructure | Large-span project |
| `service-1.jpg` … `service-5.jpg` | Floating preview when hovering each service | One photo per service |
| `project-1.jpg` … `project-6.jpg` | Selected Work (staggered layout) | Best project photos (missing ones hide automatically) |

Edit each gallery `<figcaption>` in `index.html` with the project name and location.

## Contact details
- `index.html`: replace `[Phone Number]`, `[Email Address]`, `tel:+910000000000`, `mailto:info@example.com`, and `wa.me/910000000000` (2 places).
- `script.js`: set `WHATSAPP_NUMBER` (the enquiry form sends to WhatsApp).
