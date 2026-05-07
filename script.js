// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== MOBILE MENU =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('active');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
  });
});

// ===== SCROLL REVEAL ENGINE =====
const revealElements = () => {
  const elements = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay || 0;
        setTimeout(() => {
          el.classList.add('revealed');
        }, delay);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  elements.forEach(el => observer.observe(el));
};

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, prefix = '', suffix = '') {
  const duration = 2000;
  const steps = 60;
  const stepTime = duration / steps;
  let current = 0;
  const increment = target / steps;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = prefix + Math.floor(current).toLocaleString('ar-EG') + suffix;
  }, stepTime);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNums = entry.target.querySelectorAll('.stat-num');
      statNums.forEach(el => {
        const raw = el.textContent.trim();
        if (raw.includes('50,000')) animateCounter(el, 50000, '+');
        else if (raw.includes('15'))  animateCounter(el, 15, '+');
        else if (raw.includes('100')) animateCounter(el, 100, '', '%');
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsRow = document.querySelector('.stats-row');
if (statsRow) statsObserver.observe(statsRow);

// ===== STAGGERED CARD ANIMATIONS =====
const staggerGroups = [
  { selector: '.services-grid .srv-card',     delay: 100 },
  { selector: '.why-grid .why-card',          delay: 100 },
  { selector: '.steps-row .step-card',        delay: 150 },
  { selector: '.reviews-grid .review-card',   delay: 120 },
  { selector: '.contact-grid .contact-card',  delay: 130 },
  { selector: '.appliances-list .app-item',   delay: 80  },
];

staggerGroups.forEach(({ selector, delay }) => {
  const cards = document.querySelectorAll(selector);
  cards.forEach((card, i) => {
    card.setAttribute('data-reveal', '');
    card.setAttribute('data-delay', i * delay);
  });
});

// Section heading animations
document.querySelectorAll('.section-head').forEach(el => {
  el.setAttribute('data-reveal', '');
  el.setAttribute('data-delay', '0');
  el.classList.add('reveal-up');
});

// Team section
const teamText = document.querySelector('.team-text');
const teamImg  = document.querySelector('.team-img-wrap');
if (teamText) { teamText.setAttribute('data-reveal', ''); teamText.classList.add('reveal-right'); }
if (teamImg)  { teamImg.setAttribute('data-reveal', '');  teamImg.classList.add('reveal-left');  }

// Appliances image
const appImg = document.querySelector('.appliances-img');
if (appImg) { appImg.setAttribute('data-reveal', ''); appImg.classList.add('reveal-left'); }

// Hero badge (immediate on load)
const heroBadge = document.querySelector('.hero-badge');
if (heroBadge) {
  heroBadge.style.animationDelay = '0.3s';
}

// Init
revealElements();

// ===== SMOOTH PARALLAX ON HERO =====
window.addEventListener('scroll', () => {
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg && window.scrollY < window.innerHeight) {
    heroBg.style.transform = `translateY(${window.scrollY * 0.35}px)`;
  }
}, { passive: true });

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navLinksList = document.querySelectorAll('.nav-links a[href^="#"]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinksList.forEach(a => {
    a.classList.toggle('active-link', a.getAttribute('href') === '#' + current);
  });
}, { passive: true });

// ===== INFINITE MARQUEE SLIDER =====
(function () {
  const outer = document.querySelector('.marquee-outer');
  const track = document.querySelector('.marquee-track');
  if (!outer || !track) return;

  // Force LTR on track inline (belt & suspenders with CSS)
  outer.style.direction = 'ltr';

  // Clone ALL cards once for seamless loop
  const origCards = Array.from(track.children);
  origCards.forEach(card => {
    const clone = card.cloneNode(true);
    clone.querySelectorAll('img').forEach(img => img.loading = 'eager');
    track.appendChild(clone);
  });

  // Use scrollLeft on the outer container for smooth infinite scroll
  // This avoids all RTL/translateX issues
  let scrollSpeed = 1;       // px per frame
  let paused = false;

  function tick() {
    if (!paused) {
      outer.scrollLeft += scrollSpeed;

      // When we've scrolled past the first set of cards, jump back to start
      // track.scrollWidth / 2 = width of original cards
      const halfWidth = track.scrollWidth / 2;
      if (outer.scrollLeft >= halfWidth) {
        outer.scrollLeft -= halfWidth;
      }
    }
    requestAnimationFrame(tick);
  }

  // Pause on hover
  outer.addEventListener('mouseenter', () => paused = true);
  outer.addEventListener('mouseleave', () => paused = false);

  // Pause on touch
  outer.addEventListener('touchstart', () => paused = true, { passive: true });
  outer.addEventListener('touchend', () => {
    setTimeout(() => paused = false, 1000);
  }, { passive: true });

  // Start
  requestAnimationFrame(tick);
})();
