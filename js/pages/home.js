/* Home Page - Interactive Simulator and UI */

import { smoothScroll, getElement, getElements, addClass, removeClass, formatPrice } from '../core/utils.js';
import state from '../core/state.js';
import toast from '../core/toast.js';

class HomePage {
  constructor() {
    this.simulator = null;
    this.dataPackets = [];
    this.attackInterval = null;
    this.dataInterval = null;
    this.init();
  }

  init() {
    this.initSimulator();
    this.initPricing();
    this.initAnimations();
    this.initEventListeners();
  }

  /* ========== Server Simulator ========== */

  initSimulator() {
    this.simulator = getElement('simulator-container');
    if (!this.simulator) return;

    this.startDataPackets();
    this.startAttackSimulation();
    this.initSimulatorNodes();
  }

  initSimulatorNodes() {
    const nodes = getElements('.simulator-node');
    nodes.forEach(node => {
      node.addEventListener('click', (e) => this.handleNodeClick(e));
      node.addEventListener('mouseenter', (e) => this.handleNodeHover(e));
      node.addEventListener('mouseleave', () => this.hideTooltip());
    });
  }

  handleNodeClick(e) {
    const node = e.currentTarget;
    const nodeId = node.dataset.nodeId;

    // Remove active class from all nodes
    getElements('.simulator-node').forEach(n => removeClass(n, 'active'));

    // Add active class to clicked node
    addClass(node, 'active');

    // Show tooltip
    this.showTooltip(nodeId);
  }

  handleNodeHover(e) {
    const node = e.currentTarget;
    const nodeId = node.dataset.nodeId;
    this.showTooltip(nodeId);
  }

  showTooltip(nodeId) {
    const tooltip = getElement('simulator-tooltip');
    const nodeData = this.getNodeData(nodeId);

    if (!tooltip || !nodeData) return;

    // Update tooltip content
    const title = tooltip.querySelector('.simulator-tooltip-title');
    const text = tooltip.querySelector('.simulator-tooltip-text');
    const icon = tooltip.querySelector('.simulator-tooltip-icon');

    if (title) title.textContent = nodeData.title;
    if (text) text.textContent = nodeData.description;
    if (icon) icon.innerHTML = nodeData.icon;

    addClass(tooltip, 'active');
  }

  hideTooltip() {
    const tooltip = getElement('simulator-tooltip');
    if (tooltip) {
      removeClass(tooltip, 'active');
    }
  }

  getNodeData(nodeId) {
    const data = {
      'user': {
        title: 'المستخدم',
        description: 'المستخدم أو الزائر اللي بيجي على موقعك أو تطبيقك من أي مكان في العالم',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`
      },
      'internet': {
        title: 'الإنترنت',
        description: 'الشبكة اللي بتوصل بينك وبين مستخدميك حول العالم',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`
      },
      'firewall': {
        title: 'الجدار الناري (Firewall)',
        description: 'الحماية اللي بتمنع الهجمات والوصول غير المصرح به لسيرفرك',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`
      },
      'loadbalancer': {
        title: 'موازن التحميل',
        description: 'بتوزع الحمل على السيرفرات عشان المحافظة على أداء عالي ومستقر',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>`
      },
      'server': {
        title: 'سيرفر VPS',
        description: 'سيرفر خاص افتراضي كامل الموارد بتكون مساحة خاصة بيك',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>`
      },
      'database': {
        title: 'قاعدة البيانات',
        description: 'المكان اللي بيخزن كل بياناتك وبيانات عملائك بأمان',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`
      }
    };

    return data[nodeId];
  }

  startDataPackets() {
    this.dataInterval = setInterval(() => {
      this.createDataPacket();
    }, 800);
  }

  createDataPacket() {
    if (!this.simulator) return;

    // Limit number of packets
    const existingPackets = this.simulator.querySelectorAll('.data-packet');
    if (existingPackets.length >= 5) {
      return;
    }

    const packet = document.createElement('div');
    packet.className = 'data-packet';
    packet.style.animationDelay = `${this.dataPackets.length * 0.2}s`;
    this.simulator.appendChild(packet);

    // Remove after animation
    setTimeout(() => {
      if (packet.parentNode) {
        packet.parentNode.removeChild(packet);
      }
    }, 6000);
  }

