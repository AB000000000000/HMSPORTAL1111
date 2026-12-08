import React, { useState } from 'react';
import { Calculator, Check, ArrowRight, HelpCircle, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { STANDARD_PLANS, ENTERPRISE_PLAN, PRICING_CONFIG, formatINR } from '../../config/pricing';
import { FacilityType, BillingCycle } from '../../types';

interface PricingCalculatorProps {
  onSelectPlan: (planId: string) => void;
}

export const PricingCalculator: React.FC<PricingCalculatorProps> = ({ onSelectPlan }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [facilityType, setFacilityType] = useState<FacilityType>('small_hospital');
  const [beds, setBeds] = useState<number>(20);
  const [staff, setStaff] = useState<number>(20);
  const [locations, setLocations] = useState<number>(1);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annually');
  const [needsIcu, setNeedsIcu] = useState<boolean>(false);
  const [needsTpa, setNeedsTpa] = useState<boolean>(true);
  const [needsLab, setNeedsLab] = useState<boolean>(true);

  // Logic to determine recommended plan
  let recommendedPlanId = 'clinic';
  let isCustomEnterprise = false;

  if (locations > 1 || beds > 100 || staff > 100) {
    isCustomEnterprise = true;
    recommendedPlanId = 'enterprise';
  } else if (needsIcu || beds > 30 || staff > 30) {
    recommendedPlanId = 'professional';
  } else if (needsTpa || beds > 15 || staff > 15) {
    recommendedPlanId = 'essential';
  } else if (beds > 0 || needsLab) {
    recommendedPlanId = 'starter';
  } else {
    recommendedPlanId = 'clinic';
  }

  const selectedPlanObj = STANDARD_PLANS.find((p) => p.id === recommendedPlanId);

  // Financial calculations
  const isAnnual = billingCycle === 'annually';
  const monthlyRate = selectedPlanObj
    ? isAnnual
      ? selectedPlanObj.annualMonthlyEquivalent
      : selectedPlanObj.monthlyPrice
    : 0;
  const annualSubscription = selectedPlanObj ? monthlyRate * 12 : 0;
  const setupFee = selectedPlanObj
    ? typeof selectedPlanObj.setupFeeStarting === 'number'
      ? selectedPlanObj.setupFeeStarting
      : 0
    : 0;

  // 18% GST calculation
  const gstRate = PRICING_CONFIG.gstRate;
  const estimatedFirstYearSubtotal = annualSubscription + setupFee;
  const estimatedGst = estimatedFirstYearSubtotal * gstRate;
  const estimatedFirstYearTotal = estimatedFirstYearSubtotal + estimatedGst;

  // Annual savings vs monthly
  const annualSavings = selectedPlanObj
    ? (selectedPlanObj.monthlyPrice * 12) - (selectedPlanObj.annualMonthlyEquivalent * 12)
    : 0;

  return (
    <div id="calculator" className="mt-16 rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden">
      {/* Header bar / Toggle */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="p-6 md:p-8 bg-slate-50/70 border-b border-slate-200 cursor-pointer flex items-center justify-between hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#102D4F]">
              Find the Right Plan for Your Hospital
            </h3>
            <p className="text-xs md:text-sm text-slate-500 mt-0.5">
              Interactive Plan Calculator & First-Year Budget Estimator
            </p>
          </div>
        </div>

        <button className="flex items-center gap-1.5 text-xs font-semibold text-[#102D4F] px-4 py-2 bg-white border border-slate-200 rounded-lg shadow-2xs">
          <span>{isOpen ? 'Close Calculator' : 'Configure Facility Needs'}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {isOpen && (
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-200">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Facility Type */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Healthcare Facility Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {[
                  { id: 'clinic', label: 'Consulting Clinic' },
                  { id: 'nursing_home', label: 'Nursing Home' },
                  { id: 'small_hospital', label: 'Small Hospital' },
                  { id: 'medium_hospital', label: 'Mid-sized Hospital' },
                  { id: 'multi_speciality', label: 'Multi-Speciality' },
                  { id: 'hospital_chain', label: 'Hospital Chain' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setFacilityType(item.id as FacilityType);
                      if (item.id === 'clinic') {
                        setBeds(0);
                        setStaff(4);
                        setLocations(1);
                      } else if (item.id === 'nursing_home') {
                        setBeds(12);
                        setStaff(12);
                        setLocations(1);
                      } else if (item.id === 'small_hospital') {
                        setBeds(25);
                        setStaff(20);
                        setLocations(1);
                      } else if (item.id === 'multi_speciality') {
                        setBeds(60);
                        setStaff(50);
                        setLocations(1);
                      } else if (item.id === 'hospital_chain') {
                        setBeds(120);
                        setStaff(120);
                        setLocations(3);
                      }
                    }}
                    className={`py-2 px-3 rounded-lg border text-left font-medium transition-all ${
                      facilityType === item.id
                        ? 'border-[#102D4F] bg-[#102D4F] text-white shadow-xs'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Beds & Staff Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-1.5">
                  <span>Inpatient Beds</span>
                  <span className="font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-sm">
                    {beds === 0 ? 'OPD Only' : `${beds} Beds`}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="120"
                  step="5"
                  value={beds}
                  onChange={(e) => setBeds(Number(e.target.value))}
                  className="w-full accent-[#102D4F]"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>0 (OPD)</span>
                  <span>15</span>
                  <span>30</span>
                  <span>100</span>
                  <span>120+</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-1.5">
                  <span>Staff & Doctor Accounts</span>
                  <span className="font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-sm">
                    {staff} Accounts
                  </span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="120"
                  step="5"
                  value={staff}
                  onChange={(e) => setStaff(Number(e.target.value))}
                  className="w-full accent-[#102D4F]"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>3 (Clinic)</span>
                  <span>15</span>
                  <span>30</span>
                  <span>100</span>
                  <span>120+</span>
                </div>
              </div>
            </div>

            {/* Specific Clinical Requirements & Locations */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Specialized Modules & Locations
              </label>
              <div className="flex flex-wrap gap-3 text-xs">
                <label className="inline-flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 bg-white cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={needsLab}
                    onChange={(e) => setNeedsLab(e.target.checked)}
                    className="accent-[#102D4F] rounded"
                  />
                  <span>Laboratory & Barcode Requisitions</span>
                </label>

                <label className="inline-flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 bg-white cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={needsTpa}
                    onChange={(e) => setNeedsTpa(e.target.checked)}
                    className="accent-[#102D4F] rounded"
                  />
                  <span>Insurance & TPA Cashless Desk</span>
                </label>

                <label className="inline-flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 bg-white cursor-pointer hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={needsIcu}
                    onChange={(e) => setNeedsIcu(e.target.checked)}
                    className="accent-[#102D4F] rounded"
                  />
                  <span>Intensive Care Unit (ICU) Modules</span>
                </label>
              </div>
            </div>

            {/* Billing Cycle Choice */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Billing Cadence Preference
              </label>
              <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setBillingCycle('annually')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    billingCycle === 'annually'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Annually (Save ~17%)
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    billingCycle === 'monthly'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Monthly Billing
                </button>
              </div>
            </div>
          </div>

          {/* Results Summary Box (5 cols) */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            {isCustomEnterprise ? (
              <div className="space-y-4">
                <div className="inline-block px-2.5 py-1 bg-[#0B1F35] text-white rounded text-xs font-mono font-bold">
                  {ENTERPRISE_PLAN.name}
                </div>
                <h4 className="text-xl font-extrabold text-[#102D4F]">
                  Request a Custom Quote
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Your requirements ({beds > 100 ? `${beds} beds` : ''}{locations > 1 ? `across ${locations} facilities` : ''}) exceed our standard tier parameters. Our enterprise team will prepare a tailored multi-branch proposal.
                </p>
                <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs space-y-1.5">
                  <div className="font-semibold text-slate-800">Included in Custom Deployment:</div>
                  <div className="text-slate-600">✓ Dedicated AWS Database Isolation</div>
                  <div className="text-slate-600">✓ Centralized Multi-Branch Analytics</div>
                  <div className="text-slate-600">✓ Tailored Onsite Staff Rollout</div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectPlan('enterprise')}
                  className="w-full mt-4 py-3 bg-[#102D4F] text-white text-xs font-bold rounded-xl hover:bg-[#0B1F35] transition-colors"
                >
                  Connect with Enterprise Sales
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Recommended Plan
                  </span>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                    {selectedPlanObj?.name}
                  </span>
                </div>

                <div className="mt-4">
                  <div className="text-2xl font-black text-slate-900 tabular-nums">
                    {formatINR(monthlyRate)}
                    <span className="text-xs font-normal text-slate-500"> / month</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {isAnnual ? `Billed annually at ${formatINR(annualSubscription)}/yr` : 'Billed monthly'}
                  </div>
                </div>

                {/* Breakdown List */}
                <div className="mt-5 space-y-2 text-xs border-t border-slate-200 pt-3">
                  <div className="flex justify-between text-slate-600">
                    <span>Annual Subscription Cost</span>
                    <span className="font-semibold text-slate-900 tabular-nums">{formatINR(annualSubscription)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Minimum Setup Charges</span>
                    <span className="font-semibold text-slate-900 tabular-nums">
                      {setupFee === 0 ? 'Free' : formatINR(setupFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Estimated GST (18%)</span>
                    <span className="font-semibold text-slate-900 tabular-nums">{formatINR(estimatedGst)}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-bold text-slate-900">
                    <span>Estimated First-Year Cost</span>
                    <span className="text-emerald-700 tabular-nums">{formatINR(estimatedFirstYearTotal)}</span>
                  </div>

                  {isAnnual && annualSavings > 0 && (
                    <div className="mt-2 p-2 bg-emerald-50 rounded text-[11px] text-emerald-800 font-medium text-center">
                      Annual billing saves {formatINR(annualSavings)}/year compared to monthly payments.
                    </div>
                  )}
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(recommendedPlanId)}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-[#102D4F] text-white text-xs font-bold rounded-xl hover:bg-[#0B1F35] shadow-sm transition-all"
                  >
                    <span>Proceed with {selectedPlanObj?.name}</span>
                    <ArrowRight className="w-4 h-4 text-emerald-400" />
                  </button>
                  <p className="text-[10px] text-slate-400 text-center mt-2">
                    Calculation is an indicative estimate. Subject to final clinical facility verification.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
