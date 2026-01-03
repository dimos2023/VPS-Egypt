/* State Management - Global state */

const state = {
  // Current page
  currentPage: 'home',

  // VPS configuration
  vpsConfig: {
    cpu: 2,
    ram: 4,
    storage: 50,
    billingCycle: '1',
    firewall: true,
    loadBalancer: false,
    os: 'linux-ubuntu'
  },

  // Pricing
  pricing: {
    cpu: 150,    // EGP per vCPU per month
    ram: 100,    // EGP per GB RAM per month
    storage: 10,  // EGP per GB storage per month
    firewall: 300,      // EGP per month
    loadBalancer: 400,  // EGP per month
    osLicenses: {
      'linux-ubuntu': 0,
      'linux-debian': 0,
      'windows-2019': 350,
      'windows-2022': 400
    }
  },

  // Discounts
  discounts: {
    '12': 0.10,  // 10% off for 12 months
    '24': 0.20,  // 20% off for 24 months
    '36': 0.30   // 30% off for 36 months
  },

  // UI state
  ui: {
    ddosProtection: true,
    attacksBlocked: 0,
    activeAttacks: [],
    showSimulatorTooltip: false,
    activeSimulatorNode: null
  }
};

// State getters and setters
export const getState = (key) => {
  if (key) {
    return state[key];
  }
  return state;
};

export const setState = (key, value) => {
  state[key] = value;
  return state[key];
};

export const updateState = (key, updates) => {
  state[key] = { ...state[key], ...updates };
  return state[key];
};

export const calculatePrice = () => {
  const { cpu, ram, storage, billingCycle } = state.vpsConfig;
  const { cpu: cpuPrice, ram: ramPrice, storage: storagePrice, firewall, loadBalancer, osLicenses } = state.pricing;

  const resourcePrice = (cpu * cpuPrice) + (ram * ramPrice) + (storage * storagePrice);
  const discount = state.discounts[billingCycle] || 0;
  const resourceMonthly = resourcePrice * (1 - discount);
  const discountMultiplier = 1 - discount;

  const extrasMonthly =
    (state.vpsConfig.firewall ? firewall : 0) +
    (state.vpsConfig.loadBalancer ? loadBalancer : 0) +
    (osLicenses[state.vpsConfig.os] || 0);

  const monthlyPrice = resourceMonthly + extrasMonthly;
  const totalPrice = monthlyPrice * parseInt(billingCycle);

  return {
    resourcePrice,
    resourceMonthly,
    extrasMonthly,
    monthlyPrice,
    totalPrice,
    discount,
    discountAmount: resourcePrice * parseInt(billingCycle) * discount,
    breakdown: {
      cpu: cpu * cpuPrice * discountMultiplier,
      ram: ram * ramPrice * discountMultiplier,
      storage: storage * storagePrice * discountMultiplier,
      firewall: state.vpsConfig.firewall ? firewall : 0,
      loadBalancer: state.vpsConfig.loadBalancer ? loadBalancer : 0,
      os: osLicenses[state.vpsConfig.os] || 0
    }
  };
};

// Expose calculator on state for modules expecting it there
state.calculatePrice = calculatePrice;

export default state;
