import { FAQItem } from '../types';

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is HMS CURA?',
    answer: 'HMS CURA is a modern, cloud-based Hospital Management Information System (HMIS) architected specifically for healthcare facilities in India. Built on secure AWS cloud infrastructure, it connects clinical workflows, outpatient queues, inpatient bed allocation, pharmacy dispensing, laboratory investigations, and billing into a unified, easy-to-use digital platform.',
  },
  {
    id: 'faq-2',
    question: 'Is HMS CURA suitable for small clinics?',
    answer: 'Yes. The CURA CLINIC plan is purpose-built for individual doctors and small polyclinics. It delivers instant patient registration, electronic prescriptions, appointment scheduling, and outpatient billing without the complexity or cost of hospital ward management.',
  },
  {
    id: 'faq-3',
    question: 'Can HMS CURA support multi-speciality hospitals?',
    answer: 'Yes. CURA ESSENTIAL and CURA PROFESSIONAL plans support up to 30 and 100 inpatient beds respectively, incorporating department-level permissions, Operation Theatre (OT) scheduling, ICU records, TPA/insurance claim workflows, and high-density laboratory diagnostic queues.',
  },
  {
    id: 'faq-4',
    question: 'How does the subscription pricing work?',
    answer: 'HMS CURA offers straightforward subscription plans billed monthly or annually. When opting for annual billing, facilities receive an equivalent discount of approximately 17%. All subscription prices exclude applicable 18% GST and are subject to final scope review during onboarding.',
  },
  {
    id: 'faq-5',
    question: 'Are implementation charges separate?',
    answer: 'Standard remote configuration for CURA CLINIC is free. For inpatient plans (Starter, Essential, Professional), one-time initial setup charges apply (from ₹2,999 to ₹14,999). This covers account provisioning, department masters setup, doctor schedules, and remote staff training sessions.',
  },
  {
    id: 'faq-6',
    question: 'Can existing hospital data be migrated?',
    answer: 'Yes. We provide structured Excel and CSV templates for importing historical patient demographic directories, inventory master lists, and tariff rate cards. Comprehensive legacy database extraction is available as a separately scoped service.',
  },
  {
    id: 'faq-7',
    question: 'Is staff training available?',
    answer: 'Yes. Every hospital deployment includes remote guided video training for reception staff, nursing stations, doctors, pharmacists, and billing executives. On-site hospital floor training is also available upon request for larger facilities.',
  },
  {
    id: 'faq-8',
    question: 'Can we upgrade our plan as the hospital grows?',
    answer: 'Absolutely. Because HMS CURA is cloud-native, you can seamlessly scale from a 15-bed clinic to a 30 or 100-bed hospital setup without data disruption or system reinstallation. Your existing records, bills, and patient UHIDs remain intact.',
  },
  {
    id: 'faq-9',
    question: 'What is the status of ABDM integration?',
    answer: 'Ayushman Bharat Digital Mission (ABDM) and ABHA integration are prominent milestones on our technical interoperability roadmap. We are engineering our core records to support M1, M2, and M3 ABDM milestones to enable seamless future consent-based health record linkage.',
  },
  {
    id: 'faq-10',
    question: 'How can we book a demonstration?',
    answer: 'You can request a free, personalized demonstration by clicking any "Book a Free Demo" button on this website. Our team will understand your clinical bed count, active departments, and schedule an interactive walk-through tailored to your facility.',
  },
];
