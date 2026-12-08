import React from 'react';
import {
  UserCheck,
  Stethoscope,
  FlaskConical,
  HeartPulse,
  Receipt,
  FileCheck2,
  ArrowRight
} from 'lucide-react';

export const PatientJourney: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Registration',
      desc: 'Instant UHID generation, demographic intake, and queue token issuance.',
      icon: UserCheck,
    },
    {
      num: '02',
      title: 'Consultation',
      desc: 'Clinical examination, vitals review, EMR history, and e-prescription.',
      icon: Stethoscope,
    },
    {
      num: '03',
      title: 'Diagnostics',
      desc: 'Sample barcode tracking, lab investigation order, and digital report validation.',
      icon: FlaskConical,
    },
    {
      num: '04',
      title: 'Treatment',
      desc: 'Inpatient ward bed allocation, nursing task charts, and doctor rounds.',
      icon: HeartPulse,
    },
    {
      num: '05',
      title: 'Billing',
      desc: 'Itemized billing, cashless insurance claim clearance, and multi-mode payment.',
      icon: Receipt,
    },
    {
      num: '06',
      title: 'Discharge',
      desc: 'Automated discharge summary, medication guidance, and follow-up scheduling.',
      icon: FileCheck2,
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2">
            UNIFIED CLINICAL CONTINUUM
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#102D4F] tracking-tight">
            From Registration to Discharge.
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-600">
            A seamless patient journey where every department stays synchronized in real time.
          </p>
        </div>

        {/* Visual Workflow: Horizontal on Desktop, Vertical on Mobile */}
        <div className="relative">
          {/* Subtle Horizontal Connecting Line on Large Screens */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-0.5 bg-slate-200 -translate-y-8 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="flex flex-col items-center text-center p-4 rounded-xl bg-white lg:bg-transparent border border-slate-200 lg:border-none shadow-sm lg:shadow-none"
                >
                  {/* Step Icon with Number Pill */}
                  <div className="relative mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-[#102D4F] shadow-sm transition-transform hover:scale-105">
                      <Icon className="w-6 h-6 text-[#102D4F]" />
                    </div>
                    <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-[#102D4F] text-white text-[10px] font-mono font-bold shadow-xs">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mb-1.5">{step.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
