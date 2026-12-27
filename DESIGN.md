# Hookline Media — Style Reference & Design System

> **Design Source Note:** This direction is derived from the user-supplied benchmarks (`basement.studio`, `studiomaydit.com`, `refokus.com`) and existing `hookline-media` brand tokens. Optional UXKIN MCP is not connected, so live external site tokens were not inspected.

## Project & UX Blueprint (`web-project-brainstorming`)

- **Audience:** Coaches, creators, consultants, and high-ticket service brands tired of managing disconnected freelancers.
- **Core Value:** Turn social profiles into a predictable client engine through done-for-you Social Media Marketing, Management & Short-Form Content Production (60 min/wk client filming input → Reels, authority posts, consistent publishing, and inbound DM leads).
- **Archived Offers:** Non-SMM services (SEO, Funnels, AI Automation) are preserved in `src/data/archivedServices.ts` for future activation and intentionally excluded from the live page.
- **Primary Conversion Goal:** Free Growth Audit booking (`#book` / `BookingModal`), backed by a low-friction secondary capture (Exit-Intent Growth & AI System Blueprint).
- **Information Architecture & Flow:**
  1. Sticky Navbar → quick section anchors + 1 primary CTA
  2. Hero (trust badge + single H1 + dual CTAs + interactive 4-stage pipeline → Booked Call)
  3. Metrics Strip (4 concise stats)
  4. Problem vs. Solution (Fragmented Way vs. Hookline Media Way)
  5. 4-Pillar System (interactive tabs + spotlight + 2×2 bento overview)
  6. Before & After Transformations (3 niche cards + screenshot dropzones)
  7. Work Samples Gallery (filterable tabs + 9:16/16:9 previews + lightbox modal)
  8. Client Testimonials (3 video placeholder slots + 4 text cards)
  9. 4-Step Process (`01 Audit & Map` → `04 Optimize & Scale`)
  10. Interactive FAQ Accordion (4 buyer objections)
  11. Final CTA Banner + Booking Form (`BookingModal` shares the same Zod-validated form)
  12. Smart Exit-Intent Popup (desktop mouse-leave after 15s / mobile non-blocking bottom sheet)
  13. Cookie Notice Bar (bottom-left) + Minimal Footer
- **SEO & Measurement Plan:** Single semantic `<h1>`, structured `<h2>`/`<h3>` order, `<title>` + meta description + canonical + Open Graph, JSON-LD `Organization` & `ProfessionalService`, commented placeholders for GA4, Microsoft Clarity, Meta Pixel, and B2B Visitor Identification.

---

## Tokens — Colors

| Role | Token / Class | Value | Where It Is Used |
| --- | --- | --- | --- |
| Background | `obsidian` (`bg-obsidian`) | `#09090B` | Page canvas, footer, inset code/form/readout surfaces |
| Surface (Card) | `surface` (`bg-surface`) | `#111114` | Elevated cards, navbar backdrop, modals, cookie bar |
| Surface (Hover/Active) | `surfaceHover` (`bg-surfaceHover`) | `#16161A` | Hovered sample/pillar cards, expanded FAQ items |
| Primary Text | `ink` (`text-ink`) | `#F4F4F5` | Headings, primary copy, active tabs, form input values |
| Muted Text | `muted` (`text-muted`) | `#A1A1AA` | Body descriptions, nav links, metadata, secondary labels |
| Primary Action / Accent | `lime.accent` (`bg-lime-accent`, `text-lime-accent`) | `#C6F135` | Primary CTAs, active indicators, section eyebrows, focus rings |
| Accent Hover | `lime.dark` (`hover:bg-lime-dark`) | `#a9d124` | Hover state for primary lime buttons |
| Hairline Border | `border-white/10` | `rgba(255,255,255,0.10)` | Structural dividers, card borders, header/footer rules |
| Strong Border | `border-white/15` / `white/25` | `rgba(255,255,255,0.15–0.25)` | Inputs, secondary buttons, hovered cards |
| Error / "Before" | `red-400` / `red-500/20` | Tailwind red-400/500 | Form validation errors, "The Fragmented Way" & "Before" states |
| Focus Ring | `:focus-visible` outline | `#C6F135` (2px, offset 2px) | Global keyboard accessibility focus indicator |

