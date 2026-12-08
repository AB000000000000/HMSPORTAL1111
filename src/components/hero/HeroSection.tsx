import React from 'react';
import { ArrowRight, ChevronRight, ShieldCheck, Sparkles, Building2 } from 'lucide-react';
import { DashboardPreview } from '../dashboard/DashboardPreview';

interface HeroSectionProps {
  onOpenDemo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemo }) => {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden bg-gradient-to-b from-[#F5F8FA] via-white to-[#F5F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Typography Hero Header */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-bold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>SMART. SECURE. SIMPLE.</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-[#102D4F]">
            Better Management.
            <br />
            <span className="text-[#047857]">Better Patient Care.</span>
          </h1>

          {/* Supporting Text */}
          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            One intelligent hospital management platform designed to simplify patient care, clinical workflows and hospital administration.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onOpenDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-semibold text-white bg-[#102D4F] rounded-xl hover:bg-[#0B1F35] shadow-lg shadow-slate-900/15 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Book a Free Demo</span>
              <ArrowRight className="w-4 h-4 text-emerald-400" />
            </button>

            <a
              href="#showcase"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 hover:border-slate-400 shadow-sm transition-all"
            >
              <span>Explore the Platform</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </a>
          </div>

          {/* Supporting line */}
          <p className="mt-5 text-xs sm:text-sm text-slate-500 font-medium">
            Designed for clinics, nursing homes and hospitals of every size.
          </p>
        </div>

        {/* Centerpiece: High-Fidelity Dashboard Preview */}
        <div className="mt-14 md:mt-20">
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
};
