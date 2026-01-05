/* State Management - Global state for INFRAWISE */

const state = {
  currentPage: 'home',

  builder: {
    users: 50,
    servers: 6,
    securityTier: 'premium',
    supportTier: 'pro',
    monitoring: true,
    compliance: true
  },

  pricing: {
    supportTiers: {
      essential: { base: 3000, perUser: 20, perServer: 180 },
      pro: { base: 5200, perUser: 32, perServer: 320 },
      enterprise: { base: 8800, perUser: 45, perServer: 520 }
    },
    securityTiers: {
      standard: 800,
      premium: 1500,
      advanced: 2400
    },
    monitoring: 1200,
    compliance: 1800,
    annualDiscount: 0.15
  },

  ui: {
    alerts: [],
    activeNode: null
  }
};

export const getState = (key) => {
  if (key) return state[key];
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

export const calculateBuilderEstimate = () => {
  const { users, servers, securityTier, supportTier, monitoring, compliance } = state.builder;
  const { supportTiers, securityTiers, monitoring: monPrice, compliance: compPrice } = state.pricing;

  const support = supportTiers[supportTier];
  const security = securityTiers[securityTier] || 0;

  const supportTotal = support.base + (support.perUser * users) + (support.perServer * servers);
  const addons = (monitoring ? monPrice : 0) + (compliance ? compPrice : 0) + security;

  const monthly = supportTotal + addons;
  const annual = monthly * 12 * (1 - state.pricing.annualDiscount);

  return {
    monthly,
    annual,
    addons,
    discount: state.pricing.annualDiscount,
    breakdown: {
      supportBase: support.base,
      perUser: support.perUser * users,
      perServer: support.perServer * servers,
      security,
      monitoring: monitoring ? monPrice : 0,
      compliance: compliance ? compPrice : 0
    }
  };
};

state.calculateBuilderEstimate = calculateBuilderEstimate;

export default state;
