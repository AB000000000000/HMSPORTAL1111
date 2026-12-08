import React from 'react';
import { ArrowRight, MessageSquare, Sparkles, Building2 } from 'lucide-react';

interface FinalCtaSectionProps {
  onOpenDemo: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenDemo }) => {
  return (
    <section className="py-24 md:py-32 bg-[#0B1F35] text-white relative overflow-hidden">
      {/* Subtle background ambient radial accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#102D4F]/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold tracking-widest uppercase mb-6">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>HEALTHCARE. SIMPLIFIED.</span>
        </div>

        {/* Main Headline */}
        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
          Your Hospital Deserves
          <br />
          <span className="text-emerald-400">a Simpler Way to Work.</span>
        </h2>

        {/* Supporting text */}
        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
          Discover a more connected, organised and intuitive approach to hospital management.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenDemo}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-[#0B1F35] text-base font-bold rounded-xl shadow-lg shadow-emerald-900/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Book Your Free Demo</span>
            <ArrowRight className="w-4 h-4 text-[#0B1F35]" />
          </button>

          <a
            href="#faq"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-base font-semibold rounded-xl backdrop-blur-sm transition-all"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Talk to Our Team</span>
          </a>
        </div>

        <p className="mt-6 text-xs text-slate-400 font-medium">
          Zero long-term lock-in · AWS India cloud deployment · Guided staff training
        </p>
      </div>
    </section>
  );
};
