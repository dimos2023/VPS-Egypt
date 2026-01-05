/* Home Page - INFRAWISE interactive experience */

import { smoothScroll, getElement, getElements, addClass, removeClass, formatPrice, formatNumber } from '../core/utils.js';
import state, { updateState, calculateBuilderEstimate } from '../core/state.js';
import toast from '../core/toast.js';

class HomePage {
  constructor() {
    this.simulator = null;
    this.packetInterval = null;
    this.alertInterval = null;
    this.init();
  }

  init() {
    this.initSimulator();
    this.initBuilder();
    this.initScrollAnimations();
    this.initEventListeners();
  }

  /* ===================== Simulator ===================== */
  initSimulator() {
    this.simulator = getElement('simulator-container');
    if (!this.simulator) return;

    this.registerNodeEvents();
    this.startDataFlow();
    this.startAlertStream();
  }

  registerNodeEvents() {
    const nodes = getElements('.simulator-node');
    nodes.forEach(node => {
      node.addEventListener('mouseenter', (e) => this.handleNodeHover(e));
      node.addEventListener('mouseleave', () => this.hideTooltip());
      node.addEventListener('click', (e) => this.handleNodeClick(e));
    });
  }

  handleNodeHover(e) {
    const node = e.currentTarget;
    const nodeId = node.dataset.nodeId;
    this.showTooltip(nodeId);
  }

  handleNodeClick(e) {
    const node = e.currentTarget;
    const nodeId = node.dataset.nodeId;

    getElements('.simulator-node').forEach(n => removeClass(n, 'active'));
    addClass(node, 'active');
    this.showTooltip(nodeId);
  }

  showTooltip(nodeId) {
    const tooltip = getElement('simulator-tooltip');
    const nodeData = this.getNodeData(nodeId);
    if (!tooltip || !nodeData) return;

    tooltip.querySelector('.simulator-tooltip-title').textContent = nodeData.title;
    tooltip.querySelector('.simulator-tooltip-text').textContent = nodeData.description;
    tooltip.querySelector('.simulator-tooltip-icon').innerHTML = nodeData.icon;
    addClass(tooltip, 'active');
  }

  hideTooltip() {
    const tooltip = getElement('simulator-tooltip');
    if (tooltip) removeClass(tooltip, 'active');
  }

  startDataFlow() {
    this.packetInterval = setInterval(() => this.createPacket(), 1200);
  }

  createPacket() {
    if (!this.simulator) return;
    const packet = document.createElement('div');
    packet.className = 'ecosystem-packet';
    packet.style.animationDuration = `${5 + Math.random() * 3}s`;
    this.simulator.appendChild(packet);

    setTimeout(() => {
      if (packet.parentNode) packet.remove();
    }, 8000);
  }

  startAlertStream() {
    this.alertInterval = setInterval(() => this.pushAlert(), 3500);
  }

