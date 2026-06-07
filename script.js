/* ============================================================
   ZEHRA ABBAS PECHS — LUXURY SALON WEBSITE
   Premium JavaScript · Vanilla · No Dependencies
   ============================================================ */

'use strict';

/* ── 1. LOADER ──────────────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  // Give the bar animation time to complete
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    // Trigger hero entrance
    document.getElementById('hero')?.classList.add('hero-loaded');
  }, 2000);
});
document.body.style.overflow = 'hidden';

/* ── 2. SCROLL PROGRESS BAR ─────────────────────────────────── */
const progressBar = document.getElementById('scroll-progress');
function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
}

/* ── 3. NAVBAR SCROLL STATE ─────────────────────────────────── */
const navbar = document.getElementById('navbar');
function updateNavbar() {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}

/* ── 4. BACK TO TOP ─────────────────────────────────────────── */
const btt = document.getElementById('back-to-top');
function updateBTT() {
  btt.classList.toggle('visible', window.scrollY > 500);
}
btt.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── 5. SCROLL HANDLER (unified) ────────────────────────────── */
window.addEventListener('scroll', () => {
  updateProgress();
  updateNavbar();
  updateBTT();
  revealOnScroll();
  animateCounters();
}, { passive: true });

// Initial
updateNavbar();

/* ── 6. HAMBURGER / MOBILE MENU ─────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open', isOpen);
  mobileMenu.style.display = isOpen ? 'flex' : 'none';
});

// Close on link click
document.querySelectorAll('.mm-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    mobileMenu.style.display = 'none';
  });
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    mobileMenu.style.display = 'none';
  }
});

/* ── 7. REVEAL ON SCROLL ────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Stagger child service cards
      const cards = entry.target.querySelectorAll('.service-card[data-delay]');
      cards.forEach(card => {
        const delay = parseInt(card.dataset.delay || 0) * 60;
        card.style.transitionDelay = delay + 'ms';
      });
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

function revealOnScroll() {
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}

revealEls.forEach(el => revealObserver.observe(el));
revealOnScroll(); // run on init

/* ── 8. COUNTER ANIMATION ───────────────────────────────────── */
let countersAnimated = false;

function animateCounters() {
  if (countersAnimated) return;
  const statsSection = document.getElementById('stats');
  if (!statsSection) return;
  const rect = statsSection.getBoundingClientRect();
  if (rect.top >= window.innerHeight) return;

  countersAnimated = true;
  const counters = document.querySelectorAll('.stat-number[data-target]');

  counters.forEach(counter => {
    const target = parseFloat(counter.dataset.target);
    const decimal = parseInt(counter.dataset.decimal || 0);
    const duration = 2200;
    const startTime = performance.now();
    const easeOut = t => 1 - Math.pow(1 - t, 3);

    const suffix = target > 100 ? '+' : (decimal > 0 ? '' : '');
    const prefix = decimal > 0 && target <= 10 ? '' : '';

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOut(progress);
      const current = target * easedProgress;

      if (decimal > 0) {
        counter.textContent = current.toFixed(decimal) + suffix;
      } else {
        counter.textContent = Math.floor(current).toLocaleString() + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        if (decimal > 0) {
          counter.textContent = target.toFixed(decimal) + suffix;
        } else {
          counter.textContent = target.toLocaleString() + suffix;
        }
      }
    }
    requestAnimationFrame(update);
  });
}

/* ── 9. TESTIMONIALS CAROUSEL ───────────────────────────────── */
(function() {
  const track = document.getElementById('tc-track');
  const dotsContainer = document.getElementById('tc-dots');
  if (!track || !dotsContainer) return;

  const cards = Array.from(track.querySelectorAll('.tc-card'));
  let current = 0;
  let autoInterval;
  let cardsPerView = getCardsPerView();

  function getCardsPerView() {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  }

  const totalPages = Math.max(1, cards.length - cardsPerView + 1);

  // Build dots
  function buildDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement('div');
      dot.className = 'tc-dot' + (i === current ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    document.querySelectorAll('.tc-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function getCardWidth() {
    if (!cards[0]) return 0;
    const card = cards[0];
    const gap = 20; // 1.25rem ~= 20px
    return card.offsetWidth + gap;
  }

  function goTo(index) {
    const max = Math.max(0, cards.length - cardsPerView);
    current = Math.min(Math.max(index, 0), max);
    track.style.transform = `translateX(-${current * getCardWidth()}px)`;
    updateDots();
  }

  buildDots();

  document.getElementById('tc-prev')?.addEventListener('click', () => {
    goTo(current - 1);
    resetAuto();
  });
  document.getElementById('tc-next')?.addEventListener('click', () => {
    goTo(current + 1);
    resetAuto();
  });

  function startAuto() {
    autoInterval = setInterval(() => {
      const nextPage = (current + 1) >= (cards.length - cardsPerView + 1) ? 0 : current + 1;
      goTo(nextPage);
    }, 4000);
  }

  function resetAuto() {
    clearInterval(autoInterval);
    startAuto();
  }

  startAuto();

  // Touch/swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
      resetAuto();
    }
  });

  window.addEventListener('resize', () => {
    cardsPerView = getCardsPerView();
    current = 0;
    goTo(0);
  });
})();

