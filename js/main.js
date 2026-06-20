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
    Array.from(form.elements).forEach((el) => {
      if (el !== submitButton) el.disabled = isLoading;
    });
  }

  function showError(message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function clearError() {
    errorEl.hidden = true;
    errorEl.textContent = '';
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearError();

    const attendingRadio = form.querySelector('input[name="attending"]:checked');
    if (!attendingRadio) {
      showError('Please let us know whether you can make it.');
      return;
    }

    const attending = attendingRadio.value === 'yes';
    const headcount = attending ? Number(headcountInput.value || 1) : undefined;

    if (attending && (!headcount || headcount < 1 || headcount > 10)) {
      showError('Please enter a party size between 1 and 10.');
      return;
    }

    const guestName = getStoredGuestName();
    const payload = {
      guestName,
      attending,
      headcount,
      dietaryNotes: attending ? notesInput.value.trim() : undefined,
      submittedAt: new Date().toISOString(),
      userAgent: navigator.userAgent,
    };

    setLoading(true);

    let result;
    try {
      result = await submitRSVP(payload);
    } catch (err) {
      result = { success: false };
    }

    setLoading(false);

    if (!result || !result.success) {
      showError('Something went wrong submitting your RSVP. Please try again.');
      return;
    }

    const name = guestName || 'there';
    form.hidden = true;

    if (attending) {
      resultTitle.textContent = `We are so happy, ${name}! 🌸`;
      resultBody.textContent = `We will be expecting ${headcount} guest${headcount > 1 ? 's' : ''} in your party. We cannot wait to celebrate with you.`;
      spawnPetalBurst(burstContainer);
    } else {
      resultTitle.textContent = `We will miss you, ${name}.`;
      resultBody.textContent = 'Thank you for letting us know. We hope to celebrate with you soon.';
    }

    resultEl.hidden = false;
  });
}

function pad(value) {
  return String(value).padStart(2, '0');
}

function initCountdown() {
  const section = document.getElementById('countdown');
  if (!section) return;

  const elements = {
    days: section.querySelector('[data-unit="days"]'),
    hours: section.querySelector('[data-unit="hours"]'),
    minutes: section.querySelector('[data-unit="minutes"]'),
    seconds: section.querySelector('[data-unit="seconds"]'),
  };
  const grid = section.querySelector('.countdown-grid');
  const passedMessage = section.querySelector('.countdown-passed');

  if (!elements.days || !elements.hours || !elements.minutes || !elements.seconds) return;

  const previous = { days: null, hours: null, minutes: null, seconds: null };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let intervalId = null;

  function tick() {
    const diff = COUNTDOWN_TARGET - new Date();

    if (diff <= 0) {
      if (grid) grid.style.display = 'none';
      if (passedMessage) passedMessage.style.display = 'block';
      if (intervalId) clearInterval(intervalId);
      return;
    }

    const next = {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };

    Object.keys(next).forEach((unit) => {
      const value = pad(next[unit]);
      if (previous[unit] === value) return;

      const el = elements[unit];
      el.textContent = value;
      if (!reducedMotion) {
        el.classList.remove('is-flipping');
        requestAnimationFrame(() => el.classList.add('is-flipping'));
      }
      previous[unit] = value;
    });
  }

  tick();
  intervalId = setInterval(tick, 1000);
}

function initPetals() {
  const container = document.querySelector('.hero-petals');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!container || reducedMotion) return;

  const PETAL_COUNT = 16;

  for (let i = 0; i < PETAL_COUNT; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';

    const size = 8 + Math.random() * 10; // 8-18px
    const left = Math.random() * 100; // 0-100%
    const duration = 8 + Math.random() * 6; // 8-14s
    const delay = Math.random() * 14; // 0-14s stagger, applied negative
    const drift = Math.round(Math.random() * 80 - 40); // -40 to 40px
    const spin = Math.random() > 0.5 ? 1 : -1;

    petal.style.left = `${left}%`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `-${delay}s`;
    petal.style.setProperty('--drift', `${drift}px`);
    petal.style.setProperty('--spin', spin);

    container.appendChild(petal);
  }
}

function initTimelineReveal() {
  const rows = document.querySelectorAll('.timeline-row');
  if (!rows.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    rows.forEach((row) => row.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        // Toggle (rather than add-once) so the reveal replays every time
        // a row re-enters the viewport, scrolling down or back up.
        entry.target.classList.toggle('is-visible', entry.isIntersecting);
      });
    },
    { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
  );

  rows.forEach((row) => observer.observe(row));
}

function initVideo() {
  const wrapper = document.getElementById('video-wrapper');
  if (!wrapper) return;

  const videoId = wrapper.dataset.videoId;
  const thumbnail = document.getElementById('video-thumbnail');

  // Not every video has a maxresdefault thumbnail — fall back to a
  // size that always exists if the high-res one fails to load.
  if (thumbnail) {
    thumbnail.addEventListener(
      'error',
      () => {
        thumbnail.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
      },
      { once: true }
    );
  }

  function loadVideo() {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    iframe.title = 'Pre-wedding video';
    iframe.allow = 'autoplay; encrypted-media; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.setAttribute('loading', 'lazy');

    wrapper.innerHTML = '';
    wrapper.appendChild(iframe);
  }

  // A single delegated listener covers clicking the thumbnail directly,
  // clicking the play button, and activating the button via keyboard
  // (Enter/Space on a focused <button> fires a real click event).
  wrapper.addEventListener('click', loadVideo, { once: true });
}

function initScrollIndicator() {
  const indicator = document.querySelector('.scroll-indicator');
  if (!indicator) return;

  window.addEventListener(
    'scroll',
    () => {
      indicator.classList.toggle('is-hidden', window.scrollY > 50);
    },
    { passive: true }
  );
}

document.addEventListener('DOMContentLoaded', () => {
  const GUEST_KEY = 'wedding_guest_name';

  const gate = document.getElementById('name-gate');
  const pageContent = document.getElementById('page-content');
  const form = document.getElementById('name-gate-form');
  const input = document.getElementById('guest-name');

  initPetals();
  initScrollIndicator();
  initCountdown();
  initTimelineReveal();
  initVideo();
  initRSVP();

  if (!gate || !pageContent || !form || !input) return;

  function revealPage() {
    gate.classList.add('is-hidden');
    pageContent.classList.add('is-visible');
    pageContent.removeAttribute('inert');
    pageContent.removeAttribute('aria-hidden');
    document.body.classList.remove('gate-open');

    // Remove the gate from the accessibility tree / layout once its
    // fade-out transition has finished.
    window.setTimeout(() => {
      gate.style.display = 'none';
    }, 650);
  }

  const storedName = sessionStorage.getItem(GUEST_KEY);

  if (storedName) {
    // Returning within the same tab session — skip the popup entirely.
    applyPersonalization(storedName);
    revealPage();
  } else {
    document.body.classList.add('gate-open');

    // Autofocus only on larger screens so mobile keyboards don't
    // immediately shift the layout.
    if (window.matchMedia('(min-width: 768px)').matches) {
      input.focus();
    }
  }

  input.addEventListener('animationend', () => {
    input.classList.remove('shake');
  });

  input.addEventListener('input', () => {
    input.removeAttribute('aria-invalid');
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = input.value.trim();

    if (!name) {
      input.classList.remove('shake');
      input.setAttribute('aria-invalid', 'true');
      // Restart the shake animation even if it just played.
      requestAnimationFrame(() => input.classList.add('shake'));
      input.focus();
      return;
    }

    sessionStorage.setItem(GUEST_KEY, name);
    applyPersonalization(name);
    revealPage();
  });
});
