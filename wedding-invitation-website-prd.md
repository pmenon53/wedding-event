# 💍 Wedding Invitation Website — Product Requirements Document

**Version:** 1.0  
**Status:** Draft  
**Author:** Product Team  
**Last Updated:** June 2026

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Goals & Success Metrics](#2-goals--success-metrics)
3. [User Stories](#3-user-stories)
4. [Technical Architecture](#4-technical-architecture)
5. [Design System](#5-design-system)
6. [Section-by-Section Feature Specifications](#6-section-by-section-feature-specifications)
   - 6.1 [Name Entry Gate (Popup)](#61-name-entry-gate-popup)
   - 6.2 [Hero Section](#62-hero-section)
   - 6.3 [Countdown Timer](#63-countdown-timer)
   - 6.4 [Timeline & Venue Photos](#64-timeline--venue-photos)
   - 6.5 [Pre-Wedding Video](#65-pre-wedding-video)
   - 6.6 [Venue & Google Maps](#66-venue--google-maps)
   - 6.7 [RSVP Section](#67-rsvp-section)
7. [Personalization Engine](#7-personalization-engine)
8. [Animation & Motion Design](#8-animation--motion-design)
9. [Performance & Accessibility](#9-performance--accessibility)
10. [Deployment & Infrastructure](#10-deployment--infrastructure)
11. [Future Considerations](#11-future-considerations)
12. [Open Questions](#12-open-questions)

---

## 1. Executive Summary

A one-page, fully animated, personalized digital wedding invitation website that creates a bespoke experience for every guest. Upon opening the site, guests are greeted with a name-entry popup — once submitted, the entire page is dynamically personalized with their name woven into the copy, headings, and messaging. The site features cinematic scroll animations, falling flower petal particles, a live wedding countdown, a photo timeline, an embedded pre-wedding video, a venue section with Google Maps, and a closing RSVP form.

**Core Design Principle:** Every guest should feel like this website was built specifically for them — an intimate digital envelope before the event itself.

---

## 2. Goals & Success Metrics

### Primary Goals

- Deliver a premium, emotional experience to each guest that feels hand-crafted
- Communicate all wedding details clearly through visual storytelling (not bullet points or menus)
- Capture RSVP responses along with headcount for attendance planning
- Work beautifully on all screen sizes — mobile and desktop parity

### Success Metrics

| Metric | Target |
|--------|--------|
| Mobile Lighthouse Performance Score | ≥ 85 |
| Desktop Lighthouse Performance Score | ≥ 95 |
| Time to Interactive | < 3s on 4G |
| RSVP Completion Rate | > 70% of unique visits |
| Scroll Depth (reaching RSVP) | > 60% of visitors |
| Bounce Rate (post name entry) | < 15% |

---

## 3. User Stories

### Guest Stories

- **As a guest**, when I open the invitation link, I want to be asked my name immediately so the site can greet me personally.
- **As a guest**, I want the website to feel like it was made just for me — with my name in the welcome copy, the section titles, and the RSVP form.
- **As a guest**, I want to scroll through a beautiful, cinematic experience that tells the couple's story and builds emotional anticipation.
- **As a guest**, I want to see how many days are left until the wedding and feel the countdown building excitement.
- **As a guest**, I want to easily find the venue, see it on a map, get directions, and view photos so I know what to expect.
- **As a guest**, I want a smooth, clear RSVP experience where I can confirm my attendance and specify how many people I'm bringing.
- **As a guest on mobile**, I want the exact same beautiful experience as desktop — no content is cut off or awkward.

### Couple / Host Stories

- **As the couple**, we want RSVP data (name, attendance, headcount) collected and stored so we can plan attendance.
- **As the couple**, we want to set the wedding date once and have the countdown auto-calculate for all visitors.
- **As the couple**, we want to embed our pre-wedding video via a YouTube link so guests can relive the memories.
- **As the couple**, we want to be able to update venue photos, the YouTube link, and event details without touching the core codebase.

---

## 4. Technical Architecture

### 4.1 Recommended Tech Stack

The following choices are grounded in 2025–2026 production standards, specifically for premium single-page animated experiences:

#### Frontend Framework

**React 19 + Vite 6 + TypeScript**

- React 19's concurrent rendering ensures scroll animation frames don't block UI updates
- Vite 6 provides sub-second hot module replacement during development and optimized production builds with code-splitting
- TypeScript adds type safety for config-driven personalization (guest names, dates, venue details)
- Chosen over Next.js because the site is a purely static, client-rendered SPA — no SSR or routing is needed, and the overhead of a meta-framework is unjustified here

```
Project Structure:
/src
  /components
    /sections        → One file per section (Hero, Countdown, Timeline, etc.)
    /ui              → Reusable UI atoms (Button, Input, Modal)
    /particles       → Flower petal canvas component
  /hooks             → usePersonalization, useCountdown, useScrollAnimation
  /config            → weddingConfig.ts (single source of truth for all data)
  /styles            → globals.css, tokens.css
  App.tsx
  main.tsx
/public
  /images            → Couple photos, venue photos (optimized WebP)
  /assets            → SVG decorations, fonts
```

#### Styling

**Tailwind CSS v4**

- Utility-first CSS with zero runtime overhead
- v4's cascade layers and CSS variables eliminate specificity conflicts that are common in animation-heavy single-page sites
- Custom tokens (colors, font sizes, spacing) defined in `tailwind.config.ts` for consistency across all sections

#### Scroll & Smooth Scrolling

**Lenis v1.3 (from Darkroom Engineering)**

- The definitive smooth scroll library as of 2026 — ~3KB gzipped, zero dependency
- Replaces native browser scroll with a buttery physics-based inertia scroll (adjustable damping and duration)
- Runs on its own `requestAnimationFrame` loop that syncs perfectly with GSAP's ticker, preventing scroll jank
- Works with native browser APIs (Intersection Observer, `position: sticky`, anchor links) — unlike older solutions like Locomotive Scroll
- **Integration:** `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add(time => lenis.raf(time * 1000))`

#### Animation Engine

**GSAP 3.12+ with ScrollTrigger (free since 2024)**

- Industry gold standard for complex, timeline-based scroll animations
- ScrollTrigger handles all scroll-linked reveals, parallax, pinning, and scrubbing
- All major animation plugins (ScrollTrigger, MorphSVG, DrawSVG) are now included free in the core
- `@gsap/react` provides the `useGSAP` hook for safe, React-lifecycle-aware animation setup
- **Why not Framer Motion:** Framer Motion is excellent for React UI animations but makes continuous scroll scrubbing (timeline-linked to scroll position) significantly more verbose than GSAP. GSAP is the correct choice here because the site is a scroll-driven *experience*, not a UI-heavy application.

#### Particle Effects (Flower Petals)

**tsParticles v3 (via `@tsparticles/slim` bundle)**

- The most capable and actively maintained particle library for the web
- Supports custom image particles (SVG/PNG flower petal shapes), gravity, wind drift, opacity fade, and rotation
- `@tsparticles/slim` bundle is ~35KB gzipped — lighter than the full package
- Renders on an HTML5 `<canvas>` element, entirely GPU-composited, zero DOM thrashing
- Compatible with React via `@tsparticles/react` wrapper
- Configuration is JSON-based: petal count, size variance, fall speed, rotation, wind direction, and opacity are all tunable

#### Maps

**Google Maps Embed API (via `<iframe>`)** — recommended over JS API for this use case

- For a wedding invitation site, all that's needed is a styled map preview with a single marker and a "Get Directions" link
- The Embed API is completely free (no billing required, no API key needed for basic embeds)
- A single `<iframe>` embed from Google Maps takes 30 seconds to set up, requires no npm packages, has no API call limits, and loads the map asynchronously without blocking page render
- The JS API (`@vis.gl/react-google-maps`) is better suited for interactive, data-driven mapping applications and would introduce unnecessary complexity and billing risk here

#### RSVP Backend (Placeholder)

- The RSVP form is fully built on the frontend with all fields, validation, and state management
- The `onSubmit` handler is abstracted into a single `rsvpService.ts` file with a clear interface
- This file currently logs to console but is designed to be swapped for any backend: Supabase, Firebase, Google Sheets via API, Airtable, EmailJS, or a custom REST endpoint — without touching the UI components

```typescript
// rsvpService.ts — swap the body of this function to connect any backend
export async function submitRSVP(data: RSVPPayload): Promise<RSVPResult> {
  console.log('RSVP submitted:', data);
  // TODO: Connect backend here
  return { success: true };
}
```

### 4.2 Full Dependency List

```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "gsap": "^3.12.0",
    "@gsap/react": "^2.1.0",
    "lenis": "^1.3.0",
    "tsparticles": "^3.0.0",
    "@tsparticles/slim": "^3.0.0",
    "@tsparticles/react": "^3.0.0"
  },
  "devDependencies": {
    "vite": "^6.0.0",
    "@vitejs/plugin-react": "^4.0.0",
    "typescript": "^5.4.0",
    "tailwindcss": "^4.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0"
  }
}
```

### 4.3 Configuration File (Single Source of Truth)

All wedding-specific data lives in one file that the couple can edit without touching components:

```typescript
// src/config/weddingConfig.ts

export const weddingConfig = {
  couple: {
    name1: "Aisha",          // Partner 1 first name
    name2: "Rohan",          // Partner 2 first name
    fullNames: "Aisha & Rohan",
  },
  wedding: {
    date: "2026-12-05T18:00:00",  // ISO 8601 — drives countdown
    venue: {
      name: "The Grand Meridian",
      address: "123 Blossom Lane, Mumbai, India",
      googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=...",
      googleMapsLink: "https://maps.google.com/?q=...",
    }
  },
  media: {
    couplePhotos: [
      "/images/couple-1.webp",
      "/images/couple-2.webp",
      "/images/couple-3.webp",
    ],
    venuePhotos: [
      "/images/venue-1.webp",
      "/images/venue-2.webp",
      "/images/venue-3.webp",
    ],
    preweddingVideoId: "dQw4w9WgXcQ",  // YouTube video ID only
  },
  timeline: [
    { time: "6:00 PM", event: "Guests Arrive", detail: "Welcome drinks at the garden terrace" },
    { time: "7:00 PM", event: "Ceremony", detail: "Mandap ceremonies begin" },
    { time: "8:00 PM", event: "Dinner", detail: "Sit-down dinner reception" },
    { time: "10:00 PM", event: "Dancing", detail: "Open dance floor" },
  ]
};
```

---

## 5. Design System

### 5.1 Aesthetic Direction

**Classic Romantic Minimalism** — The visual language draws from archival film photography: warm champagne tones with deep shadows, deliberate whitespace, and a single bold typographic moment on the hero. The signature element is the *blurred photograph crossfade* on the hero — images softly dissolve into one another as petals drift across them, like a memory rather than a slideshow.

This avoids the three most common AI-design defaults:
- No cream-background + terracotta serif
- No dark background + acid-green accent
- No broadsheet newspaper grid layout

Instead: antique ivory meets deep charcoal, with a single rose-gold accent used only for names, highlights, and the RSVP CTA.

### 5.2 Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-ivory` | `#FAF6F0` | Primary background |
| `--color-parchment` | `#F0E8DC` | Section alt-background, card fills |
| `--color-charcoal` | `#2C2C2C` | Body text, primary dark |
| `--color-slate` | `#5A5A5A` | Subtext, captions, secondary labels |
| `--color-rose-gold` | `#C9A07A` | Accent — couple names, dividers, RSVP button |
| `--color-blush` | `#F0D8CC` | Soft highlights, particle tint overlay |
| `--color-white-glass` | `rgba(250,246,240,0.6)` | Glassmorphism cards over photo backgrounds |

### 5.3 Typography

Three font roles, all from Google Fonts (zero self-hosting required):

| Role | Font | Weight | Usage |
|------|------|--------|-------|
| **Display / Script** | `Cormorant Garamond` | 300 Italic | Couple names, large decorative headings |
| **Headline Serif** | `Playfair Display` | 400, 700 | Section headings, timeline event names |
| **Body / Utility** | `Jost` | 300, 400 | Body copy, captions, form labels, countdown digits |

**Why this combination:**
- Cormorant Garamond at light italic weight reads as calligraphic without the legibility penalty of true script fonts — it works beautifully at all screen sizes
- Playfair Display's high-contrast serifs carry section weight without competing with the display face
- Jost's geometric sans-serif keeps utility text clean and modern, preventing the UI from feeling entirely historical

```css
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,300;1,400&family=Playfair+Display:wght@400;700&family=Jost:wght@300;400&display=swap');

:root {
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body: 'Jost', system-ui, sans-serif;
}
```

### 5.4 Type Scale

| Name | Size | Font | Usage |
|------|------|------|-------|
| `hero-name` | 80–120px (clamp) | Display | Couple names on hero |
| `section-heading` | 42–56px (clamp) | Heading | Section titles |
| `sub-heading` | 22–28px | Heading | Card titles, event names |
| `body` | 16–18px | Body | Paragraph copy |
| `caption` | 12–14px | Body 300 | Image captions, fine print |
| `countdown-digit` | 48–72px | Body 300 | Timer numbers |

### 5.5 Spacing & Layout

- Max content width: `1200px` centered
- Section vertical padding: `clamp(80px, 12vh, 140px)` top and bottom
- Mobile breakpoint: `768px`
- All sections are full-width with edge-to-edge backgrounds, content constrained inside the max-width container

---

## 6. Section-by-Section Feature Specifications

### 6.1 Name Entry Gate (Popup)

**Purpose:** Capture the guest's name before revealing any page content, enabling full personalization.

**Behavior:**

- On first load, the page beneath is rendered but invisible (`opacity: 0`, `pointer-events: none`)
- A centered modal overlay appears with a frosted-glass background (`backdrop-filter: blur(12px)`)
- The modal contains:
  - A small decorative ornament (SVG floral divider)
  - Heading: *"You are cordially invited"* (Playfair Display)
  - Subtext: *"Before we begin, may we know your name?"* (Jost 300)
  - A single text input field for the guest's name, styled with a bottom-border-only aesthetic (no box border), rose-gold underline on focus
  - A submit button: *"Open My Invitation"* (rose-gold background, ivory text)
- The input autofocuses on desktop; on mobile it does not (to prevent the keyboard from immediately pushing layout)
- On submit: modal fades out (`opacity: 0` over 600ms GSAP tween) and the page fades in simultaneously
- Guest name is stored in React state and `sessionStorage` so a page refresh within the same tab does not re-trigger the popup

**Edge Cases:**
- Empty submission: subtle shake animation on the input field (GSAP `keyframes` on `x` property)
- Very long names (> 25 chars): truncated with ellipsis in UI, full name used in hidden contexts only
- The popup is keyboard-navigable (Tab to input → Tab to button → Enter to submit)

**Personalization Hook:**

```typescript
// usePersonalization.ts
export function usePersonalization() {
  const [guestName, setGuestName] = useState<string>('');
  
  const greet = (name: string) => {
    const cleaned = name.trim();
    setGuestName(cleaned);
    sessionStorage.setItem('wedding_guest_name', cleaned);
  };
  
  // Generate personalized strings
  const strings = {
    heroGreeting: `Dear ${guestName},`,
    heroSubtext: `${guestName}, you are one of the few people we are honoured to share this day with.`,
    countdownLabel: `${guestName}, the day is almost here`,
    rsvpHeading: `Will you be joining us, ${guestName}?`,
    rsvpConfirmation: `Thank you, ${guestName}! We cannot wait to celebrate with you.`,
    rsvpDeclined: `We will miss you, ${guestName}. Thank you for letting us know.`,
  };
  
  return { guestName, greet, strings };
}
```

---

### 6.2 Hero Section

**Layout:** Full-viewport-height (`100dvh`), edge-to-edge, no margin or padding above.

**Background — Dynamic Blurred Photo Crossfade:**
- 3–5 couple photos cycle in a crossfade loop using GSAP timeline
- Each photo is positioned `absolute`, stacked on top of each other
- Active photo: `opacity: 1`, scale `1.05` (very subtle Ken Burns zoom)
- Transition: 8–12 second hold per photo, 2 second crossfade between them
- All photos are blurred via CSS `filter: blur(3px)` and scaled to `1.1` to hide blur edges
- A dark gradient overlay (`linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.5))`) ensures text is readable against any photo

**Foreground Content (centered, vertically centered):**

```
[Decorative floral ornament SVG]

"You are invited to the wedding of"        ← Jost 300, 14px, letter-spacing: 0.3em, all-caps

    Aisha & Rohan                          ← Cormorant Garamond Italic, 100px, color: ivory

[thin rose-gold horizontal rule — 80px wide]

  Saturday, the Fifth of December          ← Jost 300, 18px
    Two Thousand and Twenty-Six

[spacing]

"Dear [GuestName],"                        ← Playfair Display 400, 24px
"You are one of the few people we are      ← Jost 300, 16px, max-width 480px
 honoured to celebrate with."
```

**Scroll Indicator:** A gently bouncing chevron or thin animated line at the bottom of the hero, fading out once the user scrolls 50px.

**Flower Petal Particles:**
- tsParticles canvas is rendered `position: absolute, z-index: 3` over the blurred photos but under the text layer
- Particles use a custom SVG petal shape (simple 5-point shape, 3–4 variants for natural variety)
- Config:
  - Count: 25 particles at any time (emitter-based, not static)
  - Size: 8–18px random
  - Color: `#F0D8CC` (blush) with 0.4–0.7 opacity
  - Move direction: `bottom` with `outModes: destroy` (petals fall and vanish)
  - Wind: slight horizontal drift (`+/- 0.5` on x)
  - Rotation: 0–360°, rotates slowly as it falls
  - `@media (prefers-reduced-motion)`: particles are paused/disabled

---

### 6.3 Countdown Timer

**Layout:** A full-width section with a soft parchment background, below the hero. Appears as the first scroll destination after the hero.

**Content:**

```
[Decorative divider]

"{GuestName}, the day is almost here"    ← Playfair Display 400, 32px, centered

  [countdown grid — 4 columns]

     42           12          05          18
   DAYS         HOURS      MINUTES     SECONDS

[thin ornament line]
"December 5th, 2026  ·  The Grand Meridian, Mumbai"
```

**Timer Behavior:**
- JavaScript `setInterval` at 1000ms calculates delta from `weddingConfig.wedding.date`
- All four units (days, hours, minutes, seconds) are live and update in real time
- Each digit change triggers a subtle GSAP `y: -10 → 0` + `opacity: 0 → 1` flip animation (like a flip clock, but smooth)
- If the wedding date has passed: the timer section is replaced with a static "Thank you for celebrating with us" message

**Responsive:** On mobile, the 4-column grid stacks to 2×2.

---

### 6.4 Timeline & Venue Photos

**Layout:** Alternating two-column layout — event details on one side, venue photo on the other. Columns swap sides for each row (zig-zag pattern). On mobile, stacks vertically with photo above text.

**Content per row:**

Each row represents one event in the day's schedule (from `weddingConfig.timeline`):

```
[Left — Photo]                    [Right — Event Detail]
┌─────────────────────┐           ┌───────────────────────┐
│                     │           │  6:00 PM               │  ← Jost 300 caption
│   [Venue Photo 1]   │           │                        │
│                     │           │  Guests Arrive         │  ← Playfair Display 700
│                     │           │                        │
│                     │           │  Welcome drinks at the │  ← Jost 400
│                     │           │  garden terrace        │
└─────────────────────┘           └───────────────────────┘

[Next row — swapped sides]

[Right — Photo]                   [Left — Event Detail]
...
```

**Photos:** Venue images from `weddingConfig.media.venuePhotos` cycle through each timeline row (if more rows than photos, cycle back). Photos have `aspect-ratio: 4/3`, `object-fit: cover`, with a subtle GSAP parallax effect on scroll (photo moves slightly slower than the page).

**Dynamic Venue Photo Carousel (in the Venue section, not here):** Venue photos also appear in the standalone Venue/Maps section below as a background crossfade — the same photos serve dual purpose.

**Scroll Animation:**
- Each row reveals on scroll: the photo slides in from the left (or right), and the text block fades up from below
- GSAP ScrollTrigger with `start: "top 80%"` and `once: true`
- Stagger between photo and text: 150ms

---

### 6.5 Pre-Wedding Video

**Layout:** Full-width section with a deep charcoal background (`#2C2C2C`). The video player is centered, max-width 860px, with 16:9 aspect ratio.

**Content:**

```
[Section heading — centered, ivory text]
"Our Story, Before the Day"

[YouTube Embed — rounded corners, soft box shadow]
[Video loaded from weddingConfig.media.preweddingVideoId]

[Caption below — Jost 300, slate color]
"A few moments from the past year we wanted to share with you."
```

**YouTube Embed Implementation:**

```tsx
// LazyYouTube.tsx — lazy loads the iframe only on user interaction
// (prevents YouTube from loading tracking scripts on page load)

function LazyYouTube({ videoId }: { videoId: string }) {
  const [activated, setActivated] = useState(false);
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  
  if (!activated) {
    return (
      <div 
        className="relative cursor-pointer group"
        onClick={() => setActivated(true)}
        style={{ aspectRatio: '16/9' }}
      >
        <img src={thumbnailUrl} alt="Video preview" className="w-full h-full object-cover rounded-xl" />
        <PlayButton className="absolute inset-0 m-auto" />  {/* SVG play icon */}
      </div>
    );
  }
  
  return (
    <iframe
      src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
      title="Pre-wedding video"
      allow="autoplay; encrypted-media"
      allowFullScreen
      className="w-full rounded-xl"
      style={{ aspectRatio: '16/9', border: 'none' }}
    />
  );
}
```

**Why lazy YouTube:** Loading the YouTube iframe eagerly injects ~500KB of third-party scripts on page load, significantly harming Lighthouse scores and Time to Interactive. The thumbnail-first pattern shows a native image (fast) and only loads the full iframe when the guest clicks play.

**Scroll Animation:** On scroll entry, the section heading fades in from below, followed by the video container scaling from `0.95 → 1.0` with a soft ease.

---

### 6.6 Venue & Google Maps

**Layout:** Full-width section with venue photos as a slowly crossfading background (same crossfade mechanic as the hero, using `venuePhotos` from config). A white-glass card overlaid on the left half contains the venue details and CTA. The right half shows the Google Maps embed.

**Desktop Layout (50/50 split):**

```
┌──────────────────────────────────────────────────────────────┐
│                          │                                   │
│  [Glassmorphism card]    │   [Google Maps iframe embed]      │
│                          │                                   │
│  "Where It Happens"      │   [Interactive map with pin]      │
│                          │                                   │
│  The Grand Meridian      │                                   │
│  Mumbai, India           │                                   │
│                          │                                   │
│  [📍 Get Directions →]   │                                   │
│                          │                                   │
└──────────────────────────────────────────────────────────────┘
```

**Mobile Layout:** Card stacks above map. Map is `height: 300px`.

**Venue Card Content:**

```
"Where It Happens"                    ← Playfair Display 700, 36px

[thin rose-gold rule]

The Grand Meridian                    ← Playfair Display 400, 24px
Mumbai, India                         ← Jost 300, 18px

Saturday, December 5th, 2026          ← Jost 400, 16px
Doors open at 6:00 PM                ← Jost 300, 14px, slate color

[Google Maps Directions button]       ← links to weddingConfig.venue.googleMapsLink
  → Opens in new tab
```

**Background Venue Photo Crossfade:**

```typescript
// Same GSAP crossfade logic as hero, using venue photos
// Crossfade interval: 6 seconds
// Blur: filter: blur(4px), overlay: rgba(0,0,0,0.4)
```

**Google Maps Embed:**

```html
<iframe
  src="{weddingConfig.wedding.venue.googleMapsEmbedUrl}"
  width="100%"
  height="100%"
  style="border: 0; border-radius: 0 16px 16px 0;"
  allowfullscreen=""
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade"
  title="Wedding venue location"
/>
```

- The embed URL is copied directly from Google Maps → Share → Embed a map
- No API key required, no billing, no JavaScript SDK needed
- `loading="lazy"` ensures it only loads when scrolled into view

---

### 6.7 RSVP Section

**Layout:** Full-width, parchment background, centered card (max-width 560px), heavy vertical padding. This is the final section — it should feel like a quiet, intimate destination at the end of the scroll journey.

**Content:**

```
[Decorative ornament]

"Will you be joining us,               ← Playfair Display 400
 {GuestName}?"

[thin divider]

[Form]
  ─────────────────────────────────────
  ○  Yes, I will be there              ← Radio button, styled
  ○  Sadly, I cannot make it           ← Radio button, styled
  ─────────────────────────────────────

  [Conditionally shown if attending = YES]
  
  How many people in your party?
  [ Number input: min 1, max 10 ]      ← Includes the guest themselves

  Any dietary requirements or notes?
  [ Textarea — optional ]

  ─────────────────────────────────────
  [  RSVP Now  ]                       ← CTA button, rose-gold bg, ivory text
  ─────────────────────────────────────
```

**States:**

| State | UI |
|-------|----|
| Default | Form visible, all fields empty |
| Loading | Button shows spinner, fields disabled |
| Success (attending) | Form fades out, success message fades in with confetti burst |
| Success (not attending) | Form fades out, graceful declined message |
| Error | Error message below button, form remains, retry allowed |

**Success Message (Attending):**

```
[Small confetti/petal burst animation — tsParticles one-shot emitter]

"We are so happy, {GuestName}! 🌸"    ← Playfair Display 400, 28px

"We will be expecting {headcount}     ← Jost 400, 18px
 guest(s) in your party. We cannot
 wait to celebrate with you."

"Save the date: December 5th, 2026"   ← Jost 300, 14px, slate
"The Grand Meridian, Mumbai"
```

**Success Message (Declined):**

```
"We will miss you, {GuestName}."      ← Playfair Display 400, 28px

"Thank you for letting us know.       ← Jost 300, 18px
 We hope to celebrate with you soon."
```

**RSVP Data Payload:**

```typescript
interface RSVPPayload {
  guestName: string;         // From personalization state
  attending: boolean;
  headcount?: number;        // Only if attending
  dietaryNotes?: string;     // Optional
  submittedAt: string;       // ISO timestamp
  userAgent: string;         // For device analytics
}
```

**Footer (below RSVP card):**

```
Aisha & Rohan  ·  December 5th, 2026  ·  Mumbai
Made with ♥
```

---

## 7. Personalization Engine

### How It Works

The guest's name flows through the entire page via React context:

```typescript
// PersonalizationContext.tsx
const PersonalizationContext = createContext<PersonalizationContextType | null>(null);

export function PersonalizationProvider({ children }: { children: React.ReactNode }) {
  const [guestName, setGuestName] = useState<string>(() => 
    sessionStorage.getItem('wedding_guest_name') ?? ''
  );
  
  return (
    <PersonalizationContext.Provider value={{ guestName, setGuestName, strings: buildStrings(guestName) }}>
      {children}
    </PersonalizationContext.Provider>
  );
}
```

### Personalized Copy Map

| Section | Before Name Entry | After Name Entry |
|---------|-------------------|-----------------|
| Hero greeting | *(hidden)* | "Dear Priya," |
| Hero subtext | *(hidden)* | "Priya, you are one of the few..." |
| Countdown heading | "The day is almost here" | "Priya, the day is almost here" |
| RSVP heading | "Will you be joining us?" | "Will you be joining us, Priya?" |
| RSVP success (attending) | "We are so happy!" | "We are so happy, Priya! 🌸" |
| RSVP success (declined) | "We will miss you." | "We will miss you, Priya." |
| Form pre-filled name | *(empty)* | "Priya" auto-filled in name field |

### URL-Based Pre-fill (Optional Enhancement)

To allow the couple to pre-generate personalized links for each guest:

```
https://yourwedding.com?guest=Priya+Sharma
```

On load, `App.tsx` reads the `?guest` URL param and pre-populates the name field (or skips the popup entirely and directly sets the context):

```typescript
useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const guestParam = params.get('guest');
  if (guestParam) {
    setGuestName(decodeURIComponent(guestParam));
    setShowPopup(false);  // Skip popup if name is in URL
  }
}, []);
```

---

## 8. Animation & Motion Design

### Principle

Animations should feel like the page is *breathing*, not performing. Every motion serves a reveal, a transition, or an emotional beat — not decoration. One orchestrated moment per section, not scattered micro-effects everywhere.

### Global Animation Architecture

```typescript
// useSmoothScroll.ts — initialized once in App.tsx
import Lenis from 'lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export function useSmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    
    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);
}
```

### Animation Inventory

| Section | Animation | Library | Trigger |
|---------|-----------|---------|---------|
| Popup | Fade in on load | GSAP | `onMount` |
| Popup dismiss | Fade out popup + page fade in | GSAP timeline | `onSubmit` |
| Hero photos | Crossfade loop + Ken Burns | GSAP repeating timeline | `onMount` |
| Hero text | Staggered word reveal (characters clip up into view) | GSAP `SplitText` or manual spans | `onMount` (after popup close) |
| Flower petals | Continuous fall | tsParticles canvas | Always active on hero |
| Hero scroll | Text fades/parallaxes up as user scrolls past | GSAP ScrollTrigger scrub | Scroll |
| Countdown digits | Flip animation on each second tick | GSAP keyframes | `setInterval` |
| Timeline rows | Slide in from left/right + fade | GSAP ScrollTrigger | Scroll — `start: "top 80%"` |
| Video section | Scale up + fade in on scroll | GSAP ScrollTrigger | Scroll |
| Venue card | Slide up + fade in | GSAP ScrollTrigger | Scroll |
| Map | Fade in | CSS transition | Scroll via Intersection Observer |
| RSVP heading | Word-by-word reveal | GSAP stagger | Scroll |
| RSVP success | Confetti burst | tsParticles one-shot | `onSubmit` success |

### Reduced Motion

All GSAP animations check `prefers-reduced-motion`:

```typescript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  gsap.to(element, { y: 0, opacity: 1, duration: 0.8 });
} else {
  gsap.set(element, { opacity: 1 });  // Instant, no movement
}
```

tsParticles is also paused when `prefers-reduced-motion` is detected.

---

## 9. Performance & Accessibility

### Image Optimization

- All couple and venue photos exported as **WebP** at 80% quality
- Couple hero photos: max 1200px wide (1920px for `2x` displays)
- `loading="lazy"` on all images except the first hero photo
- `decoding="async"` on all images
- Always provide `alt` text (e.g., `alt="Aisha and Rohan at the waterfront"`)
- Use `<picture>` element with fallback JPG for Safari compatibility

### Font Loading

```html
<!-- Preconnect to Google Fonts for faster DNS resolution -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<!-- font-display: swap prevents FOIT (invisible text flash) -->
<link href="https://fonts.googleapis.com/css2?family=...&display=swap" rel="stylesheet">
```

### Core Web Vitals Targets

| Metric | Target | Strategy |
|--------|--------|----------|
| LCP (Largest Contentful Paint) | < 2.5s | Preload hero image, minimal above-fold CSS |
| INP (Interaction to Next Paint) | < 200ms | Lightweight popup form, no blocking JS |
| CLS (Cumulative Layout Shift) | < 0.1 | Explicit `width`/`height` on all images and iframes |
| FCP (First Contentful Paint) | < 1.5s | Inline critical CSS, defer non-critical scripts |

### Accessibility

- All interactive elements (popup input, form controls, submit button) are keyboard-navigable
- Focus rings are visible and styled (rose-gold outline, not browser default)
- Form labels are explicitly associated with inputs via `htmlFor` / `id`
- RSVP error messages are announced via `aria-live="polite"` region
- Color contrast ratios meet WCAG AA (charcoal on ivory: 13.3:1; ivory on rose-gold: 4.6:1)
- The page title updates after name entry: `<title>Aisha & Rohan's Wedding — Priya's Invitation</title>`

### Mobile Considerations

- All touch targets minimum 44×44px
- The name popup modal does **not** auto-focus the input on mobile (prevents keyboard from immediately shifting the layout)
- Google Maps iframe does not use `gestureHandling: greedy` on mobile (default two-finger pan to prevent scroll hijacking)
- `100dvh` used instead of `100vh` to account for mobile browser chrome

---

## 10. Deployment & Infrastructure

### Recommended Hosting: **Netlify**

| Factor | Detail |
|--------|--------|
| Cost | Free tier sufficient (personal/small traffic site) |
| Commercial use | Free tier explicitly allows commercial use |
| Build | Auto-deploys from GitHub on every push |
| Deploy time | ~30 seconds for a Vite build |
| CDN | Global CDN with 100+ edge nodes |
| Custom domain | Free SSL certificate via Let's Encrypt |
| Forms | Netlify Forms can handle RSVP submissions without a backend (future option) |

**Alternative:** Cloudflare Pages — even more generous free tier, best global edge performance, zero bandwidth limits.

**Not recommended:** Vercel Hobby tier — explicitly prohibits commercial use; requires Pro ($20/month) for any site used by paying guests or for an event.

### Deployment Pipeline

```
GitHub Repository
       │
       ▼  (push to main branch)
  Netlify CI
       │
       ├─ npm install
       ├─ npm run build  (Vite)
       └─ Output: /dist
              │
              ▼
        Netlify CDN
        yourname.netlify.app
              │
              ▼
        Custom Domain
        ashihaandrohan.com  (or similar)
```

### Environment Variables

Sensitive values (e.g., future RSVP API keys) stored as Netlify environment variables, never in source code:

```
VITE_RSVP_API_KEY=...
VITE_MAPS_EMBED_URL=...  (can also just be in weddingConfig.ts)
```

---

## 11. Future Considerations

### RSVP Data Storage Options (To Be Decided)

The `rsvpService.ts` abstraction is ready to connect to any of these:

| Option | Pros | Cons | Best For |
|--------|------|------|---------|
| **Supabase** | Real-time dashboard, free tier (50k rows), SQL queries | Requires account setup, minor backend | Teams comfortable with databases |
| **Firebase Firestore** | No-SQL, real-time, Google ecosystem | More complex security rules | Tech-comfortable couples |
| **Netlify Forms** | Zero-code, submissions in Netlify dashboard, email alerts | 100 submissions/month free | Simple use, no backend needed |
| **Airtable API** | Spreadsheet-style, shareable with caterer/planner | Rate limits on free tier | Non-technical management |
| **EmailJS** | Sends RSVP data as email, no backend | No dashboard, email-only | Absolute simplest setup |
| **Google Sheets + Apps Script** | Familiar interface, shareable | Requires OAuth setup | Couples who already use Sheets |

### Phase 2 Features (Post-Launch)

- **Background music:** Ambient instrumental audio with a mute/unmute button in the corner
- **QR code:** Couple's Instagram/wedding hashtag with a QR code in the footer
- **Guest book:** A section where guests can leave a written message before the wedding (stored alongside RSVP data)
- **Photo gallery:** A post-wedding update section that replaces the "pre-wedding memories" section with a gallery of the event itself
- **Multi-language:** Personalized copy in the guest's language preference (for international guests)
- **Print mode:** A `@media print` stylesheet that renders a clean 1-page summary of the event details

---

## 12. Open Questions

| # | Question | Decision Needed By | Owner |
|---|----------|-------------------|-------|
| 1 | Which RSVP storage backend to use? | Before development of RSVP backend | Couple |
| 2 | Will personalized URL links be generated per guest? (e.g., `?guest=Priya`) | Before link sharing | Couple |
| 3 | What is the final wedding date, venue address, and Google Maps link? | Before config setup | Couple |
| 4 | How many couple photos and venue photos will be provided, and in what format? | Before asset preparation | Couple |
| 5 | Is there a pre-wedding YouTube video URL ready? | Before video section development | Couple |
| 6 | Is there a custom domain to be used? | Before deployment | Couple |
| 7 | Should the countdown display days only, or full days/hours/minutes/seconds? | Before section development | Couple |
| 8 | What is the maximum expected number of guests (for RSVP headcount validation)? | Before RSVP development | Couple |

---

*This document is a living specification. As decisions are made on the open questions above, this PRD should be updated and re-versioned accordingly.*

---

**PRD Version History**

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | June 2026 | Initial draft |
