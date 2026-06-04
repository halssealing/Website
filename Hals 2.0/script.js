/* ===========================
   HALS SEALING — script.js
   =========================== */

// ======= PAGE ROUTING =======
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));

  // Show target
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.remove('hidden');

  // Update nav active states
  document.querySelectorAll('.nav a[data-page]').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update page title
  const titles = {
    home:     'Hals Sealing | Syracuse Driveway Sealing',
    services: 'Services | Hals Sealing',
    process:  'How It Works | Hals Sealing',
    coverage: 'Coverage Area | Hals Sealing',
    faq:      'FAQ | Hals Sealing',
    quote:    'Get a Free Quote | Hals Sealing',
  };
  document.title = titles[pageId] || titles.home;

  return false;
}

// ======= MOBILE MENU =======
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMobile() {
  mobileMenu.classList.remove('open');
}

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});

// ======= TOPBAR SCROLL =======
const topbar = document.getElementById('topbar');
window.addEventListener('scroll', () => {
  topbar.style.boxShadow = window.scrollY > 10
    ? '0 4px 24px rgba(0,0,0,0.5)'
    : 'none';
});

// ======= FAQ TOGGLE =======
function toggleFaq(btn) {
  const item = btn.parentElement;
  const answer = item.querySelector('.faq-a');
  const isOpen = btn.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-q.open').forEach(q => {
    q.classList.remove('open');
    q.parentElement.querySelector('.faq-a').classList.remove('open');
  });

  // Open this one if it wasn't already open
  if (!isOpen) {
    btn.classList.add('open');
    answer.classList.add('open');
  }
}

// ======= QUOTE FORM =======
function submitForm(e) {
  e.preventDefault();
  const form = e.target;
  const note = document.getElementById('formNote');
  const btn = form.querySelector('button[type="submit"]');

  // Basic validation
  const required = form.querySelectorAll('[required]');
  let valid = true;
  required.forEach(field => {
    if (!field.value.trim()) {
      field.style.borderColor = '#c0392b';
      valid = false;
    } else {
      field.style.borderColor = '';
    }
  });

  if (!valid) {
    note.style.color = '#c0392b';
    note.textContent = 'Please fill in all required fields.';
    return;
  }

  // Simulate submission (replace with real form endpoint)
  btn.disabled = true;
  btn.textContent = 'Sending...';
  note.style.color = '#555';
  note.textContent = '';

  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = 'Send Quote Request';
    note.style.color = '#2d7a2d';
    note.textContent = '✓ Got it! We\'ll reach out within 1 business day to schedule your free estimate.';
    form.reset();
    window.scrollTo({ top: document.getElementById('formNote').offsetTop - 100, behavior: 'smooth' });
  }, 1200);
}

// ======= PREVENT DEFAULT on all internal links =======
document.querySelectorAll('a[onclick]').forEach(link => {
  link.addEventListener('click', e => e.preventDefault());
});

// ======= SCROLL REVEAL =======
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

function initReveal() {
  document.querySelectorAll(
    '.why-card, .svc-preview-card, .proc-step, .service-detail-card, .tlb-step, .prep-tip, .faq-item, .expect-item'
  ).forEach(el => {
    el.classList.add('reveal-el');
    observer.observe(el);
  });
}

// Add CSS for reveal
const revealStyle = document.createElement('style');
revealStyle.textContent = `
  .reveal-el {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.55s ease, transform 0.55s ease;
  }
  .reveal-el.visible {
    opacity: 1;
    transform: none;
  }
`;
document.head.appendChild(revealStyle);

// Init on load
window.addEventListener('DOMContentLoaded', () => {
  initReveal();
  showPage('home');
});
