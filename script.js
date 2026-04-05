/* ═══════════════════════════════════════════════════════════════
   AMIRTHAVARSHAN.R — PORTFOLIO JS
   Features: Canvas Particles, Theme Toggle, Scroll Animations,
             Typewriter, Counter, Custom Cursor, Skill Bars
═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ════════════════════════════════════════════════
  // 1. THEME TOGGLE
  // ════════════════════════════════════════════════
  const html = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const saved = localStorage.getItem('ar-theme') || 'dark';
  html.setAttribute('data-theme', saved);

  themeBtn.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('ar-theme', next);
    initCanvas(); // re-init canvas with theme colours
  });


  // ════════════════════════════════════════════════
  // 2. MOVING PARTICLE CANVAS BACKGROUND
  // ════════════════════════════════════════════════
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], animId;
  const MAX_DIST = 130;

  function resizeCanvas() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function getAccent() {
    return html.getAttribute('data-theme') === 'dark'
      ? { r: 0, g: 212, b: 255 }
      : { r: 0, g: 150, b: 200 };
  }

  class Particle {
    constructor() { this.reset(true); }

    reset(init = false) {
      this.x  = Math.random() * W;
      this.y  = init ? Math.random() * H : H + 10;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = -(Math.random() * 0.4 + 0.15);
      this.r  = Math.random() * 1.8 + 0.4;
      this.alpha = Math.random() * 0.5 + 0.15;
      this.pulse = Math.random() * Math.PI * 2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.pulse += 0.02;
      this.alpha = (Math.sin(this.pulse) * 0.2 + 0.3);
      if (this.y < -10 || this.x < -10 || this.x > W + 10) this.reset();
    }

    draw(c) {
      const a = getAccent();
      c.beginPath();
      c.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      c.fillStyle = `rgba(${a.r},${a.g},${a.b},${this.alpha})`;
      c.fill();
    }
  }

  function initCanvas() {
    cancelAnimationFrame(animId);
    resizeCanvas();
    const COUNT = Math.floor((W * H) / 9000);
    particles = Array.from({ length: COUNT }, () => new Particle());
    animate();
  }

  function drawConnections() {
    const a = getAccent();
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${a.r},${a.g},${a.b},${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  // Mouse repulsion
  let mx = -9999, my = -9999;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function animate() {
    ctx.clearRect(0, 0, W, H);
    for (const p of particles) {
      // repulsion
      const dx = p.x - mx, dy = p.y - my;
      const d  = Math.sqrt(dx * dx + dy * dy);
      if (d < 90) {
        p.x += (dx / d) * 1.2;
        p.y += (dy / d) * 1.2;
      }
      p.update();
      p.draw(ctx);
    }
    drawConnections();
    animId = requestAnimationFrame(animate);
  }

  window.addEventListener('resize', initCanvas);
  initCanvas();


  // ════════════════════════════════════════════════
  // 3. CUSTOM CURSOR
  // ════════════════════════════════════════════════
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let fx = 0, fy = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; });

  function moveCursor() {
    cursor.style.left   = cx + 'px';
    cursor.style.top    = cy + 'px';
    fx += (cx - fx) * 0.12;
    fy += (cy - fy) * 0.12;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(moveCursor);
  }
  moveCursor();

  document.querySelectorAll('a, button, .tech-tag, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform   = 'translate(-50%,-50%) scale(2.5)';
      follower.style.transform = 'translate(-50%,-50%) scale(1.5)';
      follower.style.opacity   = '0.3';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform   = 'translate(-50%,-50%) scale(1)';
      follower.style.transform = 'translate(-50%,-50%) scale(1)';
      follower.style.opacity   = '0.6';
    });
  });


  // ════════════════════════════════════════════════
  // 4. NAVBAR SCROLL EFFECT
  // ════════════════════════════════════════════════
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });


  // ════════════════════════════════════════════════
  // 5. HAMBURGER / MOBILE MENU
  // ════════════════════════════════════════════════
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });

  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
    });
  });


  // ════════════════════════════════════════════════
  // 6. TYPEWRITER EFFECT
  // ════════════════════════════════════════════════
  const roles = [
    'Full-Stack Developer',
    'UI/UX Enthusiast',
    'Python Developer',
    'Problem Solver',
    'Open Source Contributor',
  ];
  const roleEl = document.getElementById('roleText');
  let rI = 0, cI = 0, deleting = false;

  function typeWriter() {
    const word = roles[rI];
    if (!deleting) {
      roleEl.textContent = word.slice(0, ++cI);
      if (cI === word.length) { deleting = true; setTimeout(typeWriter, 1800); return; }
    } else {
      roleEl.textContent = word.slice(0, --cI);
      if (cI === 0) { deleting = false; rI = (rI + 1) % roles.length; setTimeout(typeWriter, 400); return; }
    }
    setTimeout(typeWriter, deleting ? 60 : 100);
  }
  typeWriter();


  // ════════════════════════════════════════════════
  // 7. INTERSECTION OBSERVER — REVEAL + COUNTERS + SKILLS
  // ════════════════════════════════════════════════
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
          // Skill bar fill
          entry.target.querySelectorAll('.skill-item').forEach(item => {
            const fill = item.querySelector('.skill-fill');
            if (fill) fill.style.width = item.dataset.level + '%';
          });
          // Counter
          entry.target.querySelectorAll('.stat-number').forEach(el => {
            animateCounter(el);
          });
        }, idx * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  reveals.forEach(el => observer.observe(el));

  // Skill bars on parent reveal
  document.querySelectorAll('.skill-category').forEach(cat => {
    const catObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        cat.querySelectorAll('.skill-item').forEach(item => {
          const fill = item.querySelector('.skill-fill');
          if (fill) fill.style.width = item.dataset.level + '%';
        });
        catObs.disconnect();
      }
    }, { threshold: 0.3 });
    catObs.observe(cat);
  });


  // ════════════════════════════════════════════════
  // 8. COUNTER ANIMATION
  // ════════════════════════════════════════════════
  function animateCounter(el) {
    const target = +el.dataset.target;
    const dur    = 1600;
    const start  = performance.now();
    const step   = (now) => {
      const t = Math.min((now - start) / dur, 1);
      const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
      el.textContent = Math.floor(ease * target);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  }


  // ════════════════════════════════════════════════
  // 9. STAGGER HERO ELEMENTS
  // ════════════════════════════════════════════════
  const heroItems = document.querySelectorAll('.hero .reveal');
  heroItems.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 150);
  });


  // ════════════════════════════════════════════════
  // 10. SMOOTH ACTIVE NAV LINK ON SCROLL
  // ════════════════════════════════════════════════
  const sections    = document.querySelectorAll('section[id]');
  const navLinks    = document.querySelectorAll('.nav-links a');

  const secObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => secObserver.observe(s));

  // ── Add active style ──
  const style = document.createElement('style');
  style.textContent = `.nav-links a.active { color: var(--text) !important; }
  .nav-links a.active::after { width: 100% !important; }`;
  document.head.appendChild(style);


  // ════════════════════════════════════════════════
  // 11. CONTACT FORM
  // ════════════════════════════════════════════════
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(() => {
      success.classList.add('show');
      form.reset();
      btn.innerHTML = '<span class="btn-text">Send Message</span><span class="btn-icon">→</span>';
      btn.disabled = false;
      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1200);
  });


  // ════════════════════════════════════════════════
  // 12. TILT EFFECT ON PROJECT CARDS
  // ════════════════════════════════════════════════
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const xPct = ((e.clientX - r.left) / r.width  - 0.5) * 2;
      const yPct = ((e.clientY - r.top)  / r.height - 0.5) * 2;
      card.style.transform = `translateY(-8px) rotateY(${xPct * 6}deg) rotateX(${-yPct * 4}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });


  // ════════════════════════════════════════════════
  // 13. TECH TAG RIPPLE
  // ════════════════════════════════════════════════
  document.querySelectorAll('.tech-tag').forEach(tag => {
    tag.addEventListener('click', e => {
      const ripple = document.createElement('span');
      const rect   = tag.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position:absolute; border-radius:50%;
        width:${size}px; height:${size}px;
        left:${e.clientX - rect.left - size/2}px;
        top:${e.clientY - rect.top  - size/2}px;
        background:rgba(0,212,255,0.25);
        transform:scale(0); animation: ripple .5s ease-out; pointer-events:none;`;
      tag.style.position = 'relative';
      tag.style.overflow = 'hidden';
      tag.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });
  });

  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `@keyframes ripple {
    to { transform: scale(2.5); opacity: 0; }
  }`;
  document.head.appendChild(rippleStyle);


  // ════════════════════════════════════════════════
  // 14. PAGE LOAD PROGRESS BAR
  // ════════════════════════════════════════════════
  const bar = document.createElement('div');
  bar.style.cssText = `
    position:fixed; top:0; left:0; height:3px; z-index:9999;
    background:linear-gradient(90deg,#00d4ff,#7c3aed);
    width:0%; transition:width .3s ease;
    box-shadow:0 0 10px rgba(0,212,255,.7);`;
  document.body.prepend(bar);

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress > 90) { clearInterval(interval); progress = 90; }
    bar.style.width = progress + '%';
  }, 200);

  window.addEventListener('load', () => {
    clearInterval(interval);
    bar.style.width = '100%';
    setTimeout(() => { bar.style.opacity = '0'; }, 400);
  });


  // ════════════════════════════════════════════════
  // 15. FLOATING CARDS MOUSE PARALLAX
  // ════════════════════════════════════════════════
  const floatCards = document.querySelectorAll('.floating-card');
  document.addEventListener('mousemove', e => {
    const xRatio = (e.clientX / window.innerWidth  - 0.5) * 2;
    const yRatio = (e.clientY / window.innerHeight - 0.5) * 2;
    floatCards.forEach((card, i) => {
      const depth = 0.015 + i * 0.008;
      card.style.transform = `translate(${xRatio * depth * 60}px, ${yRatio * depth * 40}px)`;
    });
  });

}); // DOMContentLoaded
