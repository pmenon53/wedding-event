# UI Coding Prompt: Elegant Wedding RSVP Modal

**Objective:** Create a high-fidelity, responsive "Wedding Welcome" landing page based on the provided reference image. The focus is on a glassmorphism-style modal overlaying a scenic background.

---

## 1. Background & Environment
- **Image:** Use a high-quality background image of a palace or temple at sunset with a red carpet and marigold flower decorations.
- **Effect:** Apply a significant blur to the background image (`backdrop-filter: blur(8px)` or similar) to ensure the central modal stands out.
- **Overlay:** Add a subtle dark or warm tint overlay to the background to improve contrast.

## 2. Central Modal (The Card)
- **Shape:** Rounded rectangle with a `border-radius` of approximately `25px`.
- **Styling:** 
    - **Glassmorphism:** Semi-transparent white background (`rgba(255, 255, 255, 0.6)`).
    - **Border:** A sophisticated double-border effect. 
        - Outer border: `1px solid rgba(255, 255, 255, 0.8)`.
        - Inner border: A thin, gold/bronze inset line (`#C5A059`) to create a framed look.
    - **Shadow:** A soft, large `box-shadow` to give the card depth against the blurred background.
- **Padding:** Generous internal padding (approx. `40px` on top/bottom, `30px` on sides).

## 3. Typography & Content
- **Heading:**
    - Text: "Welcome to Our Wedding"
    - Style: Serif font (e.g., 'Playfair Display' or 'Georgia').
    - Color: Deep burgundy / Maroon (`#701C2C`).
    - Size: Large, centered, with elegant letter spacing.
- **Sub-heading:**
    - Text: "Please let us know your name"
    - Style: Clean Sans-serif (e.g., 'Inter' or 'Montserrat').
    - Color: Dark grey (`#333333`).
- **Footer Text:**
    - Text: "We look forward to celebrating with you!"
    - Style: Small Sans-serif, light weight, centered at the bottom.
    - Color: Medium grey (`#666666`).

## 4. Form Elements
- **Input Field:**
    - **Background:** Pale cream/off-white (`#FFFDF5`).
    - **Border:** Thin gold/tan border (`#E0C9A6`).
    - **Placeholder:** "Enter your name here" in italicized, light grey text.
    - **Shape:** Rounded corners (`10px`).
- **Submit Button:**
    - **Color:** Vibrant orange-gold (`#E6912C`).
    - **Text:** "Submit" in white, bold, sans-serif.
    - **Shadow:** Small drop-shadow on the button to make it appear tactile.
    - **Hover State:** Slightly darken the background color or add a subtle lift effect.

## 5. Technical Specifications
- **Framework:** HTML5 and CSS3 (use Tailwind CSS if preferred).
- **Responsiveness:** Ensure the modal scales down gracefully for mobile devices, maintaining padding and centering.
- **Centering:** The modal must be perfectly centered both vertically and horizontally on the viewport.