/* ── 10. FAQ ACCORDION ──────────────────────────────────────── */
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-q');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    // Toggle current
    if (!isOpen) item.classList.add('open');
  });
});

/* ── 11. CONTACT FORM ───────────────────────────────────────── */
const form = document.getElementById('contact-form');
const successMsg = document.getElementById('cf-success');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type=submit]');
  const original = btn.textContent;

  btn.textContent = 'Sending...';
  btn.style.opacity = '0.7';
  btn.style.pointerEvents = 'none';

  // Simulate submission
  setTimeout(() => {
    btn.textContent = '✓ Sent!';
    btn.style.opacity = '1';
    successMsg.classList.add('show');

    setTimeout(() => {
      btn.textContent = original;
      btn.style.pointerEvents = '';
      successMsg.classList.remove('show');
      form.reset();
    }, 4000);
  }, 1200);
});

/* ── 12. SMOOTH SCROLL for anchors ──────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const navHeight = navbar.offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── 13. GALLERY HOVER (light effect) ───────────────────────── */
document.querySelectorAll('.g-item').forEach(item => {
  item.addEventListener('mouseenter', function() {
    this.style.zIndex = '2';
  });
  item.addEventListener('mouseleave', function() {
    this.style.zIndex = '';
  });
  // Simple lightbox placeholder
  item.addEventListener('click', function() {
    const label = this.querySelector('.g-overlay span')?.textContent || 'Gallery';
    showLightbox(label);
  });
});

function showLightbox(title) {
  const existing = document.getElementById('lightbox');
  if (existing) existing.remove();

  const lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.style.cssText = `
    position:fixed; inset:0; z-index:9998;
    background:rgba(0,0,0,.92);
    display:flex; align-items:center; justify-content:center;
    cursor:pointer;
    animation: fadeIn .2s ease;
  `;
  lb.innerHTML = `
    <div style="text-align:center; color:white; pointer-events:none;">
      <div style="font-size:3rem; margin-bottom:1rem;">✦</div>
      <div style="font-family:'Cormorant Garamond',serif; font-size:2rem; font-weight:300; color:#D4AF37; margin-bottom:.5rem;">${title}</div>
      <div style="font-size:.72rem; letter-spacing:.2em; text-transform:uppercase; color:rgba(255,255,255,.4);">Tap to close</div>
    </div>
  `;
  lb.addEventListener('click', () => lb.remove());
  document.body.appendChild(lb);
}

/* ── 14. SERVICE CARD stagger on page load ──────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('.service-card').forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
    });
  }, 50);
});

/* ── 15. PARALLAX (subtle, performance-safe) ────────────────── */
const heroContent = document.querySelector('.hero-content');
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      if (heroContent && scrollY < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrollY * 0.25}px)`;
        heroContent.style.opacity = 1 - (scrollY / (window.innerHeight * 0.7));
      }
      // Orb parallax
      document.querySelectorAll('.orb').forEach((orb, i) => {
        const speed = (i + 1) * 0.06;
        orb.style.transform = `translateY(${scrollY * speed}px)`;
      });
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

/* ── 16. ACTIVE NAV LINK on scroll ─────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'nav-active',
          link.getAttribute('href') === '#' + entry.target.id
        );
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// Add active style inline to keep CSS clean
const navActiveStyle = document.createElement('style');
navActiveStyle.textContent = `
  .nav-links a.nav-active { color: #D4AF37 !important; }
  #navbar.scrolled .nav-links a.nav-active { color: #C997A0 !important; }
`;
document.head.appendChild(navActiveStyle);

/* ── 17. OFFER CARDS stagger animation ──────────────────────── */
const offerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.offer-card');
      cards.forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(24px)';
        card.style.transition = `opacity .5s ${i * 100}ms ease, transform .5s ${i * 100}ms ease`;
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'none';
        }, i * 100 + 50);
      });
      offerObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

const offersGrid = document.querySelector('.offers-grid');
if (offersGrid) offerObserver.observe(offersGrid);

/* ── 18. WHY CARDS stagger animation ────────────────────────── */
const whyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.why-card');
      cards.forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity .5s ${i * 80}ms ease, transform .5s ${i * 80}ms ease`;
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'none';
        }, i * 80 + 50);
      });
      whyObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

