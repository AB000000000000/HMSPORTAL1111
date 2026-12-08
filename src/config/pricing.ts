import { PricingPlan, ComparisonCategory, ChargeableService } from '../types';

export const PRICING_CONFIG = {
  pricingApproved: false,
  disclaimer: 'Indicative pricing subject to final facility scope and quotation. All prices exclude applicable 18% GST.',
  gstRate: 0.18,
  currencySymbol: '₹',
  defaultBillingCycle: 'annually' as const,
};

export const STANDARD_PLANS: PricingPlan[] = [
  {
    id: 'clinic',
    name: 'CURA CLINIC',
    tagline: 'For individual doctors and clinics',
    targetAudience: 'Single-doctor consulting chambers, specialist practices, and polyclinics seeking rapid paperless OPD.',
    monthlyPrice: 1199,
    annualMonthlyEquivalent: 999,
    annualTotalPayment: 11988,
    capacityBeds: 'OPD only',
    capacityStaffAccounts: 5,
    setupFeeStarting: 'Free',
    setupDescription: 'Standard remote setup: Free',
    isPopular: false,
    highlightBorder: false,
    ctaLabel: 'Book a Demo',
    features: [
      'Patient registration & UHID',
      'Appointment & queue tracking',
      'OPD consultation desk',
      'Electronic Medical Records (EMR)',
      'Digital prescription templates',
      'Outpatient billing & receipts',
      'Basic operational reports',
      'Standard cloud hosting on AWS',
    ],
  },
  {
    id: 'starter',
    name: 'CURA STARTER',
    tagline: 'For nursing homes and small hospitals',
    targetAudience: 'Community nursing homes, eye clinics, and maternity centres requiring bed and admission management.',
    monthlyPrice: 2999,
    annualMonthlyEquivalent: 2499,
    annualTotalPayment: 29988,
    capacityBeds: 15,
    capacityStaffAccounts: 15,
    setupFeeStarting: 2999,
    setupDescription: 'Setup charges: From ₹2,999',
    isPopular: false,
    highlightBorder: false,
    ctaLabel: 'Book a Demo',
    features: [
      'Everything in CURA CLINIC',
      'IPD admission & discharge management',
      'Bed allocation & ward status (up to 15 beds)',
      'Nursing desk & vitals administration',
      'In-house pharmacy dispensing counter',
      'Basic laboratory order management',
      'Consumables & basic inventory',
      'Formal patient discharge summary',
    ],
  },
  {
    id: 'essential',
    name: 'CURA ESSENTIAL',
    badge: 'Ideal for Growing Hospitals',
    tagline: 'For small and growing hospitals',
    targetAudience: 'Growing 15 to 30 bed hospitals needing complete diagnostic, surgical, and insurance coordination.',
    monthlyPrice: 5499,
    annualMonthlyEquivalent: 4499,
    annualTotalPayment: 53988,
    capacityBeds: 30,
    capacityStaffAccounts: 30,
    setupFeeStarting: 7499,
    setupDescription: 'Setup charges: From ₹7,499',
    isPopular: true,
    highlightBorder: true,
    ctaLabel: 'Book a Demo',
    features: [
      'Everything in CURA STARTER',
      'Full laboratory management with barcodes',
      'Radiology & imaging requisition queue',
      'Hospital inventory & vendor purchase orders',
      'Insurance & TPA cashless desk',
      'Operation Theatre (OT) scheduling',
      'Standard revenue accounts & ledger',
      'Standard clinical analytics & KPIs',
    ],
  },
  {
    id: 'professional',
    name: 'CURA PROFESSIONAL',
    tagline: 'For multi-speciality hospitals',
    targetAudience: 'Established multi-speciality hospitals (30 to 100 beds) running intensive care, high surgical turnover, and departmental administration.',
    monthlyPrice: 10999,
    annualMonthlyEquivalent: 8999,
    annualTotalPayment: 107988,
    capacityBeds: 100,
    capacityStaffAccounts: 100,
    setupFeeStarting: 14999,
    setupDescription: 'Setup charges: From ₹14,999',
    isPopular: false,
    highlightBorder: false,
    ctaLabel: 'Book a Demo',
    features: [
      'Everything in CURA ESSENTIAL',
      'Intensive Care Unit (ICU) management',
      'HR rosters, shift rotations & doctor commissions',
      'Advanced accounts, day tally & balance statements',
      'Advanced clinical analytics & census morbidity',
      'Enhanced multi-tier role permissions & audits',
      'Priority onboarding coordination',
    ],
  },
];

export const ENTERPRISE_PLAN = {
  id: 'enterprise',
  name: 'CURA ENTERPRISE',
  badge: 'Custom Architecture',
  tagline: 'For hospitals above 100 beds, hospital chains, and multi-location healthcare networks',
  suitableFor: [
    'Hospitals with more than 100 inpatient beds',
    'Multi-centre healthcare networks and polyclinic chains',
    'Super-speciality tertiary care institutes',
    'Facilities with bespoke workflow integrations or on-premise connectors',
  ],
  pricingDescription: 'Custom Quotation',
  features: [
    'Custom bed capacity and unlimited staff user accounts',
    'Centralized multi-location management with cross-branch visibility',
    'Enterprise data governance and isolated database architecture',
    'Custom EHR templates and specialized clinical specialty workflows',
    'Custom reporting, compliance exports and data analytics',
    'Dedicated implementation manager and tailored staff training rollout',
    'Direct coordination with our senior healthcare engineering team',
  ],
  ctaLabel: 'Contact Sales',
};

