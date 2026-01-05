/* App.js - Main entry point */

import toast from './core/toast.js';
import './pages/home.js';

function trackVisitor() {
  try {
    const analytics = JSON.parse(localStorage.getItem('visitorAnalytics') || '{"total":0,"eg":0,"global":0}');
    analytics.total = (analytics.total || 0) + 1;

    // Approximate region by timezone
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const isEgypt = tz.includes('Cairo') || tz.includes('Egypt');
    if (isEgypt) {
      analytics.eg = (analytics.eg || 0) + 1;
    } else {
      analytics.global = (analytics.global || 0) + 1;
    }
    localStorage.setItem('visitorAnalytics', JSON.stringify(analytics));
  } catch (err) {
    console.error('Analytics tracking failed', err);
  }
}

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  console.log('INFRAWISE Website Initialized');
  console.log('Loading: Home Page');

  trackVisitor();

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    document.documentElement.classList.add('reduced-motion');
  }

  initSmoothScroll();
  initMobileMenu();

  setTimeout(() => {
    toast.info('Welcome to INFRAWISE — your end-to-end IT partner.');
  }, 900);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      console.log('Page is visible');
    }
  });

  window.addEventListener('online', () => {
    toast.success('Connection restored', 'Online');
  });

  window.addEventListener('offline', () => {
    toast.warning('You are offline. Some features may be limited.', 'Offline');
  });
});

/**
 * Initialize smooth scrolling for all anchor links
 */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/**
 * Initialize mobile menu
 */
function initMobileMenu() {
  const menuButton = document.getElementById('mobile-menu-button');
  const menu = document.getElementById('mobile-menu');

  if (!menuButton || !menu) return;

  menuButton.addEventListener('click', () => {
    menu.classList.toggle('active');
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !menuButton.contains(e.target)) {
      menu.classList.remove('active');
    }
  });

  // Close menu on link click
  const menuLinks = menu.querySelectorAll('a');
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
    });
  });
}

// Export for global access
window.showToast = toast;

console.log('App initialized successfully!');
