/* Pricing Service - Calculate and manage pricing */

import { formatPrice } from '../core/utils.js';
import state from '../core/state.js';

class PricingService {
  constructor() {
    this.plans = [
      {
        name: 'أساسي',
        cpu: 1,
        ram: 2,
        storage: 30,
        pricePerMonth: 350,
        features: [
          '1 vCPU',
          '2 GB RAM',
          '30 GB NVMe SSD',
          '1 TB نطاق ترددي',
          'دعم فني 24/7'
        ]
      },
      {
        name: 'قياسي',
        cpu: 2,
        ram: 4,
        storage: 50,
        pricePerMonth: 600,
        features: [
          '2 vCPU',
          '4 GB RAM',
          '50 GB NVMe SSD',
          '2 TB نطاق ترددي',
          'دعم فني 24/7',
          'نسخ احتياطي يومي'
        ]
      },
      {
        name: 'متقدم',
        cpu: 4,
        ram: 8,
        storage: 100,
        pricePerMonth: 1200,
        features: [
          '4 vCPU',
          '8 GB RAM',
          '100 GB NVMe SSD',
          '4 TB نطاق ترددي',
          'دعم فني 24/7',
          'نسخ احتياطي يومي',
          'IP ثابت'
        ]
      },
      {
        name: 'احترافي',
        cpu: 8,
        ram: 16,
        storage: 200,
        pricePerMonth: 2400,
        features: [
          '8 vCPU',
          '16 GB RAM',
          '200 GB NVMe SSD',
          '8 TB نطاق ترددي',
          'دعم فني VIP',
          'نسخ احتياطي كل 6 ساعات',
          'IP ثابت'
        ]
      }
    ];
  }

  /**
   * Calculate price based on configuration
   */
  calculatePrice(config, billingCycle = '1') {
    const { cpu, ram, storage } = config;
    const { cpu: cpuPrice, ram: ramPrice, storage: storagePrice } = state.pricing;

    const basePrice = (cpu * cpuPrice) + (ram * ramPrice) + (storage * storagePrice);
    const discount = state.discounts[billingCycle] || 0;
    const monthlyPrice = basePrice * (1 - discount);
    const totalPrice = monthlyPrice * parseInt(billingCycle);

    return {
      basePrice,
      monthlyPrice,
      totalPrice,
      discount,
      discountAmount: basePrice * parseInt(billingCycle) * discount
    };
  }

  /**
   * Get price breakdown for display
   */
  getPriceBreakdown(config, billingCycle) {
    const { cpu, ram, storage } = config;
    const months = parseInt(billingCycle);
    const { cpu: cpuPrice, ram: ramPrice, storage: storagePrice } = state.pricing;

    return {
      cpu: {
        label: `المعالج (${cpu} vCPU)`,
        price: (cpu * cpuPrice * months),
        unitPrice: cpuPrice
      },
      ram: {
        label: `الذاكرة (${ram} GB)`,
        price: (ram * ramPrice * months),
        unitPrice: ramPrice
      },
      storage: {
        label: `التخزين (${storage} GB NVMe SSD)`,
        price: (storage * storagePrice * months),
        unitPrice: storagePrice
      }
    };
  }

  /**
   * Get recommended plan based on requirements
   */
  getRecommendedPlan(cpu, ram, storage) {
    return this.plans.find(plan =>
      plan.cpu >= cpu &&
      plan.ram >= ram &&
      plan.storage >= storage
    ) || this.plans[this.plans.length - 1];
  }

  /**
   * Compare two configurations
   */
  comparePlans(plan1, plan2) {
    const diff1 = this.calculatePrice(plan1);
    const diff2 = this.calculatePrice(plan2);

    return {
      plan1: diff1,
      plan2: diff2,
      difference: diff1.totalPrice - diff2.totalPrice,
      savings: Math.abs(diff1.totalPrice - diff2.totalPrice)
    };
  }

  /**
   * Get annual savings
   */
  getAnnualSavings(monthlyPrice) {
    const yearlyPrice = monthlyPrice * 12;
    const yearlyWithDiscount = yearlyPrice * 0.8; // 20% discount
    return {
      yearlyPrice,
      yearlyWithDiscount,
      savings: yearlyPrice - yearlyWithDiscount,
      savingsPercent: 20
    };
  }

  /**
   * Format price for display
   */
  formatPriceForDisplay(price, billingCycle) {
    const months = parseInt(billingCycle);
    if (months === 1) {
      return formatPrice(price);
    }
    return `${formatPrice(price)} / ${months} شهر`;
  }

  /**
   * Get billing cycle options
   */
  getBillingCycleOptions() {
    return [
      { value: '1', label: 'شهري', discount: 0 },
      { value: '12', label: '12 شهر', discount: 10 },
      { value: '24', label: '24 شهر', discount: 20 },
      { value: '36', label: '36 شهر', discount: 30 }
    ];
  }

  /**
   * Validate configuration
   */
  validateConfig(config) {
    const errors = [];

    if (config.cpu < 1 || config.cpu > 16) {
      errors.push('المعالج يجب أن يكون بين 1 و 16 vCPU');
    }

    if (config.ram < 1 || config.ram > 64) {
      errors.push('الذاكرة يجب أن تكون بين 1 و 64 GB');
    }

    if (config.storage < 20 || config.storage > 500) {
      errors.push('التخزين يجب أن يكون بين 20 و 500 GB');
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }

  /**
   * Get all preset plans
   */
  getPlans() {
    return this.plans;
  }

  /**
   * Get plan by name
   */
  getPlanByName(name) {
    return this.plans.find(plan => plan.name === name);
  }
}

export default new PricingService();
