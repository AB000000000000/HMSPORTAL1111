import React from 'react';
import {
  GraduationCap,
  Sparkles,
  Layers,
  Cloud,
  ShieldCheck,
  Headphones
} from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      title: 'Easy to Learn',
      description: 'Clean, intuitive screens designed specifically for hospital personnel. Doctors, nurses, and desk staff can pick up the workflow quickly with minimal onboarding overhead.',
      icon: GraduationCap,
    },
    {
      title: 'Simple Workflows',
      description: 'Streamlined steps for registration, consultations, and inpatient admissions eliminate redundant data entry and paperwork so clinical teams spend more time with patients.',
      icon: Sparkles,
    },
    {
      title: 'Connected Hospital Operations',
      description: 'Consultations directly generate pharmacy orders, diagnostic requisitions, and billing line items. Every department communicates automatically without manual slips.',
      icon: Layers,
    },
    {
      title: 'Cloud-Based Architecture',
      description: 'Hosted on enterprise AWS cloud infrastructure in India. Accessible securely from web browsers on desktops and tablets without local server maintenance.',
      icon: Cloud,
    },
    {
      title: 'Security-Focused Design',
      description: 'Engineered with encrypted data transmission, role-based user permissions, immutable audit logs, and scheduled automated backups to protect patient records.',
      icon: ShieldCheck,
    },
    {
      title: 'Customer Support and Training',
      description: 'Structured onboarding assistance, guided remote training sessions, and reliable technical help to ensure your hospital transitions smoothly to paperless operations.',
      icon: Headphones,
    },
  ];

  return (
    <section id="why-cura" className="py-20 md:py-28 bg-[#F5F8FA] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2">
            DESIGNED FOR CLINICIANS & STAFF
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#102D4F] tracking-tight">
            Less Administration. More Focus on Care.
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-600">
            Purpose-built to relieve clinical staff from bureaucratic overhead through clean design and connected systems.
          </p>
        </div>

        {/* 6 Benefit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-[#102D4F] mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{b.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{b.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
