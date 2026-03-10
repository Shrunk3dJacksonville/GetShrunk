/* =====================================================
   SHRUNK 3D JACKSONVILLE — MAIN JS
   shrunk3djax.com
   ===================================================== */

// --- Mobile Nav Toggle ---
(function () {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', function () {
    mobileMenu.classList.toggle('open');
    const isOpen = mobileMenu.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close on outside click
  document.addEventListener('click', function (e) {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
})();

// --- Tab Switching (Events page booking models) ---
function switchTab(tabId, btn) {
  // Deactivate all panels and buttons within the same tab group
  const tabGroup = btn.closest('.tabs');
  if (!tabGroup) return;

  const allBtns = tabGroup.querySelectorAll('.tab-btn');
  allBtns.forEach(function (b) { b.classList.remove('active'); });
  btn.classList.add('active');

  // Find and switch panels
  const panelPrefix = 'tab-';
  const panels = document.querySelectorAll('.tab-panel');
  panels.forEach(function (p) { p.classList.remove('active'); });

  const target = document.getElementById(panelPrefix + tabId);
  if (target) target.classList.add('active');
}

// --- Conditional base inscription field (photos page) ---
function toggleBaseInscription(val) {
  const group = document.getElementById('base-inscription-group');
  if (!group) return;
  group.style.display = val === 'yes' ? 'flex' : 'none';
}

// --- File upload name display ---
function showFileName(input, labelId) {
  const label = document.getElementById(labelId);
  if (!label) return;
  if (input.files && input.files.length > 0) {
    const names = Array.from(input.files).map(function (f) { return f.name; }).join(', ');
    label.textContent = '✓ ' + names;
  } else {
    label.textContent = '';
  }
}

// --- Form Submission Handler ---
// This is a placeholder that simulates success for demonstration.
// In production, replace this entire function with GHL embedded form handling,
// or hook the real GHL form submit event to show your own success message.
function handleFormSubmit(event, formType) {
  event.preventDefault();

  const formIds = {
    event:  { form: 'event-inquiry-form',  success: 'event-success' },
    nil:    { form: 'nil-inquiry-form',     success: 'nil-success' },
    photos: { form: 'photo-order-form',     success: 'photos-success' },
  };

  const ids = formIds[formType];
  if (!ids) return;

  const form    = document.getElementById(ids.form);
  const success = document.getElementById(ids.success);

  if (form)    form.style.display    = 'none';
  if (success) success.style.display = 'block';

  // Scroll success message into view
  if (success) {
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// --- Smooth anchor scroll with nav offset ---
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const navHeight = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top: top, behavior: 'smooth' });
  });
});

// --- Active nav link highlighting based on current page ---
(function () {
  const links = document.querySelectorAll('.nav-links a');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
})();
