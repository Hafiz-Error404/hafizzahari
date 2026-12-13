/* ==========================================================================
   Muhammad Hafiz bin Zahari — Creative Portfolio Interactivity
   ========================================================================== */

(() => {
  'use strict';

  const PROJECTS = {
    foodlens: {
      badge: 'Final Year Project',
      year: '2026',
      title: 'FoodLens — AI-Powered Mobile Food Recognition App',
      overview:
        'A cross-platform Flutter application combining on-device computer vision with generative AI to recognize traditional Malaysian kuih in real time and deliver rich nutritional and cultural insights.',
      metrics: [
        '5,240 labeled images',
        '4 Malaysian kuih classes',
        'On-device TFLite CNN',
        'Supabase Auth & RLS',
      ],
      highlights: [
        'Engineered a cross-platform Flutter mobile app integrating an on-device TensorFlow Lite CNN model trained on 5,240 labeled images across 4 traditional Malaysian kuih classes with real-time confidence scores.',
        'Integrated the Google Gemini API to generate dynamic nutritional profiles, cultural heritage background, and step-by-step preparation instructions.',
        'Backed by Supabase PostgreSQL featuring user authentication, Row-Level Security (RLS) policies, and persistent cloud scan history.',
      ],
      stack: ['Flutter', 'Dart', 'TensorFlow Lite (CNN)', 'Google Gemini API', 'Supabase', 'PostgreSQL', 'Row-Level Security'],
    },
    'ayam-gepuk': {
      badge: 'Team of 3 · Module 3 Lead',
      year: '2026',
      title: 'Ayam Gepuk F&B Inventory Management System',
      overview:
        'A full-stack F&B inventory and recipe platform connecting menu items directly to live stock levels, engineered with defense-in-depth security and formal ISO/IEC 25010:2023 quality validation.',
      metrics: [
        '100% pass rate (40/40 cases)',
        'Functional: 5/5',
        'Access Control: 10/10',
        'Recipe Accuracy: 15/15',
        'Input Validation: 10/10',
      ],
      highlights: [
        'Developed Module 3 (Menu & Recipe Management), dynamically linking menu items and one-serving recipes to live ingredient inventory stock.',
        'Implemented server-side role-based access control (RBAC) guards, salted password hashing, session ID regeneration, and security audit logging.',
        'Executed systematic ISO/IEC 25010:2023 quality validation covering Functional Correctness, Security, Interaction Capability, and Reliability—achieving 100% pass rates across functional (5/5), access control (10/10), recipe accuracy (15/15), and input validation (10/10) test cases.',
      ],
      stack: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'RBAC', 'ISO/IEC 25010:2023'],
    },
    sams: {
      badge: 'Team Project',
      year: '2026',
      title: 'Student Academic Management System (SAMS)',
      overview:
        'A cross-platform academic management app focused on tamper-resistant, location-verified classroom attendance tracking for lecturers and students.',
      metrics: [
        '500 m Haversine geofencing',
        'Crypto-secure 6-char codes',
        'Real-time monitoring',
        'Downloadable reports',
      ],
      highlights: [
        'Built the GPS-Verified Attendance Module using cryptographically secure 6-character session codes to prevent unauthorized check-ins.',
        'Implemented Haversine campus geofencing with a 500 m radius to validate student physical proximity during attendance sessions.',
        'Paired geofenced check-ins with real-time lecturer attendance monitoring dashboards and downloadable session reports.',
      ],
      stack: ['Flutter', 'Dart', 'Supabase', 'Geolocator', 'Haversine Formula'],
    },
    mysebenarnya: {
      badge: 'Multi-Role Web Portal',
      year: '2025 – 2026',
      title: 'MySebenarnya — MCMC Inquiry & News Verification Portal',
      overview:
        'A structured multi-role Laravel 12 web platform built to streamline public news-verification inquiries between citizens, MCMC officers, and government agencies.',
      metrics: [
        '3 User Roles',
        'Agency Jurisdiction Routing',
        'DomPDF Exports',
        'Maatwebsite Excel Exports',
      ],
      highlights: [
        'Implemented multi-role Laravel 12 workflows serving Public Users, MCMC Staff, and Government Agencies with strict role separation.',
        'Built end-to-end inquiry submission, agency jurisdiction assignment, real-time progress tracking, and user notifications.',
        'Added automated administrative reporting with PDF and Excel exports powered by DomPDF and Maatwebsite Excel.',
      ],
      stack: ['Laravel 12', 'PHP 8.2', 'MySQL', 'DomPDF', 'Maatwebsite Excel'],
    },
    mypetakom: {
      badge: 'Team of 4 · Module 4 Lead',
      year: '2025',
      title: 'MyPetakom — Faculty Student Association Portal',
      overview:
        'A faculty student association portal digitizing merit tracking, claim verification, advisor approvals, and semester-level analytics.',
      metrics: [
        'Module 4 Lead',
        'Advisor Approval Flow',
        'QR-Code Verification',
        'Semester Analytics',
      ],
      highlights: [
        'Engineered Module 4 (Merit Management), enabling students to create merit claim drafts and submit formal claims with supporting-document uploads.',
        'Built advisor review and approval workflows alongside QR-code merit verification for event and activity validation.',
        'Created interactive semester merit analytics to help students and faculty advisors monitor progress clearly.',
      ],
      stack: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'QR Verification'],
    },
  };

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const THEME_KEY = 'hafiz-portfolio-theme';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      const next = theme === 'dark' ? 'light' : 'dark';
      themeToggle.setAttribute('aria-label', `Switch to ${next} theme`);
      themeToggle.setAttribute('title', `Switch to ${next} theme`);
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    applyTheme('light');
  } else {
    applyTheme('dark');
  }

  themeToggle?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });

  /* ------------------------------------------------------------------------
     Scroll Progress Bar
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('scroll-progress');

  function updateScrollProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct}%`;
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  /* ------------------------------------------------------------------------
     Dynamic Hero Role Rotator
     ------------------------------------------------------------------------ */
  const roleRotator = document.getElementById('role-rotator');
  const ROLES = [
    'Full-Stack Web & Laravel Engineer',
    'Cross-Platform Flutter Mobile Developer',
    'On-Device TensorFlow Lite & Gemini AI Builder',
    'ISO/IEC 25010 QA & RBAC Security Practitioner',
  ];

  if (roleRotator && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let roleIdx = 0;
    setInterval(() => {
      roleRotator.classList.add('is-fading');
      setTimeout(() => {
        roleIdx = (roleIdx + 1) % ROLES.length;
        roleRotator.textContent = ROLES[roleIdx];
        roleRotator.classList.remove('is-fading');
      }, 220);
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Interactive Developer Console Tabs
     ------------------------------------------------------------------------ */
  const consoleTabs = document.querySelectorAll('.console-tab');
  const consolePanels = document.querySelectorAll('.console-panel');

  consoleTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');

      consoleTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      consolePanels.forEach((panel) => {
        const match = panel.getAttribute('data-panel') === target;
        panel.hidden = !match;
        panel.classList.toggle('active', match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Cursor Spotlight Effect on Cards
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  /* ------------------------------------------------------------------------
     Animated Hero Stat Counters
     ------------------------------------------------------------------------ */
  const statEls = document.querySelectorAll('[data-count]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-count') || '0');
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const suffix = el.getAttribute('data-suffix') || '';

    if (reducedMotion) {
      el.textContent =
        decimals > 0 ? target.toFixed(decimals) + suffix : Math.round(target).toLocaleString() + suffix;
      return;
    }

    const duration = 900;
    const startTime = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;

      el.textContent =
        decimals > 0
          ? val.toFixed(decimals) + suffix
          : Math.round(val).toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    }

    requestAnimationFrame(frame);
  }

  if ('IntersectionObserver' in window && statEls.length) {
    const statObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    statEls.forEach((el) => statObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileBtn = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function setMobileMenu(open) {
    if (!mobileBtn || !mobileNav) return;
    mobileBtn.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
  }

  mobileBtn?.addEventListener('click', () => {
    const isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
    setMobileMenu(!isOpen);
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  /* ------------------------------------------------------------------------
     Toast & One-Click Copy
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  async function copyText(text, label, triggerBtn) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      showToast(`${label} copied: ${text}`);

      if (triggerBtn && triggerBtn.classList.contains('copy-chip')) {
        const original = triggerBtn.textContent;
        triggerBtn.textContent = 'Copied!';
        setTimeout(() => {
          triggerBtn.textContent = original;
        }, 1600);
      }
    } catch {
      showToast(`Copy manually: ${text}`);
    }
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy') || '';
      const label = btn.getAttribute('data-copy-label') || 'Value';
      copyText(value, label, btn);
    });
  });

  /* ------------------------------------------------------------------------
     Project Category Filtering
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-categories') || '').split(/\s+/);
        const matches = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Project Case-Study Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBadge = document.getElementById('modal-badge');
  const modalYear = document.getElementById('modal-year');
  const modalTitle = document.getElementById('modal-title');
  const modalOverview = document.getElementById('modal-overview');
  const modalMetrics = document.getElementById('modal-metrics');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalStack = document.getElementById('modal-stack');

  let lastFocusedEl = null;

  function openProjectModal(projectId) {
    const data = PROJECTS[projectId];
    if (!data || !modal) return;

    lastFocusedEl = document.activeElement;

    modalBadge.textContent = data.badge;
    modalYear.textContent = data.year;
    modalTitle.textContent = data.title;
    modalOverview.textContent = data.overview;

    modalMetrics.innerHTML = '';
    data.metrics.forEach((m) => {
      const span = document.createElement('span');
      span.className = 'metric-pill';
      span.textContent = m;
      modalMetrics.appendChild(span);
    });

    modalHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalStack.innerHTML = '';
    data.stack.forEach((tech) => {
      const span = document.createElement('span');
      span.textContent = tech;
      modalStack.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  projectCards.forEach((card) => {
    const id = card.getAttribute('data-project-id');
    card.addEventListener('click', () => openProjectModal(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(id);
      }
    });
  });

  modalClose?.addEventListener('click', closeProjectModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal & Active Navigation Scrollspy
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const navLinks = document.querySelectorAll('.nav-desktop .nav-link');
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => spyObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Dynamic Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
  }
})();
