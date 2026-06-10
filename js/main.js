
/* ═══════════════════════════════════════════
   MARCIA PINILLA — JS EFFECTS ENGINE
═══════════════════════════════════════════ */

// ── 1. PAGE LOADER ──────────────────────────
(function(){
  const loader = document.getElementById('loader');
  const bar    = document.getElementById('loader-bar');
  const letters = loader.querySelectorAll('.loader-name span');

  // Animate letters in
  letters.forEach((s, i) => setTimeout(() => s.classList.add('up'), 80 + i * 45));

  // Animate bar
  let w = 0;
  const iv = setInterval(() => {
    w = Math.min(w + Math.random() * 12, 100);
    bar.style.width = w + '%';
    if (w >= 100) {
      clearInterval(iv);
      setTimeout(() => {
        loader.classList.add('done');
        // Trigger hero reveals immediately after load
        document.querySelectorAll('.hero .reveal, .hero .reveal-left, .hero .reveal-scale').forEach(el => {
          el.classList.add('visible');
        });
        // Start counters
        startCounters();
      }, 300);
    }
  }, 40);
})();

// ── 2. CUSTOM CURSOR ─────────────────────────
(function(){
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mx = -100, my = -100, rx = -100, ry = -100;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  // Lag ring
  (function loop(){
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(loop);
  })();

  // Hover state
  document.querySelectorAll('a, button, .project-card, .featured-project, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
  document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-click'));
})();

// ── 3. SCROLL PROGRESS BAR ───────────────────
(function(){
  const bar = document.getElementById('progress-bar');
  window.addEventListener('scroll', () => {
    const s = document.documentElement.scrollTop;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (s / h * 100) + '%';
  }, { passive: true });
})();

// ── 4. NAV SHRINK ON SCROLL ──────────────────
(function(){
  const nav = document.querySelector('nav.topnav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
})();

// ── 5. PARALLAX – hero photo ─────────────────
(function(){
  const photo = document.querySelector('.hero-photo');
  if (!photo) return;
  const isMobile = () => window.innerWidth < 768;

  window.addEventListener('scroll', () => {
    if (isMobile()) return;
    const y = window.scrollY;
    photo.style.transform = `translateY(${y * 0.28}px) scale(1.08)`;
  }, { passive: true });
})();

// ── 6. PARALLAX – featured images ────────────
(function(){
  const isMobile = () => window.innerWidth < 768;
  document.querySelectorAll('.feat-image img').forEach(img => {
    img.style.transform = 'scale(1.1) translateY(0)';
    window.addEventListener('scroll', () => {
      if (isMobile()) return;
      const rect = img.closest('.feat-image').getBoundingClientRect();
      const mid  = window.innerHeight / 2;
      const dist = (rect.top + rect.height / 2 - mid) / window.innerHeight;
      img.style.transform = `scale(1.1) translateY(${dist * 40}px)`;
    }, { passive: true });
  });
})();

// ── 7. SCROLL REVEAL (IntersectionObserver) ──
(function(){
  const opts = { threshold: 0.12 };
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');

      // Animate section title underline
      e.target.querySelectorAll('.sec-title').forEach(t => t.classList.add('title-line'));

      // Animate skill bars when skills section visible
      if (e.target.id === 'skills-grid') {
        e.target.classList.add('skills-animated');
      }
      io.unobserve(e.target);
    });
  }, opts);

  document.querySelectorAll('.reveal, .reveal-left, .reveal-scale, .stagger').forEach(el => {
    // Skip hero elements (handled after loader)
    if (!el.closest('.hero')) io.observe(el);
  });

  // Observe skills grid separately
  const sg = document.getElementById('skills-grid');
  if (sg) io.observe(sg);

  // Section titles
  const titleObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('title-line');
        titleObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.sec-title').forEach(t => titleObs.observe(t));
})();

// ── 8. COUNTER ANIMATION ─────────────────────
function startCounters() {
  document.querySelectorAll('.stat-n[data-target]').forEach(el => {
    const target = +el.dataset.target;
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

// ── 9. MAGNETIC BUTTONS ──────────────────────
(function(){
  const isMobile = () => window.innerWidth < 768;
  document.querySelectorAll('.btn-accent, .btn-outline, .nav-cta').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      if (isMobile()) return;
      const r   = btn.getBoundingClientRect();
      const dx  = e.clientX - (r.left + r.width  / 2);
      const dy  = e.clientY - (r.top  + r.height / 2);
      btn.style.transform = `translate(${dx * 0.25}px, ${dy * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();

// ── 10. FEATURED PROJECT 3D TILT ─────────────
(function(){
  const isMobile = () => window.innerWidth < 768;
  document.querySelectorAll('.featured-project').forEach(card => {
    card.addEventListener('mousemove', e => {
      if (isMobile()) return;
      const r   = card.getBoundingClientRect();
      const dx  = (e.clientX - r.left) / r.width  - 0.5;
      const dy  = (e.clientY - r.top)  / r.height - 0.5;
      card.style.transform = `perspective(1200px) rotateY(${dx * 3}deg) rotateX(${-dy * 2}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

// ── 11. PROJECT CARD FILTER (with animation) ─
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach((card, i) => {
      const show = f === 'all' || card.dataset.cat === f;
      if (show) {
        card.classList.remove('hidden');
        card.style.animation = 'none';
        requestAnimationFrame(() => {
          card.style.animation = '';
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.transition = 'opacity .4s ease, transform .4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 30 + i * 50);
        });
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── 12. SMOOTH HOVER NAV UNDERLINE ───────────
(function(){
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.style.position = 'relative';
    link.insertAdjacentHTML('beforeend',
      '<span style="position:absolute;bottom:-2px;left:0;width:0;height:1px;background:var(--accent);transition:width .25s ease;display:block"></span>'
    );
    link.addEventListener('mouseenter', () => link.querySelector('span').style.width = '100%');
    link.addEventListener('mouseleave', () => link.querySelector('span').style.width = '0');
  });
})();

// ── 13. HERO MOUSE PARALLAX (subtle) ─────────
(function(){
  const left = document.querySelector('.hero-left');
  if (!left) return;
  const isMobile = () => window.innerWidth < 768;
  document.addEventListener('mousemove', e => {
    if (isMobile()) return;
    const cx = (e.clientX / window.innerWidth  - 0.5) * 2;
    const cy = (e.clientY / window.innerHeight - 0.5) * 2;
    left.style.transform = `translate(${cx * 6}px, ${cy * 4}px)`;
  });
})();