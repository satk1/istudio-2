
# The Illu Studio — Premium Landing Page

A cinematic, single-page experience for "The Illu Studio" with the tagline **"Every Frame, Illuminated."** Dark-luxury aesthetic, gold accents, glassmorphism, smooth-scroll storytelling, and an always-visible WhatsApp CTA.

## Brand System (set up once, used everywhere)

- **Colors** (HSL tokens in `index.css` + Tailwind):
  - Charcoal `#1C2333`, Near-black `#0D1017`, Ivory `#F5F5F0`
  - Gold `#C9A84C`, Champagne `#E8C97A`, Silver `#A0A8B0`
  - WhatsApp green `#25D366`
- **Fonts** (Google Fonts, preloaded in `index.html`):
  - Headings: Cormorant Garamond + Playfair Display
  - Body: Inter
  - Accent labels: Space Grotesk
- **Logo**: uploaded "The Illu Studio" mark used in navbar + footer
- **Dark mode default**, light mode toggle in navbar

## Page Sections

1. **Navbar** — transparent → frosted glass on scroll, logo left, nav center (Services / Portfolio / About / Process / Contact), gold shimmer "Book a Session" pill right, dark/light toggle, mobile full-screen overlay menu with staggered links.

2. **Hero** (100dvh, dark)
   - Cinematic Unsplash background + dark gradient overlay
   - p5.js golden bokeh particle canvas (60fps)
   - Glowing CSS gold lens orb (replaces Spline for perf — can swap in later)
   - Label "Premium Visual Studio · Hyderabad", split-text H1 "Every Frame, Illuminated.", subtext, two CTAs (Explore Work / Book Free Session)
   - Bouncing gold scroll chevron

3. **Marquee Trust Bar** — infinite scrolling gold text strip with edge fade masks.

4. **Services** (Ivory) — 6 glassmorphism cards (3-col → 2-col → 1-col), hover 3D tilt, gold shimmer image overlay, "Explore →" link. All 6 services with provided images and copy.

5. **Stats Counter** (dark) — 4 CountUp numbers on scroll: 500+ Events, 1000+ Hours Edited, 200+ Brands, 5★ Rating.

6. **Portfolio Gallery** (Ivory) — filter pills (All / Weddings / Corporate / Celebrations / Content), masonry grid of 9 images, Framer Motion layout animation, hover zoom + gold overlay + category badge, click-to-open lightbox.

7. **About** — 2-col: studio image with gold border glow + story copy, 3 icon feature rows (Award-Winning, Hyderabad-based, 500+ Projects).

8. **Process** (dark) — 4-step horizontal timeline (vertical on mobile) with GSAP ScrollTrigger drawing the connecting gold line: Consultation → Planning → Shoot → Deliver.

9. **Testimonials** — auto-playing carousel of 3 glass cards with avatars, quotes, 5-star ratings, hover lift.

10. **Contact & CTA** (dark) — animated gold gradient border around CTA box, big headline, three contact blocks (WhatsApp +91 98856 77478, hello@theillustudio.com, Hyderabad map link), glassmorphism contact form (Name, Email, Phone, Service dropdown, Message) with zod validation and inline error shake, social row.

11. **Footer** — 3 columns: logo + tagline + copyright, quick links, contact info + social icons (Instagram, Threads, YouTube, X, WhatsApp). Thin gold divider.

## Always-Visible Floating Elements

- **WhatsApp FAB** — fixed bottom-right, green circle with pulsing gold ring, hover expands to "Chat with Us 💬", opens `wa.me/919885677478?text=Hi%20The%20Illu%20Studio!%20I%27d%20like%20to%20book%20a%20session.`
- **Custom gold cursor** (desktop only) — small dot + lagging ring, expands on interactive hover.
- **Scroll progress bar** — thin gold line at top of viewport.

## Animation & Performance

- Framer Motion: staggered reveals, page-load cascade (logo → nav → hero text)
- GSAP + ScrollTrigger: process timeline gold line draw, pinned reveals
- Lenis smooth scroll (lerp 0.1)
- p5.js bokeh canvas in hero only
- All animations GPU-only (transform/opacity), `prefers-reduced-motion` disables them
- Lazy-load Unsplash images with blur-up placeholders

## SEO & Meta

- `<title>The Illu Studio | Every Frame, Illuminated</title>`
- Meta description, OG tags (title, description, image = hero), Twitter card
- Preloaded Google Fonts, semantic HTML5, ARIA labels on icon buttons

## Responsive

- Mobile (<640): 1-col services, vertical timeline, hamburger menu, hero text scales
- Tablet (640–1024): 2-col services, 2-col gallery
- Desktop (>1024): 3-col services, masonry gallery, horizontal timeline

## Technical Notes

- Stack is **React 18 + Vite + Tailwind + shadcn/ui** (not Next.js as in brief). I'll adapt:
  - `<img loading="lazy">` with low-res blur placeholders instead of `next/image`
  - React Router stays as-is
  - Logo copied to `src/assets/logo.png` and imported as ES module
- New deps: `framer-motion`, `gsap`, `p5`, `@studio-freight/lenis`, `react-countup`, `react-intersection-observer`, `vanilla-tilt`, `zod`, `react-hook-form`, `@hookform/resolvers`, `lucide-react` (already present)
- Spline 3D orb deferred — replaced with a high-quality CSS/canvas glowing lens. Easy to swap in `@splinetool/react-spline` later.
- Files created: `Index.tsx` rewritten as composition of section components in `src/components/sections/` (Navbar, Hero, Marquee, Services, Stats, Portfolio, About, Process, Testimonials, Contact, Footer) + `src/components/floating/` (WhatsAppFab, CustomCursor, ScrollProgress) + `src/components/effects/` (BokehCanvas, GoldOrb).
