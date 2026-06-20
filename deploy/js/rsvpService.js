// rsvpService.js — swap the body of submitRSVP() to connect any real
// backend (Netlify Forms, Google Sheets, Supabase, EmailJS, etc.)
// without touching the form UI in main.js.
//
// Loaded as a plain (non-module) script before main.js, so submitRSVP()
// is just a regular global function — this keeps the site fully
// runnable by double-clicking index.html. ES module import/export
// would be blocked by CORS under the file:// protocol.

const RSVP_STORAGE_KEY = 'wedding_rsvps';

/**
 * @param {{
 *   guestName: string,
 *   attending: boolean,
 *   headcount?: number,
 *   dietaryNotes?: string,
 *   submittedAt: string,
 *   userAgent: string,
 * }} payload
 * @returns {Promise<{ success: boolean }>}
 */
async function submitRSVP(payload) {
  console.log('RSVP submitted:', payload);

  // Small artificial delay so the loading state is actually visible —
  // a real backend call would naturally take some time too.
  await new Promise((resolve) => setTimeout(resolve, 600));

  try {
    const existing = JSON.parse(localStorage.getItem(RSVP_STORAGE_KEY) || '[]');
    existing.push(payload);
    localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(existing));
  } catch (err) {
    console.error('Could not save RSVP to localStorage:', err);
  }

  // TODO: Replace the body above with a real backend call when one is
  // chosen. The form in main.js only relies on the shape of the
  // returned object below, so the swap is contained entirely to this file.
  return { success: true };
}
