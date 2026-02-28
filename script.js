/* ============================================================
   SCRIPT.JS
   - Navigation SPA
   - Hamburger menu
   - Dark / Light mode toggle (persistance localStorage)
   - Typed text effect
   - Skill bars animation
   - Contact form
============================================================ */

// ─── 1. THEME TOGGLE ────────────────────────────────────────────────────────
const themeCheck = document.getElementById('themeCheck');
const body       = document.body;

// Restore saved preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  body.classList.add('light');
  themeCheck.checked = true;
}

themeCheck.addEventListener('change', () => {
  if (themeCheck.checked) {
    body.classList.add('light');
    localStorage.setItem('theme', 'light');
  } else {
    body.classList.remove('light');
    localStorage.setItem('theme', 'dark');
  }
});

// ─── 2. NAVIGATION SPA ──────────────────────────────────────────────────────
const navLinks   = document.querySelectorAll('.nav-link');
const sections   = document.querySelectorAll('.section');
const navCenter  = document.getElementById('navCenter');
const hamburger  = document.getElementById('hamburger');

function showSection(targetId) {
  sections.forEach(s => {
    if (s.id === targetId) {
      s.classList.remove('hidden');
      // Animate children in
      const kids = s.querySelectorAll(
        '.portfolio-card, .service-card, .about-grid > *, .contact-wrapper > *, .stat'
      );
      kids.forEach((el, i) => {
        el.style.opacity   = '0';
        el.style.transform = 'translateY(28px)';
        el.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`;
        requestAnimationFrame(() => {
          el.style.opacity   = '1';
          el.style.transform = 'translateY(0)';
        });
      });
      // Trigger skill bars if About
      if (targetId === 'about') triggerSkillBars();
    } else {
      s.classList.add('hidden');
    }
  });

  navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === targetId));

  // Close mobile menu
  navCenter.classList.remove('open');
  hamburger.classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    showSection(link.dataset.section);
  });
});

// Inline nav triggers (buttons inside sections)
document.querySelectorAll('.nav-trigger').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    showSection(btn.dataset.target);
  });
});

// ─── 3. HAMBURGER ────────────────────────────────────────────────────────────
hamburger.addEventListener('click', () => {
  navCenter.classList.toggle('open');
  hamburger.classList.toggle('open');
});

// Close menu when clicking outside
document.addEventListener('click', e => {
  if (!navCenter.contains(e.target) && !hamburger.contains(e.target)) {
    navCenter.classList.remove('open');
    hamburger.classList.remove('open');
  }
});

// ─── 4. TYPED TEXT ──────────────────────────────────────────────────────────
const typedEl   = document.getElementById('typed');
const words     = ['Etudiant', 'Développeur', 'Designer', 'Créateur'];
let   wordIndex = 0;
let   charIndex = 0;
let   deleting  = false;

function type() {
  const word = words[wordIndex];

  if (deleting) {
    typedEl.textContent = word.substring(0, --charIndex);
  } else {
    typedEl.textContent = word.substring(0, ++charIndex);
  }

  let delay = deleting ? 55 : 105;

  if (!deleting && charIndex === word.length) {
    delay    = 1900;
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting  = false;
    wordIndex = (wordIndex + 1) % words.length;
    delay     = 380;
  }

  setTimeout(type, delay);
}

type();

// ─── 5. SKILL BARS ──────────────────────────────────────────────────────────
let skillsTriggered = false;

function triggerSkillBars() {
  if (skillsTriggered) return;
  skillsTriggered = true;

  document.querySelectorAll('.skill-fill').forEach(bar => {
    const target = bar.dataset.width || '0';
    // Slight delay so the section animation plays first
    setTimeout(() => {
      bar.style.width = target + '%';
    }, 300);
  });
}

// ─── 6. CONTACT FORM ────────────────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const btn = contactForm.querySelector('.btn-primary');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Envoi…';
    btn.disabled  = true;

    // Simulated send — replace with fetch/EmailJS for production
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.disabled  = false;
      formSuccess.classList.add('show');
      contactForm.reset();
      setTimeout(() => formSuccess.classList.remove('show'), 4500);
    }, 1600);
  });
}

// ─── 7. HASH ROUTING ON LOAD ────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  const hash  = location.hash.replace('#', '');
  const valid = ['home', 'about', 'portfolio', 'service', 'contact'];
  showSection(valid.includes(hash) ? hash : 'home');
});