**Contrast check (verified mathematically against backgrounds):**
- `#F4F4F5` on `#09090B`: > 18:1 (AAA)
- `#A1A1AA` on `#09090B`: ~7.8:1 (AAA) · on `#111114`: ~7.3:1 (AAA)
- `#09090B` on `#C6F135`: ~15.4:1 (AAA)
- `#C6F135` on `#09090B`: ~15.4:1 (AAA)

---

## Tokens — Typography

- **Display / Headings (`font-sans`):** `Plus Jakarta Sans`, `Inter`, `system-ui`, `sans-serif` — tracking `-0.025em`
- **Body / UI (`font-body`):** `Inter`, `Plus Jakarta Sans`, `system-ui`, `sans-serif`
- **Metadata / Labels (`font-mono`):** system monospace for stage IDs, durations, technical tags

| Element | Size (Mobile → Desktop) | Weight | Line Height |
| --- | --- | --- | --- |
| Hero `<h1>` | `36px` (`text-4xl`) → `64px` (`lg:text-[64px]`) | `800` | `1.03` |
| Section `<h2>` | `30px` (`text-3xl`) → `48px` (`sm:text-5xl`) | `800` | `1.08` |
| Card `<h3>` | `18px–24px` (`text-lg`–`text-2xl`) | `700` | `1.25` |
| Body copy | `16px` (`text-base`) → `18px` (`sm:text-lg`) | `400` | `1.625` |
| Secondary / Card body | `14px` (`text-sm`) | `400–500` | `1.6` |
| Section eyebrow | `12px` (`text-xs`), uppercase, tracking `0.18em` | `700` | `1.2` |
| Wireframe micro-label | `11px` (`text-[11px]`) minimum for readable labels | `500–700` | `1.2` |

Body line length is constrained via `max-w-2xl` (~60–72 characters).

---

## Tokens — Spacing & Shapes

- **Spacing scale:** 4px/8px Tailwind grid (`p-4`–`p-10`, `gap-3`–`gap-12`).
- **Section vertical rhythm:** `py-20` (mobile) / `sm:py-28` (desktop).
- **Container width:** `max-w-7xl` (`1280px`) with `px-5 sm:px-8`; focused sections (`#faq`) use `max-w-4xl`; final CTA card uses `max-w-6xl`.
- **Corner radii:**
  - Buttons / filter pills / badges: `rounded-full`
  - Outer feature cards / modals: `rounded-2xl` (final CTA `rounded-3xl`)
  - Inner panels / inputs / nodes: `rounded-xl`
  - Small icon containers / tags: `rounded-lg` / `rounded-md`
- **Borders & depth:** Prefer `1px` hairline borders (`border-white/10`) over heavy drop shadows. Reserve subtle lime glow (`bg-lime-accent/[0.06] blur-[120px]`) strictly for the hero and final CTA accents.

---

## Components

- **Primary Button:** `rounded-full bg-lime-accent text-obsidian font-bold` → hover `bg-lime-dark -translate-y-0.5`, disabled `opacity-60 cursor-not-allowed`.
- **Secondary Button:** `rounded-full border border-white/15 bg-surface text-ink` → hover `border-white/30 bg-surfaceHover`.
- **Quiet / Text Action:** `text-lime-accent font-bold` → hover `opacity-80`.
- **Form Inputs & Selects:** `rounded-xl border border-white/15 bg-obsidian px-4 py-3 text-sm text-ink` → focus `border-lime-accent`, invalid `border-red-400/80` with `aria-invalid` + `aria-describedby` pointing to inline `role="alert"` message.
- **Cards:** `rounded-2xl border border-white/10 bg-surface` (no glassmorphism spam, no purple gradients).
- **Modals (Lightbox / Video / Booking / Exit-Intent):** Backdrop `bg-black/80 backdrop-blur-sm`, `role="dialog"`, `aria-modal="true"`, `Escape` key closes, click-outside closes, top-right circular close button.
- **Sticky Navbar:** `sticky top-0 z-50 h-[72px]`, requires `overflow-x: clip` (never `overflow-x: hidden`) on `html`/`body`.
- **Icons:** Single icon set — `lucide-react` exclusively (zero emoji icons).

