// Theme Engine, Navigation & Liquid Glass Sheen Controller
// Supports automatic system color scheme sync (prefers-color-scheme) with smart auto-resetting toggle

try {
  localStorage.removeItem('techreps-theme');
} catch (e) {}

const ICON_MOON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
const ICON_SUN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';

function getThemeOverride() {
  try {
    const override = localStorage.getItem('techreps-theme-override');
    return (override === 'dark' || override === 'light') ? override : null;
  } catch (e) {
    return null;
  }
}

function getSystemTheme() {
  return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
}

function getEffectiveTheme() {
  const override = getThemeOverride();
  return override || getSystemTheme();
}

function applyTheme(theme) {
  if (theme === 'dark' || theme === 'light') {
    document.documentElement.setAttribute('data-theme', theme);
    if (document.body) {
      document.body.setAttribute('data-theme', theme);
    }
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (document.body) {
      document.body.removeAttribute('data-theme');
    }
  }
  updateToggleUI();
}

function updateToggleUI() {
  const icon = document.getElementById('theme-icon');
  const text = document.getElementById('theme-text');
  if (!icon || !text) return;

  const override = getThemeOverride();
  const systemIsDark = getSystemTheme() === 'dark';

  if (!override) {
    if (systemIsDark) {
      icon.innerHTML = ICON_MOON;
      text.textContent = 'Auto (Dark)';
    } else {
      icon.innerHTML = ICON_SUN;
      text.textContent = 'Auto (Light)';
    }
  } else if (override === 'dark') {
    icon.innerHTML = ICON_MOON;
    text.textContent = 'Dark';
  } else {
    icon.innerHTML = ICON_SUN;
    text.textContent = 'Light';
  }
}

function toggleTheme() {
  const systemTheme = getSystemTheme();
  const currentOverride = getThemeOverride();

  if (!currentOverride) {
    const newOverride = systemTheme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('techreps-theme-override', newOverride);
    } catch (e) {}
    applyTheme(newOverride);
  } else {
    try {
      localStorage.removeItem('techreps-theme-override');
    } catch (e) {}
    applyTheme(null);
  }
}

// Persistent matchMedia listener for Safari / WebKit
if (window.matchMedia) {
  window.__techreps_mq = window.matchMedia('(prefers-color-scheme: dark)');
  const onSystemThemeChange = function() {
    if (!getThemeOverride()) {
      applyTheme(null);
    }
  };

  if (window.__techreps_mq.addEventListener) {
    window.__techreps_mq.addEventListener('change', onSystemThemeChange);
  } else if (window.__techreps_mq.addListener) {
    window.__techreps_mq.addListener(onSystemThemeChange);
  }

  window.addEventListener('focus', onSystemThemeChange);
  document.addEventListener('visibilitychange', onSystemThemeChange);
}

// Immediate application before paint
applyTheme(getThemeOverride());

function initNavigation() {
  const burger = document.getElementById('mobile-burger');
  const navBar = document.getElementById('nav-bar');
  const navLinks = document.querySelectorAll('.nav-link');
  if (navLinks.length === 0) return;

  function getPageSlug(path) {
    if (!path) return 'index';
    const clean = path.split('?')[0].split('#')[0];
    const parts = clean.split('/').filter(Boolean);
    if (parts.length === 0) return 'index';
    const slug = parts[parts.length - 1].replace(/\.html?$/i, '').toLowerCase();
    return (slug === '' || slug === 'index') ? 'index' : slug;
  }

  const currentSlug = getPageSlug(window.location.pathname);
  let matchedLink = null;

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    const linkSlug = getPageSlug(href);
    if (linkSlug && linkSlug === currentSlug) {
      matchedLink = link;
    }
  });

  if (matchedLink) {
    navLinks.forEach(link => {
      link.classList.toggle('active', link === matchedLink);
    });
  } else {
    const hasStaticActive = Array.from(navLinks).some(link => link.classList.contains('active'));
    if (!hasStaticActive) {
      navLinks[0].classList.add('active');
    }
  }

  if (burger && navBar) {
    const newBurger = burger.cloneNode(true);
    burger.parentNode.replaceChild(newBurger, burger);

    function setDrawer(open) {
      newBurger.classList.toggle('open', open);
      navBar.classList.toggle('open', open);
      newBurger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    newBurger.addEventListener('click', (e) => {
      e.stopPropagation();
      setDrawer(!navBar.classList.contains('open'));
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => setDrawer(false));
    });

    document.addEventListener('click', (e) => {
      if (navBar.classList.contains('open') && !navBar.contains(e.target) && !newBurger.contains(e.target)) {
        setDrawer(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navBar.classList.contains('open')) {
        setDrawer(false);
        newBurger.focus();
      }
    });
  }
}

