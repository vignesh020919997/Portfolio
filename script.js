/* =====================================================
   ANTI-GRAVITY PORTFOLIO — script.js
   Vignesh Gnanadurai
   ===================================================== */

'use strict';

/* ─────────────────────────────────────────
   1. PARTICLE CANVAS
   ───────────────────────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [], mouse = { x: null, y: null };

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); spawnParticles(); });
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  const COLORS = [
    'rgba(91,141,239,',
    'rgba(168,85,247,',
    'rgba(130,180,255,',
    'rgba(200,160,255,'
  ];

  function Particle() { this.reset(true); }
  Particle.prototype.reset = function(initial) {
    this.x  = Math.random() * W;
    this.y  = initial ? Math.random() * H : H + 10;
    this.r  = Math.random() * 1.8 + 0.4;
    this.a  = Math.random() * 0.6 + 0.15;
    this.vx = (Math.random() - 0.5) * 0.35;
    this.vy = -(Math.random() * 0.5 + 0.15);
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.pulse = Math.random() * Math.PI * 2;
    this.pulseSpeed = 0.015 + Math.random() * 0.02;
  };
  Particle.prototype.update = function() {
    this.pulse += this.pulseSpeed;
    this.x += this.vx;
    this.y += this.vy;

    // Subtle mouse repulsion
    if (mouse.x !== null) {
      const dx = this.x - mouse.x, dy = this.y - mouse.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 120) {
        const force = (120 - dist) / 120 * 0.5;
        this.x += (dx / dist) * force;
        this.y += (dy / dist) * force;
      }
    }
    if (this.y < -10) this.reset(false);
  };
  Particle.prototype.draw = function() {
    const alpha = this.a * (0.7 + 0.3 * Math.sin(this.pulse));
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color + alpha + ')';
    ctx.fill();
  };

  function spawnParticles() {
    const count = Math.floor((W * H) / 14000);
    particles = Array.from({ length: Math.min(count, 140) }, () => new Particle());
  }
  spawnParticles();

  let lineThreshold = 140;
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i], p2 = particles[j];
        const dx = p1.x - p2.x, dy = p1.y - p2.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < lineThreshold) {
          const alpha = (1 - dist / lineThreshold) * 0.18;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(91,141,239,${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawLines();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
})();


/* ─────────────────────────────────────────
   2. NAVBAR — scroll shrink & active link
   ───────────────────────────────────────── */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const navLinks  = document.querySelectorAll('.nav-link');
  const sections  = document.querySelectorAll('section[id]');
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    // Active section highlight
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 150) current = sec.getAttribute('id');
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }, { passive: true });

  // Hamburger
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
  });
  navLinks.forEach(a => a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  }));
})();


/* ─────────────────────────────────────────
   3. THEME TOGGLE (Dark / Light)
   ───────────────────────────────────────── */
(function initTheme() {
  const btn  = document.getElementById('theme-toggle');
  const html = document.documentElement;
  const saved = localStorage.getItem('ag-theme') || 'dark';
  html.setAttribute('data-theme', saved);

  btn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('ag-theme', next);
  });
})();


/* ─────────────────────────────────────────
   4. TYPING ANIMATION
   ───────────────────────────────────────── */
(function initTyping() {
  const el    = document.getElementById('typing-text');
  const roles = [
    'DevOps Engineer',
    'Cloud Architect',
    'Kubernetes Expert',
    'Infrastructure Wizard',
    'CI/CD Specialist',
    'Linux Enthusiast'
  ];
  let ri = 0, ci = 0, deleting = false;

  function type() {
    const word = roles[ri];
    if (!deleting) {
      el.textContent = word.slice(0, ++ci);
      if (ci === word.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
      setTimeout(type, 90);
    } else {
      el.textContent = word.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        ri = (ri + 1) % roles.length;
        setTimeout(type, 350);
        return;
      }
      setTimeout(type, 45);
    }
  }
  setTimeout(type, 1200);
})();


