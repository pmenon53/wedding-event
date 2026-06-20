// Phase 2: Name entry popup (gate).
// Phase 3: Hero personalization + falling petals.
// Phase 4: Live countdown to the Haldi ceremony.
// Phase 5: Timeline scroll reveal. Phase 6: pre-wedding video.
// Phase 7: venue map. Phase 8: RSVP form.
// submitRSVP() comes from rsvpService.js, loaded as a plain script
// before this file, so it's already a global function here.

// Haldi Ceremony — 24 Nov 2026, 11:00 AM, treated as venue-local time
// (no timezone conversion applied).
const COUNTDOWN_TARGET = new Date(2026, 10, 24, 11, 0, 0);

function applyPersonalization(name) {
  const greeting = document.getElementById('hero-greeting');
  const subtext = document.getElementById('hero-subtext');
  const countdownHeading = document.getElementById('countdown-heading');
  const rsvpHeading = document.getElementById('rsvp-heading');
  if (!name) return;

  if (greeting && subtext) {
    greeting.textContent = `Dear ${name},`;
    subtext.textContent = `${name}, you are one of the few people we are honoured to celebrate with.`;
    greeting.classList.add('is-visible');
    subtext.classList.add('is-visible');
  }

  if (countdownHeading) {
    countdownHeading.textContent = `${name}, the day is almost here`;
  }

  if (rsvpHeading) {
    rsvpHeading.textContent = `Will you be joining us, ${name}?`;
  }

  document.title = `ApnaBoy & ApnaGirl's Wedding — ${name}'s Invitation`;
}

function getStoredGuestName() {
  return sessionStorage.getItem('wedding_guest_name') || '';
}

function spawnPetalBurst(container) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!container || reducedMotion) return;

  container.innerHTML = '';
  const PETAL_COUNT = 14;

  for (let i = 0; i < PETAL_COUNT; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal-burst';

    const angle = Math.random() * Math.PI * 2;
    const distance = 60 + Math.random() * 90;
    const bx = Math.round(Math.cos(angle) * distance);
    const by = Math.round(Math.sin(angle) * distance - 40); // bias upward
    const rotate = Math.round(Math.random() * 360);

    petal.style.setProperty('--bx', `${bx}px`);
    petal.style.setProperty('--by', `${by}px`);
    petal.style.setProperty('--br', `${rotate}deg`);
    petal.style.animationDelay = `${(Math.random() * 0.15).toFixed(2)}s`;

    container.appendChild(petal);
  }

  window.setTimeout(() => {
    container.innerHTML = '';
  }, 1300);
}

function initRSVP() {
  const form = document.getElementById('rsvp-form');
  if (!form) return;

  const radios = form.querySelectorAll('input[name="attending"]');
  const conditional = document.getElementById('rsvp-conditional');
  const headcountInput = document.getElementById('rsvp-headcount');
  const notesInput = document.getElementById('rsvp-notes');
  const submitButton = document.getElementById('rsvp-submit');
  const submitLabel = submitButton.querySelector('.rsvp-submit__label');
  const errorEl = document.getElementById('rsvp-error');
  const resultEl = document.getElementById('rsvp-result');
  const resultTitle = document.getElementById('rsvp-result-title');
  const resultBody = document.getElementById('rsvp-result-body');
  const burstContainer = document.getElementById('rsvp-burst');

  radios.forEach((radio) => {
    radio.addEventListener('change', () => {
      const attending = form.querySelector('input[name="attending"]:checked')?.value === 'yes';
      conditional.hidden = !attending;
    });
  });

  function setLoading(isLoading) {
    submitButton.disabled = isLoading;
    submitButton.classList.toggle('is-loading', isLoading);
    submitLabel.textContent = isLoading ? 'Submitting' : 'RSVP Now';
    Array.from(form.elements).forE