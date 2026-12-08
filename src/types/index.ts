export type BillingCycle = 'monthly' | 'annually';

export type FacilityType =
  | 'clinic'
  | 'nursing_home'
  | 'small_hospital'
  | 'medium_hospital'
  | 'multi_speciality'
  | 'hospital_chain';

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  targetAudience: string;
  monthlyPrice: number;
  annualMonthlyEquivalent: number;
  annualTotalPayment: number;
  capacityBeds: number | 'OPD only' | 'Custom';
  capacityStaffAccounts: number | 'Custom';
  setupFeeStarting: number | 'Free' | 'Custom';
  setupDescription: string;
  isPopular?: boolean;
  highlightBorder?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface ComparisonFeature {
  name: string;
  clinic: boolean | string;
  starter: boolean | string;
  essential: boolean | string;
  professional: boolean | string;
  enterprise: boolean | string;
}

export interface ComparisonCategory {
  category: string;
  features: ComparisonFeature[];
}

export interface ChargeableService {
  name: string;
  description: string;
}

export interface ProductModule {
  id: string;
  title: string;
  category: 'clinical' | 'administrative' | 'financial' | 'operations' | 'analytics';
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  isMarquee?: boolean;
  isProposed: boolean;
}

export interface ShowcaseRoleTab {
  id: 'reception' | 'doctor' | 'nursing' | 'pharmacy' | 'laboratory' | 'administration';
  name: string;
  roleTitle: string;
  tagline: string;
  description: string;
  highlights: string[];
}

export interface SecurityItem {
  id: string;
  title: string;
  description: string;
  category: 'architecture' | 'roadmap';
  status: 'Verified Architecture' | 'Interoperability Roadmap';
  icon: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface DemoEnquiryFormData {
  fullName: string;
  hospitalName: string;
  designation: string;
  mobile: string;
  email: string;
  facilityType: FacilityType;
  bedsCount: number;
  staffCount: number;
  city: string;
  state: string;
  preferredPlan: string;
  additionalRequirements: string;
  privacyConsent: boolean;
  marketingConsent: boolean;
}
