# Wedding Invitation Website — Execution Plan

**Stack:** Static HTML/CSS/vanilla JS, no build step. Open `index.html` directly in a browser at the end of every phase.

**Visual style:** Follows the mockups (`mockup1.png`, `mockup2.png`, `popup-page.png`, `pop-uppage.png`) and `design.md`/`popupdesign.md` — gold/blush palette, photo-bokeh backgrounds, white glassmorphism cards, script display font (Great Vibes) + serif headings (Playfair Display) + clean sans body (Montserrat/Lato). The PRD is used for section structure, copy, personalization logic, and animation *behavior*, not its color/font system.

**Content source of truth:** `weddinginfo.md` — couple ApnaBoy & ApnaGirl, venue The Rooftop, One Madison Avenue, New York, NY 10010, wedding day 24 Nov 2026 with four events (Haldi 11:00 AM, Mehendi & Sangeet 2:00 PM, Reception & Dinner 8:00 PM, Phere/Wedding Ceremony 12:00 AM midnight). Pre-wedding video: `jAnp7UiGFZk`.

**RSVP backend:** Placeholder only. Form is fully built and validated; submission goes through a single `rsvpService.js` function that currently saves to `localStorage`/console. Swappable for a real backend later.

**Countdown target:** Haldi — 24 Nov 2026, 11:00 AM.

**Assumptions flagged for your review (not blocking, but worth confirming before Phase 7):**
- Google Maps: `weddinginfo.md` only gives a share link, not an "Embed a map" URL. Phase 7 will use the no-API-key fallback `https://www.google.com/maps?q=<address>&output=embed`, which works without the official embed link. Swap in the real embed URL later if you generate one.
- Countdown/event times are treated as venue-local (New York) time. No timezone conversion is built in.
- The "backup images" folder has extra variants per ceremony (Haldi1-4, Phere1-4, Sangeet1-3, etc.) — Phase 5 will pick one representative photo per event from `Assets/`; let me know in that session if you want a specific variant swapped in instead.

---

## Phase 1 — Project Shell & Static Skeleton

Set up the folder structure (`index.html`, `/css`, `/js`, `/images`), copy and rename the needed assets from `Assets/` into `/images`, and import Google Fonts. Build the full page skeleton with every section in order (Hero, Countdown, Timeline, Video, Venue/Map, RSVP, Footer) as empty/placeholder blocks with real headings, base colors, and the type system applied. No JS logic, no animation yet.

**Check:** Open `index.html` — all sections appear in the right order, in the right fonts/colors, and the layout stacks sensibly on a narrow (mobile) window.

## Phase 2 — Name Entry Popup

Build the welcome modal matching the glassmorphism popup design: blurred background, white/cream card, gold double-border accent, floral corner decoration, name input, submit button. On submit, store the name in `sessionStorage`, fade out the popup, and reveal the page underneath. Refreshing the tab should not re-trigger the popup once a name is stored.

**Check:** Open the site, see the popup, submit a name, popup disappears and the (still mostly empty) page is revealed.

## Phase 3 — Hero Section

Build the hero: crossfading couple photo background (CSS keyframe crossfade using `couple1.jpg`–`couple5.jpg`), couple names in script font, wedding date line, personalized greeting pulled from `sessionStorage` ("Dear {Name},"), scroll-down indicator, and a lightweight CSS/JS falling-petal effect (no particle library — a handful of animated petal elements is enough).

**Check:** Hero fills the screen, photos cycle, your entered name appears in the greeting text, petals drift down.

## Phase 4 — Countdown Timer

Add the countdown section: live days/hours/minutes/seconds ticking down to Haldi (24 Nov 2026, 11:00 AM), 4-column grid (2×2 on mobile), personalized heading, digit-change transition. Include the "event has passed" fallback message.

**Check:** Numbers are visibly counting down in real time on page load.

## Phase 5 — Event Timeline

Build the zig-zag timeline using the four real events from `weddinginfo.md` (Haldi, Mehendi & Sangeet, Reception & Dinner, Phere), each paired with a representative photo (`Haldi.png`, `ringceremonyengagement.png`, `dinnerbuffet.png`, `phereweddingceremony.png`). Rows alternate photo/text sides on desktop, stack on mobile. Add scroll-triggered reveal (`IntersectionObserver` + CSS transition).

**Check:** Scrolling through the timeline animates each row in as it enters the viewport; all four events show correct times and photos.

## Phase 6 — Pre-Wedding Video

Add the video section: thumbnail-first lazy YouTube embed (video ID `jAnp7UiGFZk`) with the red play-button overlay from the mockup, replaced by the live iframe only on click.

**Check:** Section shows a static thumbnail by default; clicking it loads and plays the video.

## Phase 7 — Venue & Map

Build the venue section: glass card with address and event details, "Get Directions" button linking to the `weddinginfo.md` Maps share link (opens in new tab), Google Maps iframe (fallback embed URL per the assumption above), and a slow background crossfade using venue photos (`venuelawn.png`, `venuentrace.png`, `poolpartyside.png`).

**Check:** Map renders with a pin near the address; directions link opens Google Maps correctly; layout stacks card-above-map on mobile.

## Phase 8 — RSVP Form & Footer

Build the RSVP card: attending yes/no, conditional headcount + dietary notes fields, submit button, loading/success/error states, personalized heading and confirmation/decline messages, small petal-burst animation on success. Wire submission through `rsvpService.js` (saves to `localStorage` + console for now). Add the footer (couple names, date, location).

**Check:** Submitting the form (both attending and not-attending paths) shows the correct success message; entries appear in `localStorage`/console.

## Phase 9 — Responsive QA, Accessibility & Performance Pass

Full pass across desktop and mobile widths for every section; image `loading="lazy"`/`decoding="async"` and reasonable compression; keyboard navigation and visible focus states on all interactive elements; `aria-live` on RSVP errors; `prefers-reduced-motion` handling for petals and scroll animations; final spacing/shadow polish to match the mockups.

**Check:** Walk through the entire site on desktop and a mobile-width browser window, tab through all interactive elements with keyboard only, and toggle "reduce motion" in OS settings to confirm animations pause.

---

Each phase builds directly on the last and leaves `index.html` fully openable in a browser. Suggest tackling one phase per session.