  startAttackSimulation() {
    let showAttacks = false;

    this.attackInterval = setInterval(() => {
      showAttacks = !showAttacks;

      if (showAttacks) {
        this.createAttackPackets();
      }
    }, 4000);
  }

  createAttackPackets() {
    if (!this.simulator || !state.ui.ddosProtection) return;

    const attack = document.createElement('div');
    attack.className = 'attack-packet';
    attack.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
    this.simulator.appendChild(attack);

    // Check if attack should be blocked
    setTimeout(() => {
      if (state.ui.ddosProtection && attack.parentNode) {
        addClass(attack, 'blocked');
        state.ui.attacksBlocked++;
        this.updateAttacksCounter();
      }

      setTimeout(() => {
        if (attack.parentNode) {
          attack.parentNode.removeChild(attack);
        }
      }, 500);
    }, 1000);
  }

  updateAttacksCounter() {
    const counter = getElement('attacks-counter');
    if (counter) {
      counter.textContent = state.ui.attacksBlocked;
    }
  }

  /* ========== Pricing Calculator ========== */

  initPricing() {
    this.sliders = {
      cpu: getElement('slider-cpu'),
      ram: getElement('slider-ram'),
      storage: getElement('slider-storage')
    };

    this.displays = {
      cpu: getElement('display-cpu'),
      ram: getElement('display-ram'),
      storage: getElement('display-storage'),
      firewall: getElement('display-firewall'),
      loadBalancer: getElement('display-loadbalancer'),
      os: getElement('display-os')
    };

    this.priceElements = {
      monthly: getElement('price-monthly'),
      total: getElement('price-total'),
      cpu: getElement('price-cpu'),
      ram: getElement('price-ram'),
      storage: getElement('price-storage'),
      firewall: getElement('price-firewall'),
      loadBalancer: getElement('price-loadbalancer'),
      os: getElement('price-os')
    };

    this.toggles = {
      firewall: getElement('toggle-firewall'),
      loadBalancer: getElement('toggle-loadbalancer')
    };

    this.selectOs = getElement('select-os');

    // Add event listeners to sliders
    if (this.sliders.cpu) {
      this.sliders.cpu.addEventListener('input', (e) => this.handleSliderChange('cpu', e));
    }
    if (this.sliders.ram) {
      this.sliders.ram.addEventListener('input', (e) => this.handleSliderChange('ram', e));
    }
    if (this.sliders.storage) {
      this.sliders.storage.addEventListener('input', (e) => this.handleSliderChange('storage', e));
    }

    // Extras toggles
    if (this.toggles.firewall) {
      this.toggles.firewall.addEventListener('change', (e) => {
        state.vpsConfig.firewall = e.target.checked;
        this.updatePricing();
      });
    }

    if (this.toggles.loadBalancer) {
      this.toggles.loadBalancer.addEventListener('change', (e) => {
        state.vpsConfig.loadBalancer = e.target.checked;
        this.updatePricing();
      });
    }

    // OS select
    if (this.selectOs) {
      this.selectOs.addEventListener('change', (e) => {
        state.vpsConfig.os = e.target.value;
        this.updatePricing();
      });
      // set default according to state
      this.selectOs.value = state.vpsConfig.os;
    }

    // Billing cycle buttons
    const billingButtons = getElements('.billing-cycle-btn');
    billingButtons.forEach(btn => {
      btn.addEventListener('click', (e) => this.handleBillingCycleChange(e));
    });

    this.updatePricing();
  }

  handleSliderChange(type, event) {
    const value = parseInt(event.target.value);
    state.vpsConfig[type] = value;

    // Update display
    if (this.displays[type]) {
      this.displays[type].textContent = type === 'cpu' ? value : `${value} GB`;
    }

    this.updatePricing();
  }

  handleBillingCycleChange(event) {
    const button = event.currentTarget;
    const cycle = button.dataset.cycle;

    state.vpsConfig.billingCycle = cycle;

    // Update button states
    getElements('.billing-cycle-btn').forEach(btn => {
      removeClass(btn, 'active');
    });
    addClass(button, 'active');

    this.updatePricing();
  }

