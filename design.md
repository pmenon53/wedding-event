# Prompt for Wedding Invitation Landing Page

**Objective:** Create a high-fidelity, responsive single-page wedding invitation website based on the provided image. The design should be elegant, luxury-focused, and mobile-friendly.

---

## 1. General Styling & Theme

- **Color Palette:**
  - **Primary:** Gold (`#C5A059` or `#B8860B`) for headings and accents.
  - **Background:** A soft, blurred bokeh background featuring floating white/pink rose petals or light particles.
  - **Containers:** Pure white (`#FFFFFF`) with rounded corners (approx. 20px) and soft outer glows/shadows.
- **Typography:**
  - **Hero Names:** Elegant, high-end cursive/script font (e.g., `'Great Vibes'` or `'Alex Brush'`).
  - **Headings:** Classy serif font (e.g., `'Playfair Display'` or `'Cinzel'`).
  - **Body / UI Text:** Clean sans-serif (e.g., `'Montserrat'` or `'Lato'`).

---

## 2. Section 1: The Hero Header

- **Background:** A full-width container with a darkened image/video overlay of the couple.
- **Central Content (Column Flex):**
  - Main Heading: _"Anjali & Rahul"_ in gold script.
  - Icon: A large, red YouTube play button centered below the names.
  - **Countdown Timer:** A live countdown in the format: `09 DAYS : 14 HRS : 32 MIN : 05 SEC`. Use white uppercase text with slight spacing.
  - **CTA Button:** A _"WATCH ON YOUTUBE"_ ghost button (white border, transparent background, white text).

---

## 3. Section 2: Timeline & Location (White Card)

- **Layout:** A wide, rounded-corner card divided into two main columns.
- **Left Column (Timeline):**
  - Title: _"TIMELINE"_ centered in gold serif.
  - A vertical line separator in the middle of the text blocks with a small heart icon in the center.
  - Grid of events: Include _"The Ceremony"_, _"The Reception"_, _"The Cocktail Hour"_, and _"The Cocktail Mour"_ (sic). Each event should have a title in gold, a small description in grey, and a corresponding video thumbnail with a play icon overlay on the far left.
- **Right Column (Interactive Map):**
  - Embed a Google Maps UI showing a specific location pin.
  - Overlay text on the map or to the right: _"St. Michael's Chapel"_ with the address _"123 Wedding Lane, London, UK"_ in a gold serif font.

---

## 4. Section 3: RSVP & Pre-Wedding Story (Central Card)

- **Layout:** A vertically oriented card, narrower than the timeline card, centered on the page.
- **Decoration:** Add subtle gold filigree/ornamental corners inside the card boundaries.
- **Components:**
  - **Video Player:** A centered video thumbnail with a custom-styled play bar at the bottom.
  - **Text:** _"Will you be joining us?"_ in gold serif, followed by _"OUR PRE-WEDDING STORY"_ in all-caps gold sans-serif.
  - **Buttons:**
    1. _"WATCH ON YOUTUBE"_ (Ghost button style).
    2. _"SUBMIT RSVP"_ (Solid gold background with white text).
  - **Footer Text:** _"Please respond by November 15, 2026"_ in a small, elegant font.

---

## 5. Technical Requirements

- **Responsiveness:** On mobile, the two-column Timeline/Map section must stack vertically.
- **Animations:** Implement a _"floating petal"_ CSS animation for the background. Add a hover lift effect on the white cards.
- **Tech Stack:** Use **HTML5**, **Tailwind CSS** for styling, and **Vanilla JavaScript** for the countdown timer logic.
- **Fonts:** Include Google Font links for `'Great Vibes'` and `'Playfair Display'` in the `<head>`.
- **Assets:** Use placeholder images (e.g., `unsplash.it` or `placeholder.com`) for thumbnails and the background.
