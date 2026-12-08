import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Info,
  ArrowRight,
  ShieldAlert,
  Building2,
  Sparkles,
  Layers,
  HelpCircle
} from 'lucide-react';
import {
  STANDARD_PLANS,
  ENTERPRISE_PLAN,
  CHARGEABLE_SERVICES,
  COMPARISON_DATA,
  PRICING_CONFIG,
  formatINR
} from '../../config/pricing';
import { PricingCalculator } from './PricingCalculator';
import { BillingCycle } from '../../types';

interface PricingSectionProps {
  onOpenDemo: (planId?: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenDemo }) => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>(PRICING_CONFIG.defaultBillingCycle);
  const [comparisonOpen, setComparisonOpen] = useState(false);

  const isAnnual = billingCycle === 'annually';

  return (
    <section id="pricing" className="py-20 md:py-28 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2">
            SUBSCRIPTION PLANS
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#102D4F] tracking-tight">
            Powerful Healthcare Software.
            <br />
            Fair Pricing.
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-600">
            Simple and transparent subscription plans designed for healthcare organisations of every size.
          </p>

          {/* Pricing Approval Disclaimer */}
          <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200/80 rounded-full text-xs text-amber-800">
            <Info className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Indicative subscription rates subject to facility onboarding scope. All prices exclude 18% GST.</span>
          </div>

          {/* Monthly / Annual Billing Toggle */}
          <div className="mt-8 flex items-center justify-center">
            <div className="relative inline-flex p-1.5 bg-slate-100 rounded-2xl border border-slate-200">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly Billing
              </button>

              <button
                type="button"
                onClick={() => setBillingCycle('annually')}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  billingCycle === 'annually'
                    ? 'bg-[#102D4F] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Annual Billing</span>
                <span className="text-[10px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded bg-emerald-500 text-white">
                  Save ~17%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 4 Standard Pricing Cards in a Single Row on Wide Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {STANDARD_PLANS.map((plan) => {
            const displayPrice = isAnnual ? plan.annualMonthlyEquivalent : plan.monthlyPrice;
            const annualCost = plan.annualTotalPayment;

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 ${
                  plan.highlightBorder
                    ? 'bg-white border-2 border-emerald-500 shadow-xl shadow-emerald-900/5 ring-4 ring-emerald-50'
                    : 'bg-white border border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Popular / Ideal Badge */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-emerald-600 text-white text-[11px] font-bold rounded-full shadow-xs tracking-wide uppercase">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                  </div>

                  <p className="text-xs text-slate-500 mb-4 min-h-[32px] leading-snug">
                    {plan.tagline}
                  </p>

                  {/* Price display */}
                  <div className="pb-5 border-b border-slate-100">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-extrabold text-[#102D4F] tracking-tight tabular-nums">
                        {formatINR(displayPrice)}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">/ month</span>
                    </div>

                    <div className="text-xs text-slate-500 mt-1 min-h-[18px]">
                      {isAnnual ? (
                        <span>Billed annually ({formatINR(annualCost)}/yr)</span>
                      ) : (
                        <span>Billed monthly</span>
                      )}
                    </div>

                    <div className="text-[11px] text-emerald-800 font-medium mt-2 bg-slate-50 px-2 py-1 rounded">
                      {plan.setupDescription}
                    </div>
                  </div>

                  {/* Capacity strip */}
                  <div className="py-3 border-b border-slate-100 text-xs text-slate-700 flex justify-between">
                    <span>Capacity</span>
                    <span className="font-semibold text-slate-900">
                      {typeof plan.capacityBeds === 'number' ? `${plan.capacityBeds} Beds` : plan.capacityBeds} · {plan.capacityStaffAccounts} Staff
                    </span>
                  </div>

                  {/* Features list */}
                  <div className="mt-5 space-y-2.5">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Proposed Capabilities
                    </p>
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-600">
                        <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="mt-8 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onOpenDemo(plan.id)}
                    className={`w-full py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      plan.highlightBorder
                        ? 'bg-[#102D4F] text-white hover:bg-[#0B1F35] shadow-md shadow-slate-900/10'
                        : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CURA ENTERPRISE: Full-width Deep Navy Card Below */}
        <div className="mt-10 rounded-2xl bg-[#0B1F35] text-white p-8 md:p-10 border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{ENTERPRISE_PLAN.name}</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                For Hospitals Above 100 Beds & Healthcare Chains
              </h3>

              <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                Tailored cloud architecture designed for multi-location hospital chains, tertiary care institutes, and high-volume specialty networks requiring custom integrations.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 pt-2">
                {ENTERPRISE_PLAN.features.slice(0, 4).map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-start lg:items-end justify-center">
              <div className="text-xs uppercase tracking-wider text-slate-400 mb-1">Commercial Terms</div>
              <div className="text-2xl font-bold text-white mb-4">Custom Quotation</div>
              <button
                type="button"
                onClick={() => onOpenDemo('enterprise')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-[#0B1F35] text-sm font-bold rounded-xl transition-all shadow-md"
              >
                <span>{ENTERPRISE_PLAN.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Separately Chargeable Services Concise Note */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Separately Chargeable Optional Services
          </h4>
          <p className="text-xs text-slate-500 mb-4">
            The following specialized services are available upon request and scoped separately based on hospital requirements:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 text-xs">
            {CHARGEABLE_SERVICES.map((srv, idx) => (
              <div key={idx} className="p-3 bg-white rounded-lg border border-slate-200/80">
                <span className="font-bold text-slate-900 block">{srv.name}</span>
                <span className="text-[11px] text-slate-500 mt-0.5 block leading-tight">{srv.description}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Expandable Feature Comparison Table Toggle */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setComparisonOpen(!comparisonOpen)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs sm:text-sm font-semibold hover:bg-slate-50 transition-colors shadow-2xs"
          >
            <span>{comparisonOpen ? 'Hide Full Plan Comparison Matrix' : 'Compare All Plan Features in Detail'}</span>
            {comparisonOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Feature Comparison Table */}
        {comparisonOpen && (
          <div className="mt-10 overflow-x-auto border border-slate-200 rounded-2xl bg-white shadow-sm animate-in fade-in duration-200">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-900">
                  <th className="p-4 font-bold text-sm w-1/4">Features & Capabilities</th>
                  <th className="p-4 font-bold text-slate-800">Clinic</th>
                  <th className="p-4 font-bold text-slate-800">Starter</th>
                  <th className="p-4 font-bold text-emerald-800 bg-emerald-50/50">Essential</th>
                  <th className="p-4 font-bold text-slate-800">Professional</th>
                  <th className="p-4 font-bold text-slate-800">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARISON_DATA.map((cat, cIdx) => (
                  <React.Fragment key={cIdx}>
                    <tr className="bg-slate-100/60 font-bold text-slate-700">
                      <td colSpan={6} className="px-4 py-2 text-[11px] uppercase tracking-wider">
                        {cat.category}
                      </td>
                    </tr>
                    {cat.features.map((feat, fIdx) => (
                      <tr key={fIdx} className="hover:bg-slate-50/70">
                        <td className="p-3.5 font-medium text-slate-900">{feat.name}</td>
                        <td className="p-3.5 text-slate-600">
                          {typeof feat.clinic === 'boolean' ? (
                            feat.clinic ? <Check className="w-4 h-4 text-emerald-600" /> : <span className="text-slate-300">—</span>
                          ) : (
                            feat.clinic
                          )}
                        </td>
                        <td className="p-3.5 text-slate-600">
                          {typeof feat.starter === 'boolean' ? (
                            feat.starter ? <Check className="w-4 h-4 text-emerald-600" /> : <span className="text-slate-300">—</span>
                          ) : (
                            feat.starter
                          )}
                        </td>
                        <td className="p-3.5 font-semibold text-slate-900 bg-emerald-50/30">
                          {typeof feat.essential === 'boolean' ? (
                            feat.essential ? <Check className="w-4 h-4 text-emerald-600" /> : <span className="text-slate-300">—</span>
                          ) : (
                            feat.essential
                          )}
                        </td>
                        <td className="p-3.5 text-slate-600">
                          {typeof feat.professional === 'boolean' ? (
                            feat.professional ? <Check className="w-4 h-4 text-emerald-600" /> : <span className="text-slate-300">—</span>
                          ) : (
                            feat.professional
                          )}
                        </td>
                        <td className="p-3.5 text-slate-600">
                          {typeof feat.enterprise === 'boolean' ? (
                            feat.enterprise ? <Check className="w-4 h-4 text-emerald-600" /> : <span className="text-slate-300">—</span>
                          ) : (
                            feat.enterprise
                          )}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Section 10: Interactive Pricing Calculator */}
        <PricingCalculator onSelectPlan={(planId) => onOpenDemo(planId)} />
      </div>
    </section>
  );
};