  updatePricing() {
    const { monthlyPrice, totalPrice, discount, breakdown } = state.calculatePrice();

    if (this.priceElements.monthly) {
      this.priceElements.monthly.textContent = formatPrice(monthlyPrice);
    }
    if (this.priceElements.total) {
      this.priceElements.total.textContent = formatPrice(totalPrice);
    }

    // Breakdown
    if (this.priceElements.cpu) this.priceElements.cpu.textContent = formatPrice(breakdown.cpu);
    if (this.priceElements.ram) this.priceElements.ram.textContent = formatPrice(breakdown.ram);
    if (this.priceElements.storage) this.priceElements.storage.textContent = formatPrice(breakdown.storage);
    if (this.priceElements.firewall) this.priceElements.firewall.textContent = formatPrice(breakdown.firewall);
    if (this.priceElements.loadBalancer) this.priceElements.loadBalancer.textContent = formatPrice(breakdown.loadBalancer);
    if (this.priceElements.os) this.priceElements.os.textContent = formatPrice(breakdown.os);

    // Update discount display
    const discountElement = getElement('discount-amount');
    if (discountElement && discount > 0) {
      discountElement.textContent = formatPrice(state.calculatePrice().discountAmount);
    }

    // Update toggles display text (if present)
    if (this.toggles.firewall) this.toggles.firewall.checked = state.vpsConfig.firewall;
    if (this.toggles.loadBalancer) this.toggles.loadBalancer.checked = state.vpsConfig.loadBalancer;
  }

  /* ========== Animations ========== */

  initAnimations() {
    this.initScrollAnimations();
    this.initCounterAnimations();
  }

  initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          addClass(entry.target, 'animate-fade-in');
        }
      });
    }, { threshold: 0.1 });

    getElements('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });
  }

  initCounterAnimations() {
    const counters = getElements('.counter');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const finalValue = parseInt(target.dataset.value);
          this.animateCounter(target, 0, finalValue, 2000);
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
      observer.observe(counter);
    });
  }

  animateCounter(element, start, end, duration) {
    const startTime = performance.now();
    const difference = end - start;

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + difference * easeOut);

      element.textContent = current.toLocaleString('ar-EG');

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  }

  /* ========== Event Listeners ========== */

  initEventListeners() {
    // Smooth scroll buttons
    const scrollButtons = getElements('[data-scroll]');
    scrollButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = btn.dataset.scroll;
        smoothScroll(targetId);
      });
    });

    // CTA buttons
    const ctaButtons = getElements('.cta-button');
    ctaButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const orderUrl = btn.dataset.orderUrl;
        const scrollTarget = btn.dataset.scroll;

        if (orderUrl) {
          const { vpsConfig } = state;
          const { monthlyPrice, totalPrice, discount } = state.calculatePrice();
          const url = new URL(orderUrl, window.location.href);

          url.searchParams.set('cpu', vpsConfig.cpu);
          url.searchParams.set('ram', vpsConfig.ram);
          url.searchParams.set('storage', vpsConfig.storage);
          url.searchParams.set('billing', vpsConfig.billingCycle);
          url.searchParams.set('priceMonthly', Math.round(monthlyPrice));
          url.searchParams.set('priceTotal', Math.round(totalPrice));
          url.searchParams.set('discount', Math.round(discount * 100));
          url.searchParams.set('firewall', vpsConfig.firewall ? '1' : '0');
          url.searchParams.set('loadBalancer', vpsConfig.loadBalancer ? '1' : '0');
          url.searchParams.set('os', vpsConfig.os);

          window.location.href = url.toString();
          return;
        }

        if (scrollTarget) {
          smoothScroll(scrollTarget);
          return;
        }

        toast.info('شكراً لاهتمامك! جاري تجهيز صفحة الطلب...', 'أمر رائع');
      });
    });

    // Contact buttons
    const whatsappButton = getElement('btn-whatsapp');
    if (whatsappButton) {
      whatsappButton.addEventListener('click', () => {
        const phoneNumber = '201212332993';
        const message = 'السلام عليكم، عايز استفسر عن خدمة VPS';
        window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
      });
    }
  }

  /* ========== Cleanup ========== */

  destroy() {
    if (this.dataInterval) {
      clearInterval(this.dataInterval);
    }
    if (this.attackInterval) {
      clearInterval(this.attackInterval);
    }
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.homePage = new HomePage();
});

export default HomePage;