// Sliding Header Pill + Sequential Page Content Fade-Out -> Fade-In Transitions
function initTabTransitions() {
  const navBar = document.getElementById('nav-bar');
  const root = document.documentElement;
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = () => window.innerWidth > 960;

  // 1. Fade IN arriving page content smoothly
  if (root.classList.contains('tr-tab-entering')) {
    try { sessionStorage.removeItem('techreps-tab-fade'); } catch (e) {}
    if (reducedMotion) {
      root.classList.remove('tr-tab-entering');
    } else {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          root.classList.remove('tr-tab-entering');
        });
      });
    }
  }

  window.addEventListener('pageshow', () => {
    root.classList.remove('tr-tab-leaving', 'tr-tab-entering');
  });

  if (!navBar) return;
  const navLinks = Array.from(navBar.querySelectorAll('.nav-link'));
  const activeLink = navBar.querySelector('.nav-link.active');
  if (!activeLink || navLinks.length === 0) return;

  // 2. Sliding Liquid Amber Pill inside header #nav-bar
  let pill = navBar.querySelector('.nav-active-pill');
  if (!pill) {
    pill = document.createElement('span');
    pill.className = 'nav-active-pill';
    pill.setAttribute('aria-hidden', 'true');
    navBar.insertBefore(pill, navBar.firstChild);
  }

  function measureLink(el) {
    return { left: el.offsetLeft, width: el.offsetWidth };
  }

  function placePill(rect, animate) {
    if (!rect || rect.width <= 0) return;
    pill.classList.toggle('pill-animate', Boolean(animate && !reducedMotion));
    pill.style.width = rect.width + 'px';
    pill.style.transform = 'translate3d(' + rect.left + 'px, 0, 0)';
    pill.classList.add('pill-ready');
  }

  function syncActivePill(animate) {
    if (!isDesktop()) {
      navBar.classList.remove('has-sliding-pill');
      pill.classList.remove('pill-ready', 'pill-animate');
      return;
    }
    const current = navBar.querySelector('.nav-link.active') || activeLink;
    navBar.classList.add('has-sliding-pill');
    placePill(measureLink(current), animate);
  }

  // Glide pill on arrival when navigating from non-nav links (directory cards, footer, Back/Forward)
  let arrivalRect = null;
  try {
    const raw = sessionStorage.getItem('techreps-nav-pill');
    sessionStorage.removeItem('techreps-nav-pill');
    if (raw) {
      const data = JSON.parse(raw);
      if (data && Date.now() - data.ts < 3000 && !data.preAnimated && typeof data.left === 'number' && data.width > 0) {
        arrivalRect = { left: data.left, width: data.width };
      }
    }
  } catch (e) {}

  if (isDesktop()) {
    navBar.classList.add('has-sliding-pill');
    const targetRect = measureLink(activeLink);
    if (arrivalRect && !reducedMotion && Math.abs(arrivalRect.left - targetRect.left) > 2) {
      placePill(arrivalRect, false);
      void pill.offsetWidth;
      requestAnimationFrame(() => placePill(targetRect, true));
    } else {
      placePill(targetRect, false);
    }
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => syncActivePill(false));
  }
  window.addEventListener('resize', () => syncActivePill(false));

  if (reducedMotion) return;

  // 3. On click: slide header pill (if nav tab) + fade OUT page content before switching
  let isNavigating = false;
  const allInternalLinks = document.querySelectorAll('.nav-link, .guide-dir-card, .footer-link');

  allInternalLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      if (
        isNavigating ||
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
        link.target === '_blank' ||
        link.classList.contains('active')
      ) {
        return;
      }

      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http://') || href.startsWith('https://')) return;

      e.preventDefault();
      isNavigating = true;

      const isNavTab = link.classList.contains('nav-link') && navBar.contains(link);

      if (isNavTab && isDesktop()) {
        navLinks.forEach(l => l.classList.toggle('active', l === link));
        const targetRect = measureLink(link);
        placePill(targetRect, true);
        try {
          sessionStorage.setItem('techreps-nav-pill', JSON.stringify({
            left: targetRect.left,
            width: targetRect.width,
            preAnimated: true,
            ts: Date.now()
          }));
        } catch (err) {}
      } else if (isDesktop()) {
        const current = navBar.querySelector('.nav-link.active');
        if (current) {
          const rect = measureLink(current);
          try {
            sessionStorage.setItem('techreps-nav-pill', JSON.stringify({
              left: rect.left,
              width: rect.width,
              preAnimated: false,
              ts: Date.now()
            }));
          } catch (err) {}
        }
      }

      root.classList.add('tr-tab-leaving');
      try {
        sessionStorage.setItem('techreps-tab-fade', '1');
      } catch (err) {}

      setTimeout(() => {
        window.location.href = href;
      }, isNavTab && isDesktop() ? 240 : 190);
    });
  });

  window.addEventListener('pagehide', () => {
    if (!isDesktop() || isNavigating) return;
    const current = navBar.querySelector('.nav-link.active');
    if (!current) return;
    const rect = measureLink(current);
    try {
      sessionStorage.setItem('techreps-nav-pill', JSON.stringify({
        left: rect.left,
        width: rect.width,
        preAnimated: false,
        ts: Date.now()
      }));
    } catch (err) {}
  });
}

// Pointer-Reactive Optical Sheen for .lg-interactive cards
function initLiquidGlassSheen() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  const cards = document.querySelectorAll('.lg-interactive');
  cards.forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });
}

function initTheme() {
  applyTheme(getThemeOverride());
  initNavigation();
  initTabTransitions();
  initLiquidGlassSheen();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTheme);
} else {
  initTheme();
}
