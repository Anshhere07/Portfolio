// Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

if (menuBtn && menu) {
  menuBtn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    menu.classList.toggle('flex');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      menu.classList.remove('flex');
    });
  });
}

// Typed.js Role Animation
if (typeof Typed !== 'undefined' && document.querySelector('.role')) {
  new Typed('.role', {
    strings: [
      'Video Editor & Motion Artist',
      'Social Media Strategist',
      'Reels & Content Creator',
      'Frontend Developer',
    ],
    loop: true,
    typeSpeed: 75,
    backSpeed: 45,
    backDelay: 1200,
  });
}

// Interactive 3D Particle Mesh Background in Hero
(function initHero3DCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  let mouseX = 0;
  let mouseY = 0;
  let isHeroVisible = true;
  let rafId = null;

  const COUNT = 52;
  const FOV = 360;
  const points = Array.from({ length: COUNT }, (_, i) => ({
    x: (Math.random() - 0.5) * 900,
    y: (Math.random() - 0.5) * 650,
    z: Math.random() * 600 - 150,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    color: i % 3 === 0 ? '#38BDF8' : '#FFFFFF',
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / width - 0.5) * 2;
    mouseY = (e.clientY / height - 0.5) * 2;
  });

  function render() {
    if (!isHeroVisible) {
      rafId = null;
      return;
    }
    ctx.clearRect(0, 0, width, height);
    const projected = [];

    for (const p of points) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x > 480 || p.x < -480) p.vx *= -1;
      if (p.y > 360 || p.y < -360) p.vy *= -1;

      // Subtle 3D camera rotation from mouse
      const rx = p.x + mouseX * 45;
      const ry = p.y + mouseY * 35;
      const depth = FOV + p.z;
      if (depth <= 10) continue;

      const scale = FOV / depth;
      const sx = width / 2 + rx * scale;
      const sy = height / 2 + ry * scale;
      projected.push({ sx, sy, scale, color: p.color });
    }

    // Connect nearby 3D nodes
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      for (let j = i + 1; j < projected.length; j++) {
        const b = projected[j];
        const dx = a.sx - b.sx;
        const dy = a.sy - b.sy;
        const dist = Math.hypot(dx, dy);
        if (dist < 135) {
          const alpha = (1 - dist / 135) * 0.22;
          ctx.strokeStyle = i % 3 === 0 ? `rgba(56, 189, 248, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }

      ctx.fillStyle = a.color;
      ctx.beginPath();
      ctx.arc(a.sx, a.sy, Math.max(1.2, a.scale * 2.1), 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = requestAnimationFrame(render);
  }

  const heroSection = document.getElementById('home');
  if (heroSection && 'IntersectionObserver' in window) {
    const heroVisObserver = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0].isIntersecting;
        if (isHeroVisible && !rafId) {
          rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.05 }
    );
    heroVisObserver.observe(heroSection);
  }

  rafId = requestAnimationFrame(render);
})();

// Interactive 3D Mouse-Tilt & Cursor Spotlight for Cards
document.querySelectorAll('[data-tilt]').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 7;
    const rotateX = -((y - centerY) / centerY) * 7;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
});

// 9:16 On-Site Reel Studio Switcher
(function initReelStudio() {
  const iframe = document.getElementById('reel-embed-iframe');
  const titleEl = document.getElementById('active-reel-title');
  const handleEl = document.getElementById('active-reel-handle');
  const switchBtns = document.querySelectorAll('.reel-switch-btn');
  const clientTabs = document.querySelectorAll('.client-tab');
  if (!iframe || !switchBtns.length) return;

  function activateReel(btn) {
    const url = btn.dataset.reelUrl;
    const name = btn.dataset.clientName;
    const handle = btn.dataset.clientHandle;

    if (url && iframe.src !== url) {
      iframe.src = url;
    }
    if (titleEl && name) titleEl.textContent = name;
    if (handleEl && handle) handleEl.textContent = handle;

    switchBtns.forEach((b) => {
      b.classList.remove('bg-white', 'text-black');
      b.classList.add('bg-white/10', 'text-zinc-200');
    });
    btn.classList.add('bg-white', 'text-black');
    btn.classList.remove('bg-white/10', 'text-zinc-200');

    clientTabs.forEach((tab) => tab.classList.remove('is-active'));
    const parentTab = btn.closest('.client-tab');
    if (parentTab) parentTab.classList.add('is-active');
  }

  switchBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      activateReel(btn);
    });
  });

  clientTabs.forEach((tab) => {
    tab.addEventListener('click', (e) => {
      if (e.target.closest('a') || e.target.closest('button')) return;
      const firstBtn = tab.querySelector('.reel-switch-btn');
      if (firstBtn) activateReel(firstBtn);
    });
  });
})();

// Smooth Inertia Scroll (Lenis) + GPU-Composited GSAP ScrollTrigger Animations
(function initHypeScrollAnimations() {
  const revealEls = document.querySelectorAll('.reveal-blur');

  // Helper: Split section headings into masked words while preserving colored <span>s
  function splitHeadingWords(heading) {
    const walk = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const mask = document.createElement('span');
            mask.className = 'word-mask';
            const inner = document.createElement('span');
            inner.className = 'word-inner';
            inner.textContent = part;
            mask.appendChild(inner);
            frag.appendChild(mask);
          }
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        Array.from(node.childNodes).forEach(walk);
      }
    };
    walk(heading);
    return heading.querySelectorAll('.word-inner');
  }

  if (typeof Lenis !== 'undefined' && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation via Lenis
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          lenis.scrollTo(targetEl, { offset: -36 });
        }
      });
    });

    // Hero Entrance Timeline (immediate kinetic reveal)
    const heroLeftItems = document.querySelectorAll('#home .lg\\:col-span-7 > *');
    if (heroLeftItems.length) {
      gsap.from(heroLeftItems, {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    const heroCard = document.querySelector('#home .tilt-card');
    if (heroCard) {
      gsap.from(heroCard, {
        y: 44,
        scale: 0.94,
        opacity: 0,
        duration: 1,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    // Hero subtle GPU parallax on scroll
    const heroContent = document.querySelector('#home .max-w-7xl');
    if (heroContent) {
      gsap.to(heroContent, {
        y: -48,
        opacity: 0.45,
        force3D: true,
        ease: 'none',
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    // Make .reveal-blur containers visible so child animations shine without repaint lag
    revealEls.forEach((el) => el.classList.add('is-visible'));

    // Smooth GPU Scale Transition on .section-wipe sections (replaces heavy clip-path)
    document.querySelectorAll('.section-wipe').forEach((sec) => {
      gsap.fromTo(
        sec,
        { scale: 0.97, opacity: 0.75 },
        {
          scale: 1,
          opacity: 1,
          force3D: true,
          ease: 'none',
          scrollTrigger: {
            trigger: sec,
            start: 'top 95%',
            end: 'top 45%',
            scrub: true,
          },
        }
      );
    });

    // Masked Word-by-Word Heading Reveals + Subtext Glide
    document.querySelectorAll('section:not(#home) h2').forEach((heading) => {
      const words = splitHeadingWords(heading);
      if (words.length) {
        gsap.fromTo(
          words,
          { yPercent: 115, rotateZ: 2 },
          {
            yPercent: 0,
            rotateZ: 0,
            duration: 0.75,
            stagger: 0.05,
            ease: 'power4.out',
            force3D: true,
            scrollTrigger: {
              trigger: heading,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      const headerBlock = heading.parentElement;
      const siblingTexts = headerBlock ? headerBlock.querySelectorAll('span:not(.word-mask):not(.word-inner), p') : [];
      if (siblingTexts.length) {
        gsap.fromTo(
          siblingTexts,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.06,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: heading,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    });

    // Staggered Card & Client-Tab Entrances
    document.querySelectorAll('.tilt-scene').forEach((grid) => {
      const cards = grid.querySelectorAll('.tilt-card');
      if (!cards.length) return;
      gsap.fromTo(
        cards,
        { opacity: 0, y: 34, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: grid,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    const clientTabs = document.querySelectorAll('#client-reel-list .client-tab');
    if (clientTabs.length) {
      gsap.fromTo(
        clientTabs,
        { opacity: 0, x: -28 },
        {
          opacity: 1,
          x: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          force3D: true,
          scrollTrigger: {
            trigger: '#client-reel-list',
            start: 'top 86%',
            once: true,
          },
        }
      );
    }

    // Kinetic CONNECT Letter Stagger scrubbed on scroll (pure GPU transform)
    const connectLetters = document.querySelectorAll('.connect-letter');
    if (connectLetters.length) {
      gsap.fromTo(
        connectLetters,
        {
          y: (i) => (i % 2 === 0 ? -42 : 42),
          opacity: 0.2,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.04,
          force3D: true,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 90%',
            end: 'top 45%',
            scrub: true,
          },
        }
      );
    }
  } else {
    // Fallback IntersectionObserver
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // Right-Edge Section Rail Sync
  const railLinks = document.querySelectorAll('.rail-item');
  const sections = ['home', 'pr-relations', 'skills', 'video-projects', 'coding-projects', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = entry.target.id;
          railLinks.forEach((link) => {
            const dot = link.querySelector('.section-dot');
            if (!dot) return;
            dot.classList.toggle('is-active', link.dataset.section === activeId);
          });
        }
      });
    },
    { threshold: 0.3 }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));
})();

// Contact Form Submission (Single Validated Handler)
const scriptURL =
  'https://script.google.com/macros/s/AKfycbxI6uIG-hCOg3yDwL4b0_ZyRz3FyDGrZBkYTPdEk2lgtLKtu9J6Gc51PeG7nGeLRNSg-g/exec';
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('submit');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !phone || !email || !message) {
      if (formStatus) {
        formStatus.textContent = 'Please fill in all fields.';
        formStatus.className = 'text-xs font-semibold text-white';
      }
      return;
    }

    const whatsappText =
      `Hi Ansh, I'm ${name}.\n` +
      `Phone: ${phone}\n` +
      `Email: ${email}\n` +
      `Message: ${message}`;

    const whatsappUrl = `https://wa.me/916394395060?text=${encodeURIComponent(whatsappText)}`;

    // Send non-blocking copy to sheet in background
    fetch(scriptURL, { method: 'POST', body: new FormData(contactForm) }).catch((err) =>
      console.error('Sheet log error:', err.message)
    );

    if (formStatus) {
      formStatus.textContent = 'Opening WhatsApp with your message...';
      formStatus.className = 'text-xs font-semibold text-sky-400';
    }

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    contactForm.reset();
  });
}