  pushAlert() {
    const alerts = [
      { node: 'security', text: 'IDS flagged unusual traffic from WAN' },
      { node: 'firewall', text: 'Firewall blocked port scan attempt' },
      { node: 'monitoring', text: 'APM latency on app tier resolved' },
      { node: 'application', text: 'New deploy validated across nodes' },
      { node: 'network', text: 'QoS rerouted traffic to DR link' }
    ];
    const pick = alerts[Math.floor(Math.random() * alerts.length)];
    const feed = getElement('alert-feed');
    if (!feed) return;

    const item = document.createElement('div');
    item.className = 'alert-feed-item';
    item.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" style="color: var(--primary);">
        <path d="M13 16h-1v-4h-1M12 8h.01"></path>
        <circle cx="12" cy="12" r="9"></circle>
      </svg>
      <strong>${pick.node.toUpperCase()}</strong>
      <span>${pick.text}</span>
    `;
    feed.prepend(item);

    // limit feed items
    while (feed.children.length > 4) {
      feed.removeChild(feed.lastChild);
    }

    // Pulse node
    const node = document.querySelector(`[data-node-id="${pick.node}"]`);
    if (node) {
      addClass(node, 'alerting');
      setTimeout(() => removeClass(node, 'alerting'), 1600);
    }
  }

  getNodeData(nodeId) {
    const data = {
      user: {
        title: 'Users & Devices',
        description: 'Employees, partners, and field teams requesting secure access.',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="28" height="28"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>'
      },
      network: {
        title: 'Network Fabric',
        description: 'WAN/LAN design, SD-WAN routing, QoS, and redundant uplinks.',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="28" height="28"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z"></path></svg>'
      },
      firewall: {
        title: 'Firewall & IDS',
        description: 'Policy-driven perimeter security with intrusion prevention & zero-trust rules.',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="28" height="28"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>'
      },
      server: {
        title: 'Compute Layer',
        description: 'Managed VPS, bare-metal, and virtualized clusters with automated patching.',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="28" height="28"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>'
      },
      application: {
        title: 'Applications',
        description: 'Custom web & software delivery pipelines built in VS Code, CI/CD, clean code.',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="28" height="28"><rect x="3" y="3" width="18" height="14" rx="2"></rect><path d="M7 21h10"></path><path d="M9 17l-1 4"></path><path d="M15 17l1 4"></path></svg>'
      },
      monitoring: {
        title: 'Monitoring & Observability',
        description: 'Real-time telemetry, SLA dashboards, and proactive remediation workflows.',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="28" height="28"><polyline points="4 14 10 10 14 13 20 7"></polyline><polyline points="4 7 4 17 20 17"></polyline></svg>'
      },
      security: {
        title: 'Security Alerts & SOC',
        description: 'Managed SOC, runbooks, incident response, and penetration testing cadence.',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="28" height="28"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>'
      }
    };
    return data[nodeId];
  }

  /* ===================== Builder ===================== */
  initBuilder() {
    this.inputs = {
      users: getElement('builder-users'),
      servers: getElement('builder-servers'),
      security: getElement('select-security'),
      support: getElement('select-support'),
      monitoring: getElement('toggle-monitoring'),
      compliance: getElement('toggle-compliance')
    };

    if (this.inputs.users) {
      this.inputs.users.addEventListener('input', (e) => this.updateBuilderState({ users: Number(e.target.value) }));
    }
    if (this.inputs.servers) {
      this.inputs.servers.addEventListener('input', (e) => this.updateBuilderState({ servers: Number(e.target.value) }));
    }
    if (this.inputs.security) {
      this.inputs.security.addEventListener('change', (e) => this.updateBuilderState({ securityTier: e.target.value }));
    }
    if (this.inputs.support) {
      this.inputs.support.addEventListener('change', (e) => this.updateBuilderState({ supportTier: e.target.value }));
    }
    if (this.inputs.monitoring) {
      this.inputs.monitoring.addEventListener('change', (e) => this.updateBuilderState({ monitoring: e.target.checked }));
    }
    if (this.inputs.compliance) {
      this.inputs.compliance.addEventListener('change', (e) => this.updateBuilderState({ compliance: e.target.checked }));
    }

    this.updateBuilderUI();
  }

  updateBuilderState(updates) {
    updateState('builder', { ...state.builder, ...updates });
    this.updateBuilderUI();
  }

  updateBuilderUI() {
    const estimate = calculateBuilderEstimate();

    const monthlyEl = getElement('builder-monthly');
    const annualEl = getElement('builder-annual');
    const badgeEl = getElement('builder-discount');
    const usersLabel = getElement('label-users');
    const serversLabel = getElement('label-servers');

    if (monthlyEl) monthlyEl.textContent = formatPrice(estimate.monthly);
    if (annualEl) annualEl.textContent = `${formatPrice(estimate.annual)} / yr (incl. ${Math.round(estimate.discount * 100)}% off)`;
    if (badgeEl) badgeEl.textContent = `Includes ${formatPrice(estimate.addons)} of security & addons`;

    if (usersLabel && this.inputs.users) usersLabel.textContent = `${this.inputs.users.value} users`;
    if (serversLabel && this.inputs.servers) serversLabel.textContent = `${this.inputs.servers.value} servers`;

    const breakdownEl = getElement('builder-breakdown');
    if (breakdownEl) {
      breakdownEl.innerHTML = `
        <div class="flex justify-between"><span>Support base</span><span>${formatPrice(estimate.breakdown.supportBase)}</span></div>
        <div class="flex justify-between"><span>Per-user coverage</span><span>${formatPrice(estimate.breakdown.perUser)}</span></div>
        <div class="flex justify-between"><span>Per-server management</span><span>${formatPrice(estimate.breakdown.perServer)}</span></div>
        <div class="flex justify-between"><span>Security tier</span><span>${formatPrice(estimate.breakdown.security)}</span></div>
        <div class="flex justify-between"><span>Monitoring</span><span>${formatPrice(estimate.breakdown.monitoring)}</span></div>
        <div class="flex justify-between"><span>Compliance</span><span>${formatPrice(estimate.breakdown.compliance)}</span></div>
      `;
    }
  }

  /* ===================== Animations & Events ===================== */
  initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) addClass(entry.target, 'animate-fade-in');
      });
    }, { threshold: 0.12 });

    getElements('.animate-on-scroll').forEach(el => observer.observe(el));
  }

  initEventListeners() {
    // Smooth scroll buttons
    getElements('[data-scroll]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = btn.dataset.scroll;
        smoothScroll(targetId);
      });
    });

    // Secondary CTA with toast
    const requestBtn = getElement('cta-consult');
    if (requestBtn) {
      requestBtn.addEventListener('click', () => {
        toast.success('Consultation request noted. Our team will reach out shortly.', 'INFRAWISE');
        smoothScroll('contact');
      });
    }
  }

  /* ===================== Cleanup ===================== */
  destroy() {
    if (this.packetInterval) clearInterval(this.packetInterval);
    if (this.alertInterval) clearInterval(this.alertInterval);
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.homePage = new HomePage();
});

export default HomePage;
