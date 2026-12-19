document.addEventListener('DOMContentLoaded', () => {

  // --- Sticky nav background on scroll ---
  const nav = document.getElementById('main-nav');
  const alwaysScrolled = nav.classList.contains('nav-scrolled');

  if (!alwaysScrolled) {
    const handleNavScroll = () => {
      if (window.scrollY > 60) {
        nav.classList.add('nav-scrolled');
      } else {
        nav.classList.remove('nav-scrolled');
      }
    };
    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();
  }

  // --- Mobile menu ---
  const menuBtn = document.getElementById('menu-btn');
  const closeBtn = document.getElementById('close-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

  if (menuBtn && mobileMenu) {
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-controls', 'mobile-menu');
  }

  const openMenu = () => {
    mobileMenu.classList.add('open');
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    if (closeBtn) closeBtn.focus();
  };

  const closeMenu = () => {
    const wasOpen = mobileMenu.classList.contains('open');
    mobileMenu.classList.remove('open');
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', 'false');
      if (wasOpen) menuBtn.focus();
    }
  };

  if (menuBtn) menuBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  // --- Scroll reveal (IntersectionObserver) ---
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  }

  // --- Barre « Prendre rendez-vous » fixe sur mobile ---
  const bookingLink = document.querySelector('a[href*="planity.com"]');
  if (bookingLink) {
    const bar = document.createElement('div');
    bar.className = 'mobile-cta';
    const cta = document.createElement('a');
    cta.href = bookingLink.href;
    cta.target = '_blank';
    cta.rel = 'noopener';
    cta.className = 'btn-primary';
    cta.textContent = 'Prendre rendez-vous';
    bar.appendChild(cta);
    document.body.appendChild(bar);

    const footer = document.querySelector('footer');
    let footerVisible = false;
    if (footer && 'IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        footerVisible = entry.isIntersecting;
        updateBar();
      }).observe(footer);
    }
    function updateBar() {
      const show = window.scrollY > window.innerHeight * 0.6 && !footerVisible;
      bar.classList.toggle('show', show);
    }
    window.addEventListener('scroll', updateBar, { passive: true });
    updateBar();
  }

  // --- Current year in footer ---
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});