export const CHARGEABLE_SERVICES: ChargeableService[] = [
  {
    name: 'Legacy Data Migration',
    description: 'Structured extraction, cleaning, and import of legacy patient demographic and medical records.',
  },
  {
    name: 'SMS & WhatsApp Credits',
    description: 'Transactional notifications, appointment alerts, and digital report delivery credits.',
  },
  {
    name: 'Additional Cloud Storage',
    description: 'Dedicated high-capacity cloud document storage for historical scans and high-resolution files.',
  },
  {
    name: 'PACS & Medical-Image Storage',
    description: 'Cloud DICOM / PACS storage server connectors and viewer integrations.',
  },
  {
    name: 'Third-Party Integrations',
    description: 'Bespoke API connectors for external accounting, biometric biometric devices, or lab analyzers.',
  },
  {
    name: 'Custom Development',
    description: 'Specialized clinical modules, custom invoice layouts, or tailored clinical workflows.',
  },
  {
    name: 'On-site Training & Handholding',
    description: 'In-person hospital floor training for doctors, nursing stations, pharmacy, and billing staff.',
  },
];

export const COMPARISON_DATA: ComparisonCategory[] = [
  {
    category: 'Capacity & Users',
    features: [
      { name: 'Inpatient Beds', clinic: 'OPD only', starter: 'Up to 15 beds', essential: 'Up to 30 beds', professional: 'Up to 100 beds', enterprise: 'Custom (>100)' },
      { name: 'Staff User Accounts', clinic: 'Up to 5', starter: 'Up to 15', essential: 'Up to 30', professional: 'Up to 100', enterprise: 'Unlimited' },
      { name: 'Concurrent Doctor Logins', clinic: 'Up to 2', starter: 'Up to 5', essential: 'Up to 15', professional: 'Up to 40', enterprise: 'Custom' },
      { name: 'Hospital Locations', clinic: '1 Location', starter: '1 Location', essential: '1 Location', professional: '1 Location', enterprise: 'Multi-Location' },
    ],
  },
  {
    category: 'Clinical Workflows',
    features: [
      { name: 'Patient Registration & UHID', clinic: true, starter: true, essential: true, professional: true, enterprise: true },
      { name: 'Outpatient (OPD) Desk', clinic: true, starter: true, essential: true, professional: true, enterprise: true },
      { name: 'Digital Prescriptions & EMR', clinic: true, starter: true, essential: true, professional: true, enterprise: true },
      { name: 'Inpatient (IPD) Admissions', clinic: false, starter: true, essential: true, professional: true, enterprise: true },
      { name: 'Visual Bed Allocation Map', clinic: false, starter: true, essential: true, professional: true, enterprise: true },
      { name: 'Nursing Station & MAR', clinic: false, starter: true, essential: true, professional: true, enterprise: true },
      { name: 'Operation Theatre (OT) Desk', clinic: false, starter: false, essential: true, professional: true, enterprise: true },
      { name: 'Intensive Care Unit (ICU)', clinic: false, starter: false, essential: false, professional: true, enterprise: true },
    ],
  },
  {
    category: 'Diagnostics & Inventory',
    features: [
      { name: 'Pharmacy POS & Stock', clinic: false, starter: true, essential: true, professional: true, enterprise: true },
      { name: 'Laboratory Management', clinic: false, starter: 'Basic tests', essential: 'Full + Barcodes', professional: 'Full + Auto-ranges', enterprise: 'Advanced LIS' },
      { name: 'Radiology Imaging Orders', clinic: false, starter: false, essential: true, professional: true, enterprise: true },
      { name: 'Hospital Consumables Inventory', clinic: false, starter: 'Basic', essential: 'Full PO & Reorders', professional: 'Full Multi-Store', enterprise: 'Central Multi-Unit' },
    ],
  },
  {
    category: 'Finance & Administration',
    features: [
      { name: 'Outpatient Billing & Receipts', clinic: true, starter: true, essential: true, professional: true, enterprise: true },
      { name: 'Consolidated IPD Invoicing', clinic: false, starter: true, essential: true, professional: true, enterprise: true },
      { name: 'Insurance & TPA Claims Desk', clinic: false, starter: false, essential: true, professional: true, enterprise: true },
      { name: 'Doctor Commission Calculation', clinic: false, starter: false, essential: 'Standard', professional: 'Advanced multi-tier', enterprise: 'Custom rules' },
      { name: 'Staff Duty Roster & HR', clinic: false, starter: false, essential: false, professional: true, enterprise: true },
      { name: 'Analytics & Hospital KPIs', clinic: 'Basic Summary', starter: 'Daily Reports', essential: 'Standard Analytics', professional: 'Advanced Census', enterprise: 'Custom BI Suite' },
    ],
  },
  {
    category: 'Support & Onboarding',
    features: [
      { name: 'Initial Setup Fee', clinic: 'Free', starter: 'From ₹2,999', essential: 'From ₹7,499', professional: 'From ₹14,999', enterprise: 'Custom scoping' },
      { name: 'Remote Implementation Assistance', clinic: true, starter: true, essential: true, professional: true, enterprise: true },
      { name: 'Dedicated Account Manager', clinic: false, starter: false, essential: false, professional: false, enterprise: true },
      { name: 'Staff Video Training Sessions', clinic: 'Self-guided', starter: '1 Assisted Session', essential: '3 Assisted Sessions', professional: '5 Assisted Sessions', enterprise: 'Custom Onsite' },
    ],
  },
];

/**
 * Format Indian Rupee currency with standard Indian numbering commas (lakhs/crores)
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