/* ─────────────────────────────────────────
   5. SCROLL REVEAL
   ───────────────────────────────────────── */
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = entry.target.closest('.skills-grid, .cert-grid, .projects-grid, .about-stats, .contact-info');
        const delay = siblings
          ? Array.from(siblings.children).indexOf(entry.target) * 80
          : 0;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
})();


/* ─────────────────────────────────────────
   6. SKILL BARS — animate on reveal
   ───────────────────────────────────────── */
(function initSkillBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.skill-fill');
        if (fill) {
          const level = fill.getAttribute('data-level');
          setTimeout(() => { fill.style.width = level + '%'; }, 200);
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-card').forEach(card => observer.observe(card));
})();


/* ─────────────────────────────────────────
   7. 3D TILT EFFECT
   ───────────────────────────────────────── */
(function initTilt() {
  const cards = document.querySelectorAll('.tilt-card');
  const MAX   = 12; // max tilt degrees

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = (e.clientX - cx) / (rect.width  / 2);
      const dy   = (e.clientY - cy) / (rect.height / 2);
      const rotX = -dy * MAX;
      const rotY =  dx * MAX;

      card.style.transform = `
        perspective(800px)
        rotateX(${rotX}deg)
        rotateY(${rotY}deg)
        scale3d(1.03, 1.03, 1.03)
      `;
      card.style.transition = 'transform 0.08s ease';

      // Dynamic glare
      let glare = card.querySelector('.tilt-glare');
      if (!glare) {
        glare = document.createElement('div');
        glare.className = 'tilt-glare';
        glare.style.cssText = `
          position:absolute;inset:0;border-radius:inherit;pointer-events:none;
          background:radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,0.08) 0%,transparent 65%);
          z-index:5;
        `;
        card.style.position = 'relative';
        card.style.overflow = 'hidden';
        card.appendChild(glare);
      }
      const mx = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1) + '%';
      const my = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1) + '%';
      glare.style.setProperty('--mx', mx);
      glare.style.setProperty('--my', my);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform  = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)';
      card.style.transition = 'transform 0.45s cubic-bezier(0.4,0,0.2,1)';
      const glare = card.querySelector('.tilt-glare');
      if (glare) glare.style.opacity = '0';
    });

    card.addEventListener('mouseenter', () => {
      const glare = card.querySelector('.tilt-glare');
      if (glare) glare.style.opacity = '1';
    });
  });
})();


/* ─────────────────────────────────────────
   8. PARALLAX — hero content follows mouse
   ───────────────────────────────────────── */
(function initParallax() {
  const heroContent = document.querySelector('.hero-content');
  const glows = document.querySelectorAll('.hero-glow');
  if (!heroContent) return;

  document.addEventListener('mousemove', e => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx; // -1 to 1
    const dy = (e.clientY - cy) / cy;

    heroContent.style.transform = `translate(${dx * 10}px, ${dy * 8}px)`;
    glows.forEach((g, i) => {
      const f = i === 0 ? 1 : -1;
      g.style.transform = `translate(${dx * 22 * f - 60 * (i===0?1:0)}%, ${dy * 18 * f}px)`;
    });
  });
})();


/* ─────────────────────────────────────────
   9. CONTACT FORM
   ───────────────────────────────────────── */
(function initForm() {
  const form = document.getElementById('contact-form');
  const msg  = document.getElementById('form-msg');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Sending…';
    msg.textContent = '';
    msg.className = 'form-msg';

    // Simulate async send
    setTimeout(() => {
      msg.textContent = '✅ Message sent! I\'ll get back to you soon.';
      msg.classList.add('success');
      form.reset();
      btn.disabled = false;
      btn.querySelector('span').textContent = 'Send Message';
      setTimeout(() => { msg.textContent = ''; msg.className = 'form-msg'; }, 5000);
    }, 1500);
  });
})();


/* ─────────────────────────────────────────
   10. SMOOTH SCROLL for anchor links
   ───────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: 'smooth' });
  });
});
