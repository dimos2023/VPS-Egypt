/* Toast Notifications */

class Toast {
  constructor() {
    this.container = null;
    this.toasts = [];
    this.init();
  }

  init() {
    // Create toast container
    this.container = document.createElement('div');
    this.container.id = 'toast-container';
    this.container.className = 'toast-container';
    document.body.appendChild(this.container);

    // Add styles
    this.addStyles();
  }

  addStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .toast-container {
        position: fixed;
        top: 1rem;
        right: 1rem;
        z-index: 1000;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        pointer-events: none;
      }

      .toast {
        pointer-events: auto;
        min-width: 300px;
        max-width: 400px;
        padding: 1rem;
        border-radius: 0.625rem;
        background: var(--card);
        border: 1px solid var(--glass-border);
        backdrop-filter: blur(20px);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        animation: slide-in-right 0.3s ease-out forwards;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      }

      .toast.removing {
        animation: slide-out-right 0.3s ease-in forwards;
      }

      .toast-icon {
        flex-shrink: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .toast-content {
        flex: 1;
      }

      .toast-title {
        font-weight: 600;
        font-size: 0.875rem;
        margin-bottom: 0.25rem;
        color: var(--foreground);
      }

      .toast-message {
        font-size: 0.8125rem;
        color: var(--muted-foreground);
        line-height: 1.4;
      }

      .toast-close {
        flex-shrink: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        border-radius: 4px;
        transition: background 0.2s;
        color: var(--muted-foreground);
        font-size: 1.25rem;
        line-height: 1;
      }

      .toast-close:hover {
        background: var(--muted);
        color: var(--foreground);
      }

      .toast.success {
        border-color: rgba(34, 197, 94, 0.3);
      }

      .toast.success .toast-icon {
        color: #22c55e;
      }

      .toast.error {
        border-color: rgba(239, 68, 68, 0.3);
      }

      .toast.error .toast-icon {
        color: #ef4444;
      }

      .toast.warning {
        border-color: rgba(245, 158, 11, 0.3);
      }

      .toast.warning .toast-icon {
        color: #f59e0b;
      }

      .toast.info {
        border-color: rgba(59, 130, 246, 0.3);
      }

      .toast.info .toast-icon {
        color: #3b82f6;
      }

      @keyframes slide-in-right {
        from {
          opacity: 0;
          transform: translateX(100%);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes slide-out-right {
        from {
          opacity: 1;
          transform: translateX(0);
        }
        to {
          opacity: 0;
          transform: translateX(100%);
        }
      }

      @keyframes slide-in-left {
        from {
          opacity: 0;
          transform: translateX(-30px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes slide-out-left {
        from {
          opacity: 1;
          transform: translateX(0);
        }
        to {
          opacity: 0;
          transform: translateX(-30px);
        }
      }
    `;
    document.head.appendChild(style);
  }

  show(options) {
    const {
      type = 'info',
      title = '',
      message = '',
      duration = 4000,
      closable = true
    } = options;

    const toast = this.createToast(type, title, message, closable);
    this.container.appendChild(toast);

    if (duration > 0) {
      setTimeout(() => {
        this.dismiss(toast);
      }, duration);
    }

    return toast;
  }

  createToast(type, title, message, closable) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    // Icon
    const icon = document.createElement('div');
    icon.className = 'toast-icon';
    icon.innerHTML = this.getIcon(type);

    // Content
    const content = document.createElement('div');
    content.className = 'toast-content';

    if (title) {
      const titleEl = document.createElement('div');
      titleEl.className = 'toast-title';
      titleEl.textContent = title;
      content.appendChild(titleEl);
    }

    if (message) {
      const messageEl = document.createElement('div');
      messageEl.className = 'toast-message';
      messageEl.textContent = message;
      content.appendChild(messageEl);
    }

    // Close button
    let closeBtn = null;
    if (closable) {
      closeBtn = document.createElement('button');
      closeBtn.className = 'toast-close';
      closeBtn.innerHTML = '×';
      closeBtn.ariaLabel = 'إغلاق';
      closeBtn.addEventListener('click', () => this.dismiss(toast));
    }

    toast.appendChild(icon);
    toast.appendChild(content);
    if (closeBtn) {
      toast.appendChild(closeBtn);
    }

    this.toasts.push(toast);
    return toast;
  }

  getIcon(type) {
    const icons = {
      success: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>`,
      error: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="15" y1="9" x2="9" y2="15"></line>
        <line x1="9" y1="9" x2="15" y2="15"></line>
      </svg>`,
      warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
        <line x1="12" y1="9" x2="12" y2="13"></line>
        <line x1="12" y1="17" x2="12.01" y2="17"></line>
      </svg>`,
      info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12.01" y2="8"></line>
      </svg>`
    };

    return icons[type] || icons.info;
  }

  dismiss(toast) {
    if (!toast || !toast.parentNode) return;

    toast.classList.add('removing');

    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
      this.toasts = this.toasts.filter(t => t !== toast);
    }, 300);
  }

  dismissAll() {
    this.toasts.forEach(toast => this.dismiss(toast));
  }

  success(message, title = 'نجاح', duration = 4000) {
    return this.show({ type: 'success', title, message, duration });
  }

  error(message, title = 'خطأ', duration = 6000) {
    return this.show({ type: 'error', title, message, duration });
  }

  warning(message, title = 'تحذير', duration = 5000) {
    return this.show({ type: 'warning', title, message, duration });
  }

  info(message, title = 'معلومات', duration = 4000) {
    return this.show({ type: 'info', title, message, duration });
  }
}

// Create singleton instance
const toast = new Toast();

export default toast;
