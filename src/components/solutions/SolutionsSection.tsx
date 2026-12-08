import React from 'react';
import { Stethoscope, BedDouble, Building2, Network, ArrowRight } from 'lucide-react';

interface SolutionsSectionProps {
  onSelectSolution?: (solutionId: string) => void;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onSelectSolution }) => {
  const solutions = [
    {
      id: 'clinics',
      title: 'Clinics & Polyclinics',
      target: 'Individual Doctors & Specialist Practices',
      description: 'Simplify appointments, consultations, prescriptions and billing.',
      bullets: ['Rapid OPD token queues', 'Digital prescription builder', 'Thermal receipt & invoice'],
      icon: Stethoscope,
      planAnchor: '#pricing',
      badge: 'CURA Clinic',
    },
    {
      id: 'nursing-homes',
      title: 'Nursing Homes',
      target: '10 to 25 Bed Healthcare Centres',
      description: 'Manage admissions, beds, nursing, pharmacy and patient discharge.',
      bullets: ['Inpatient ward bed map', 'Nurse medication charts (MAR)', 'Discharge summaries'],
      icon: BedDouble,
      planAnchor: '#pricing',
      badge: 'CURA Starter',
    },
    {
      id: 'hospitals',
      title: 'Multi-speciality Hospitals',
      target: '25 to 100 Bed Facilities',
      description: 'Connect departments, diagnostics, administration and finance.',
      bullets: ['Integrated lab & radiology', 'Cashless insurance / TPA desk', 'OT & ICU coordination'],
      icon: Building2,
      planAnchor: '#pricing',
      badge: 'CURA Essential / Pro',
    },
    {
      id: 'chains',
      title: 'Hospital Chains',
      target: 'Multi-Location Healthcare Networks',
      description: 'Designed to support scalable, multi-location healthcare operations.',
      bullets: ['Multi-centre cloud console', 'Consolidated revenue analytics', 'Unified patient health ID'],
      icon: Network,
      planAnchor: '#pricing',
      badge: 'CURA Enterprise',
    },
  ];

  return (
    <section id="solutions" className="py-20 md:py-28 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2">
            TAILORED DEPLOYMENT
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#102D4F] tracking-tight">
            Built for Every Healthcare Facility.
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-600">
            From a single-doctor clinic to a multi-speciality hospital, HMS CURA is designed to grow with your organisation.
          </p>
        </div>

        {/* 4-Column Desktop Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group p-6 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-xl shadow-sm transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-[#102D4F] group-hover:bg-[#102D4F] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#102D4F] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-emerald-700 font-medium mt-1">
                    {item.target}
                  </p>

                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-slate-500 border-t border-slate-100 pt-3">
                    {item.bullets.map((b, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <a
                    href={item.planAnchor}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102D4F] group-hover:text-emerald-700 transition-colors"
                  >
                    <span>Explore Solution</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
