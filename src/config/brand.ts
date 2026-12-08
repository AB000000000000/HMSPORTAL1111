/**
 * Central Brand and Organization Configuration
 * Governed by strict accuracy: no unverified certifications, no fake stats.
 */

export const BRAND_CONFIG = {
  name: 'HMS CURA',
  productName: 'HMS CURA Hospital Management Information System',
  tagline: 'Healthcare. Simplified.',
  brandPromise: 'Smart. Secure. Simple.',
  industry: 'Healthcare Technology',
  productType: 'Cloud-based Hospital Management Information System (HMIS)',
  primaryMarket: 'India',
  futureMarket: 'Global',
  deployment: 'AWS Cloud Infrastructure (India Region)',
  primaryCta: 'Book a Free Demo',
  secondaryCta: 'Login',
  
  // Login configuration
  loginUrl: import.meta.env.VITE_HMS_LOGIN_URL || '',
  
  // Verification and Governance Flags
  pricingApproved: false, // Indicative pricing until official commercial launch
  abdmStatus: 'Roadmap Milestone' as const, // Clear distinction from certified
  isDevelopmentPreview: true,

  colors: {
    primaryNavy: '#102D4F',
    deepNavy: '#0B1F35',
    emeraldGreen: '#10B981',
    darkEmerald: '#047857',
    white: '#FFFFFF',
    softBackground: '#F5F8FA',
    primaryText: '#102D4F',
    secondaryText: '#64748B',
    border: '#E2E8F0',
  },

  support: {
    channels: 'Dedicated remote onboarding, guided software training, and structured ticket-based technical support during implementation and operation.',
    availabilityNotice: 'Assisted support hours are scheduled with client facility administrators during onboarding.'
  }
};