---

## Layout & Breakpoints

- Mobile-first balanced responsive design:
  - Default `< 640px` (`sm`): single column, mobile hamburger menu, bottom-sheet exit offer (deferred when cookie bar is visible so overlays never collide).
  - `md` (`768px`): desktop navbar links, 2-column grids, centered exit-intent modal.
  - `lg` (`1024px`): 12-column asymmetric hero (7 copy / 5 pipeline), 3-column samples/video testimonials, 4-column metrics/process/text testimonials.
- `scroll-margin-top: 84px` on `section[id]` so anchor jumps clear the `72px` sticky header.

---

## Do's and Don'ts

- **Do** use `lime-accent` (`#C6F135`) strictly for primary actions, active indicators, checkmarks, and key accents.
- **Do** edit copy, samples, testimonials, nav links, and bottleneck options exclusively in `src/data/hookline.ts`.
- **Do** validate every lead form with Zod schemas in `src/schemas/forms.ts` and submit via `src/utils/tracking.ts`.
- **Do** respect `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">`.
- **Don't** add purple/cyan neon gradients, robot stock art, emoji icons, or gradient heading text.
- **Don't** fabricate client metrics, quotes, or live webhook success responses.
- **Don't** switch `html`/`body` from `overflow-x: clip` to `overflow-x: hidden` (breaks `position: sticky` in Chromium).

---

## Agent Prompt Guide

Read `DESIGN.md` before changing any UI. Keep every new component on `#09090B` / `#111114` / `#16161A` surfaces with `border-white/10` hairlines, `Plus Jakarta Sans` headings, `Inter` body copy, `lucide-react` icons, and `#C6F135` reserved for primary actions and active states. Put all editable content in `src/data/hookline.ts`, all form validation in `src/schemas/forms.ts`, and all analytics/webhook logic in `src/utils/tracking.ts`.

---

## Open Questions (Remaining Operator Inputs)

1. **Real Testimonials & Proof Assets:** Replace placeholders in `src/data/hookline.ts` (`VIDEO_TESTIMONIALS`, `TEXT_TESTIMONIALS`, `TRANSFORMATIONS`) and swap wireframe slots in `SamplesGallery.tsx` / `BeforeAfterShowcase.tsx` with verified client media (WebP/AVIF, explicit `width`/`height`, `loading="lazy"`).
2. **Live Webhook Endpoints:** Copy `.env.example` to `.env` (or add Vercel Environment Variables) and set `VITE_BOOKING_WEBHOOK_URL` and `VITE_EXIT_LEAD_WEBHOOK_URL` once Make / n8n / Zapier scenarios are configured.
3. **Consent-Gated Analytics:** Uncomment GA4 / Clarity / Meta Pixel in `index.html` only after adding live IDs and verifying regional cookie-consent compliance.
4. **Live Domain Check:** Confirm `https://hooklinemedia.com/` matches your final deployed Vercel domain so canonical and `og:image` URLs resolve properly.

## Resolved Design & Audit Items

- Generated `public/og-preview.png` (`1200×630`) in the Hookline Media dark editorial system and enabled `og:image` + `twitter:card` tags in `index.html`.
- Standardized inset panel opacities to `bg-obsidian/80` across `Hero.tsx`, `Navbar.tsx`, `FourPillarSystem.tsx`, `BeforeAfterShowcase.tsx`, and `SamplesGallery.tsx`.
- Raised all wireframe/badge micro-labels in `SamplesGallery.tsx` and `Testimonials.tsx` to `text-[11px]` minimum.
- Added reusable keyboard focus trap, scroll lock, and focus restoration hook (`src/hooks/useModalA11y.ts`) to `BookingModal`, `SamplesGallery` lightbox, `Testimonials` video modal, and desktop `ExitIntentPopup`.
- Added `"Other"` custom bottleneck option with Zod v4 `.superRefine()` validation and webhook forwarding (`custom_bottleneck` / `effective_bottleneck`).
