// ===== LUMINA APP.JS =====
document.addEventListener('DOMContentLoaded', () => {
  // Nav scroll effect
  const nav = document.getElementById('main-nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // Mobile menu toggle
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // Scroll reveal animations
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 100);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => observer.observe(el));
  }

  // Theme Toggle Logic
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const sunIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
  const moonIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

  const updateThemeUI = (isLight) => {
    if (themeToggle) themeToggle.innerHTML = isLight ? sunIcon : moonIcon;
  };

  // Initial Sync
  updateThemeUI(root.classList.contains('light-mode'));

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = root.classList.toggle('light-mode');
      localStorage.setItem('lumina-theme', isLight ? 'light' : 'dark');
      updateThemeUI(isLight);
    });
  }

  // Cross-tab Synchronization
  window.addEventListener('storage', (e) => {
    if (e.key === 'lumina-theme') {
      const isLight = e.newValue === 'light';
      root.classList.toggle('light-mode', isLight);
      updateThemeUI(isLight);
    }
  });

  // Reservation form
  const form = document.getElementById('reserve-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      LuminaCart.showNotification('Reservation request sent!');
      form.reset();
    });
  }
});
