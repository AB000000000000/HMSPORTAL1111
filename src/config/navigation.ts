export interface NavDropdownItem {
  name: string;
  description: string;
  href: string;
  badge?: string;
}

export const PRODUCT_DROPDOWN_ITEMS: NavDropdownItem[] = [
  {
    name: 'Patient Management',
    description: 'Centralised registration, digital UHID, demographics & history.',
    href: '#modules',
  },
  {
    name: 'OPD and IPD',
    description: 'Outpatient queuing, inpatient admissions, bed allocation & transfers.',
    href: '#modules',
  },
  {
    name: 'Pharmacy',
    description: 'Inventory management, e-prescriptions, stock alerts & batch tracking.',
    href: '#modules',
  },
  {
    name: 'Laboratory',
    description: 'Diagnostic orders, specimen barcode tracking, automated reports.',
    href: '#modules',
  },
  {
    name: 'Billing and Finance',
    description: 'Itemised invoices, payment modes, insurance claims & TPA desk.',
    href: '#modules',
  },
  {
    name: 'Hospital Operations',
    description: 'OT schedules, ICU beds, staff rosters & central asset tracking.',
    href: '#modules',
  },
  {
    name: 'Reports and Analytics',
    description: 'Real-time operational KPIs, revenue trends & clinical census.',
    href: '#modules',
  },
];

export const SOLUTIONS_DROPDOWN_ITEMS: NavDropdownItem[] = [
  {
    name: 'For Clinics & Polyclinics',
    description: 'Appointments, rapid OPD prescriptions, digital billing for practitioners.',
    href: '#solutions',
  },
  {
    name: 'For Nursing Homes',
    description: 'Bed allocation, nursing handover, pharmacy dispensing & discharge.',
    href: '#solutions',
  },
  {
    name: 'For Multi-speciality Hospitals',
    description: 'Connected department workflows, diagnostics, OT, ICU & insurance.',
    href: '#solutions',
  },
  {
    name: 'For Hospital Chains',
    description: 'Multi-centre visibility, consolidated reports & unified patient records.',
    href: '#solutions',
  },
];

export const FOOTER_LINKS = {
  product: [
    { name: 'Core Features', href: '#modules' },
    { name: 'Product Modules', href: '#modules' },
    { name: 'Interactive Showcase', href: '#showcase' },
    { name: 'Subscription Pricing', href: '#pricing' },
    { name: 'Plan Calculator', href: '#calculator' },
  ],
  solutions: [
    { name: 'Individual Clinics', href: '#solutions' },
    { name: 'Nursing Homes (1-25 Beds)', href: '#solutions' },
    { name: 'Hospitals (25-100 Beds)', href: '#solutions' },
    { name: 'Multi-location Chains', href: '#solutions' },
  ],
  support: [
    { name: 'Implementation Process', href: '#getting-started' },
    { name: 'Frequently Asked Questions', href: '#faq' },
    { name: 'Book a Live Demonstration', href: '#demo' },
    { name: 'Hospital Staff Portal', href: '#login' },
  ],
  legal: [
    { name: 'Data Privacy Architecture', href: '#security' },
    { name: 'Security & Access Control', href: '#security' },
    { name: 'Terms of Service', href: '#terms' },
    { name: 'Interoperability Standards', href: '#security' },
  ],
};
