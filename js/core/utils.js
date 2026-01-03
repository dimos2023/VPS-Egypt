/* Utility Functions */

// Format number with thousands separator
export const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

// Format price in EGP
export const formatPrice = (price) => {
  return `${formatNumber(Math.round(price))} ج.م`;
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Throttle function
export const throttle = (func, limit) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Smooth scroll to element
export const smoothScroll = (elementId) => {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
};

// Add class to element
export const addClass = (element, className) => {
  if (element && className) {
    element.classList.add(className);
  }
};

// Remove class from element
export const removeClass = (element, className) => {
  if (element && className) {
    element.classList.remove(className);
  }
};

// Toggle class on element
export const toggleClass = (element, className) => {
  if (element && className) {
    element.classList.toggle(className);
  }
};

// Check if element has class
export const hasClass = (element, className) => {
  return element && className ? element.classList.contains(className) : false;
};

// Get element by ID
export const getElement = (id) => {
  return document.getElementById(id);
};

// Get elements by selector
export const getElements = (selector) => {
  return document.querySelectorAll(selector);
};

// Create element
export const createElement = (tag, className = '', text = '') => {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
};

// Set local storage
export const setLocalStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.error('Error saving to localStorage:', e);
    return false;
  }
};

// Get from local storage
export const getLocalStorage = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (e) {
    console.error('Error reading from localStorage:', e);
    return null;
  }
};

// Remove from local storage
export const removeLocalStorage = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (e) {
    console.error('Error removing from localStorage:', e);
    return false;
  }
};

// Get query parameter
export const getQueryParam = (param) => {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
};

// Set query parameter
export const setQueryParam = (param, value) => {
  const url = new URL(window.location);
  url.searchParams.set(param, value);
  window.history.pushState({}, '', url);
};

// Copy to clipboard
export const copyToClipboard = async (text) => {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      return true;
    }
  } catch (e) {
    console.error('Error copying to clipboard:', e);
    return false;
  }
};

// Validate email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Validate phone (Egyptian format)
export const validatePhone = (phone) => {
  const re = /^(\+20|0)?1[0-2,5][0-9]{8}$/;
  return re.test(phone);
};

// Generate random ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Delay execution
export const delay = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Format date
export const formatDate = (date) => {
  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    calendar: 'gregory',
    numberingSystem: 'arab'
  };
  return new Date(date).toLocaleDateString('ar-EG', options);
};

// Get current year
export const getCurrentYear = () => {
  return new Date().getFullYear();
};

// Parse URL
export const parseUrl = (url) => {
  try {
    return new URL(url);
  } catch (e) {
    return null;
  }
};

// Is mobile device
export const isMobile = () => {
  return window.innerWidth < 768;
};

// Is tablet device
export const isTablet = () => {
  return window.innerWidth >= 768 && window.innerWidth < 1024;
};

// Is desktop device
export const isDesktop = () => {
  return window.innerWidth >= 1024;
};

// Event delegation helper
export function delegate(element, selector, type, handler) {
  element.addEventListener(type, (event) => {
    const target = event.target.closest(selector);
    if (target && element.contains(target)) {
      handler.call(target, event);
    }
  });
}

// Animate number
export const animateNumber = (element, start, end, duration = 1000) => {
  const startTime = performance.now();
  const difference = end - start;

  const update = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Easing function (ease out)
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + difference * easeOut);

    element.textContent = formatNumber(current);

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  };

  requestAnimationFrame(update);
};

// Intersection Observer helper
export const createObserver = (callback, options = {}) => {
  const defaultOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  return new IntersectionObserver(callback, { ...defaultOptions, ...options });
};

// Lazy load images
export const lazyLoadImages = () => {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
          }
        }
      });
    });

    getElements('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
};

// Escape HTML
export const escapeHtml = (unsafe) => {
  const div = document.createElement('div');
  div.textContent = unsafe;
  return div.innerHTML;
};

export default {
  formatNumber,
  formatPrice,
  debounce,
  throttle,
  smoothScroll,
  addClass,
  removeClass,
  toggleClass,
  hasClass,
  getElement,
  getElements,
  createElement,
  setLocalStorage,
  getLocalStorage,
  removeLocalStorage,
  getQueryParam,
  setQueryParam,
  copyToClipboard,
  validateEmail,
  validatePhone,
  generateId,
  delay,
  formatDate,
  getCurrentYear,
  parseUrl,
  isMobile,
  isTablet,
  isDesktop,
  delegate,
  animateNumber,
  createObserver,
  lazyLoadImages,
  escapeHtml
};
