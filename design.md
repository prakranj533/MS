# M-Swasth Design System & Strategy

## A. Brand Experience Vision

M-Swasth is reimagined as India's category-defining digital healthcare platform — a scalable ecosystem for Bharat. The experience communicates **trust, scale, warmth, and modernity** within 5 seconds.

**Emotional promise:** "Healthcare that reaches every Indian, wherever they are."

Globally polished, deeply Indian — inclusive, multilingual, accessible, non-intimidating.

## B. Core Creative Direction

**Visual philosophy:** *Calm authority meets warm humanism.*

- Premium but approachable — clean surfaces, generous whitespace, elegant hierarchy
- Modern but timeless — no gimmicks, no glassmorphism, no neon gradients
- Clinical but not cold — warm ivory backgrounds, soft teal accents, human typography
- India-first, globally polished — multilingual-ready, mobile-first

## C. Inspiration Synthesis

**From reference images:**
- Image 1 (Medica Help): Teal palette, card services, stat badges, warm CTA accents
- Image 2 (2Passe): Step cards, app mockup, state map visualization, timeline layout
- Image 3 (Nova Super): Muted clinical palette, illustration icons, clean grid, soft shadows
- Image 4 (ProHealth): Gradient hero, stats overlay, editorial layout, department cards

**From global benchmarks (Hims, One Medical, Carbon Health, Forward):**
- Clean product storytelling + editorial composition
- Frictionless navigation + trust-first UX
- Modern minimalism + strong typography
- Futuristic-but-human + product-grade components

## D. Information Architecture

```
Home → Hero / Trust Strip / 3 Pillars / How It Works / Specialties / Impact / Presence / Testimonials / Partners / FAQ / CTA
About → Story / Mission & Vision / Core Values
How It Works → 6-Step Journey / Compliance
Services → Service Cards / Specialties Grid (22+)
Impact → Metrics Dashboard / State Presence
Partners → Categories / Contact CTA
Testimonials → Patient Stories
FAQ → Accordion (10 questions)
Contact → Info / Enquiry Form
```

## E. Homepage Sections

1. **Hero** — Deep teal gradient, abstract network SVG, headline + badge + 2 CTAs, floating animated icons
2. **Trust Strip** — 4-badge floating card (ISO 27001, NABH, MoHFW, 25+ States)
3. **3 Pillars** — Virtual OPD, Preventive Care, Micro-Insurance cards
4. **How It Works** — 4 steps with numbered cards and connecting lines
5. **Specialties** — 12 specialty icon cards + 13 language chips
6. **Impact Metrics** — Dark section, 6 animated counters
7. **Presence Map** — 21 state pills in responsive grid
8. **Testimonials** — 3-story carousel with quotes and ratings
9. **Partners** — 8 partner category cards
10. **FAQ Preview** — 5-question accordion with CTA to full FAQ
11. **Final CTA** — Brand-800 rounded card with dual CTAs

## F. Visual Design System

**Colors:**
- Brand 500 `#14b8a6` — Primary
- Brand 700-900 `#0f766e` → `#134e4a` — Hero gradient, dark sections
- Brand 50 `#f0fdfa` — Card fills
- Warm 400 `#fbbf24` — Stars, accents
- Charcoal 950 `#121214` — Footer
- Ivory `#faf9f7` — Page background

**Typography:** Inter (Google Fonts), `letter-spacing: -0.02em` on headings
- Display XL: `clamp(3rem, 6vw, 5.5rem)`
- Display LG: `clamp(2.5rem, 5vw, 4rem)`
- Body: `1rem` base, `1.125rem` lead

**Spacing:** Section py-20→32, px-4→16, max-width 1440px
**Radius:** Buttons xl (0.75rem), Cards 2xl (1rem), Large CTAs 3xl (1.5rem)
**Shadows:** soft → medium → lift (progressive elevation on hover)

## G. Motion System

- Scroll reveal: fade up + translateY, 0.6s, expo-out easing `cubic-bezier(0.16, 1, 0.3, 1)`
- Stagger: 0.1s per item
- Card hover: shadow-lift + translateY(-4px), 0.3s
- Counter: 2s count-up with custom cubic ease
- Accordion: height auto + opacity, 0.3s
- Mobile menu: slide from right, 0.35s
- Hero icons: float loop y:0→-8→0, 4s infinite

All use Framer Motion `whileInView` with `viewport={{ once: true }}`. Respects `prefers-reduced-motion`.

## H. Mobile-First Responsive

- Hero: full vh, text via clamp(), CTAs stack on mobile
- Nav: hamburger below lg, slide-from-right menu
- Cards: 1→2→3→4-6 columns
- Metrics: 2→3→6 columns
- Touch targets: min 44px

## I. Content Direction

Voice: Clear over clever, warm over clinical, confident but humble, action-oriented CTAs.

## J. Conversion Strategy

- Primary CTA: "Book a Consultation" (repeated in hero, nav, final CTA)
- Secondary CTA: "Partner With Us" (for institutions)
- Trust strip immediately below hero for instant credibility
- FAQ preview addresses objections before final CTA
- Contact page has interest selector for routing

## K. Accessibility & Trust

- WCAG 2.1 AA compliant color contrast
- Focus rings on all interactive elements (`focus:ring-2 focus:ring-brand-500`)
- `prefers-reduced-motion` support
- Semantic HTML structure
- Alt text ready for images
- ISO 27001, NABH, MoHFW badges for regulatory trust

## L. Frontend Implementation

- Next.js 14 App Router, static export
- Tailwind CSS 3.4 with custom design tokens
- Framer Motion for animations
- Lucide React for icons
- Inter font via next/font/google
- Component-based architecture with shared PageHeader

## M. Master Build Prompt

Build a Next.js 14 healthcare website for M-Swasth using:
- Tailwind CSS with custom brand color scale (teal 50-900)
- Framer Motion scroll-reveal animations
- Inter font family
- Glassmorphism-free, premium card system with soft shadows
- Dark teal hero with abstract SVG network visualization
- Animated number counters on scroll
- Responsive mobile-first grid layouts
- Accessible focus states and reduced-motion support
- No stock photos, abstract visual storytelling only