const whyGrid = document.querySelector('.why-grid');
if (whyGrid) whyObserver.observe(whyGrid);

/* ── 19. PROCESS STEPS animation ────────────────────────────── */
const processObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const steps = entry.target.querySelectorAll('.process-step');
      steps.forEach((step, i) => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(30px)';
        step.style.transition = `opacity .6s ${i * 150}ms ease, transform .6s ${i * 150}ms ease`;
        setTimeout(() => {
          step.style.opacity = '1';
          step.style.transform = 'none';
        }, i * 150 + 50);
      });
      processObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

const processTimeline = document.querySelector('.process-timeline');
if (processTimeline) processObserver.observe(processTimeline);

/* ── 20. GALLERY ITEMS stagger ──────────────────────────────── */
const galleryObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const items = entry.target.querySelectorAll('.g-item');
      items.forEach((item, i) => {
        item.style.opacity = '0';
        item.style.transform = 'scale(.95)';
        item.style.transition = `opacity .5s ${i * 60}ms ease, transform .5s ${i * 60}ms ease`;
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'none';
        }, i * 60 + 50);
      });
      galleryObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

const galleryGrid = document.getElementById('gallery-grid');
if (galleryGrid) galleryObserver.observe(galleryGrid);

/* ── 21. STATS SECTION animation ────────────────────────────── */
const statCardsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.stat-card');
      cards.forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity .5s ${i * 100}ms ease, transform .5s ${i * 100}ms ease`;
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'none';
        }, i * 100 + 50);
      });
      statCardsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

const statsGrid = document.querySelector('.stats-grid');
if (statsGrid) statCardsObserver.observe(statsGrid);

/* ── 22. MARQUEE pause on hover ─────────────────────────────── */
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
  marqueeTrack.addEventListener('mouseenter', () => {
    marqueeTrack.style.animationPlayState = 'paused';
  });
  marqueeTrack.addEventListener('mouseleave', () => {
    marqueeTrack.style.animationPlayState = 'running';
  });
}

/* ── 23. CURSOR GLOW EFFECT (desktop only) ──────────────────── */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const cursor = document.createElement('div');
  cursor.id = 'cursor-glow';
  cursor.style.cssText = `
    position:fixed; pointer-events:none; z-index:9990;
    width:300px; height:300px;
    border-radius:50%;
    background:radial-gradient(circle, rgba(201,151,160,.06) 0%, transparent 70%);
    transform:translate(-50%,-50%);
    transition:opacity .3s;
    mix-blend-mode:screen;
  `;
  document.body.appendChild(cursor);

  let mouseX = 0, mouseY = 0;
  let curX = 0, curY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    curX += (mouseX - curX) * 0.08;
    curY += (mouseY - curY) * 0.08;
    cursor.style.left = curX + 'px';
    cursor.style.top = curY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
}

/* ── 24. SERVICE CARDS reveal ───────────────────────────────── */
const serviceObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.service-card');
      cards.forEach((card, i) => {
        const delay = i * 60;
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity .5s ${delay}ms ease, transform .5s ${delay}ms ease`;
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'none';
        }, delay + 50);
      });
      serviceObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

const servicesGrid = document.querySelector('.services-grid');
if (servicesGrid) serviceObserver.observe(servicesGrid);

/* ── 25. ABOUT pillars reveal ──────────────────────────────── */
const aboutObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const pillars = entry.target.querySelectorAll('.pillar');
      pillars.forEach((p, i) => {
        p.style.opacity = '0';
        p.style.transform = 'translateX(-20px)';
        p.style.transition = `opacity .5s ${i * 120}ms ease, transform .5s ${i * 120}ms ease`;
        setTimeout(() => {
          p.style.opacity = '1';
          p.style.transform = 'none';
        }, i * 120 + 50);
      });
      aboutObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const aboutContent = document.querySelector('.about-content');
if (aboutContent) aboutObserver.observe(aboutContent);

/* ── INIT ─────────────────────────────────────────────────── */
// Ensure mobile menu hidden on load
mobileMenu.style.display = 'none';

console.log('%c✦ Zehra Abbas PECHS', 'font-size:18px; font-family:Georgia,serif; color:#D4AF37;');
console.log('%cLuxury Beauty & Hair Studio — Karachi', 'font-size:11px; color:#C997A0; letter-spacing:2px;');
