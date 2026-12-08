import React from 'react';
import { CalendarCheck, MessageSquareText, Settings, Rocket } from 'lucide-react';

interface GettingStartedSectionProps {
  onOpenDemo: () => void;
}

export const GettingStartedSection: React.FC<GettingStartedSectionProps> = ({ onOpenDemo }) => {
  const steps = [
    {
      num: '01',
      title: 'Book a Personalised Demo',
      desc: 'Submit your hospital details to schedule an interactive walkthrough tailored to your clinical specialties and bed capacity.',
      icon: CalendarCheck,
    },
    {
      num: '02',
      title: 'Discuss Your Requirements',
      desc: 'Our healthcare solutions team analyzes your department workflows, doctor rosters, tariff masters, and historical record needs.',
      icon: MessageSquareText,
    },
    {
      num: '03',
      title: 'Configuration & Staff Training',
      desc: 'We configure your cloud tenant, load your tariff rate cards, and conduct role-specific training sessions for doctors, nurses, and desk staff.',
      icon: Settings,
    },
    {
      num: '04',
      title: 'Go Live & Ongoing Support',
      desc: 'Launch your paperless operations with assisted go-live support, guided handholding, and accessible technical helpdesk coordination.',
      icon: Rocket,
    },
  ];

  return (
    <section id="getting-started" className="py-20 md:py-28 bg-[#F5F8FA] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2">
            ONBOARDING JOURNEY
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#102D4F] tracking-tight">
            Getting Started Is Simple.
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-600">
            A guided transition to modernize your hospital with structured training and zero guesswork.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-[#102D4F]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xl font-extrabold text-slate-300">
                      {st.num}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">
                    {st.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
