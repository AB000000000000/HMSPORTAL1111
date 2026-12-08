import React, { useState } from 'react';
import {
  Users,
  BedDouble,
  Pill,
  FlaskConical,
  Receipt,
  LineChart,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ArrowRight,
  Shield,
  Activity,
  CalendarCheck,
  Stethoscope,
  FileText,
  FilePlus2,
  ScanLine,
  Boxes,
  Landmark,
  Users2,
  BarChart3,
  Network,
  Cross,
  HeartPulse
} from 'lucide-react';
import { MARQUEE_MODULES, ALL_NINETEEN_MODULES } from '../../config/modules';

export const ModulesSection: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  // Icon map for dynamic all 19 modules
  const iconMap: Record<string, React.ElementType> = {
    UserCheck: Users,
    CalendarCheck: CalendarCheck,
    Stethoscope: Stethoscope,
    BedDouble: BedDouble,
    FileText: FileText,
    FilePlus2: FilePlus2,
    Activity: Activity,
    Pill: Pill,
    FlaskConical: FlaskConical,
    ScanLine: ScanLine,
    Receipt: Receipt,
    ShieldCheck: Shield,
    Cross: Cross,
    HeartPulse: HeartPulse,
    Boxes: Boxes,
    Landmark: Landmark,
    Users2: Users2,
    BarChart3: BarChart3,
    Network: Network,
    Users: Users,
    LineChart: LineChart,
  };

  return (
    <section id="modules" className="py-20 md:py-28 bg-[#F5F8FA] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2">
            MODULAR CLOUD ARCHITECTURE
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#102D4F] tracking-tight">
            One Platform. Everything Connected.
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-600">
            Manage clinical, administrative and financial operations through one connected platform.
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-xs">
            <span>Proposed product capabilities for modular deployment</span>
          </div>
        </div>

        {/* Bento Grid: 6 Main Marquee Modules with Miniature Software Previews */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Patient Management */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Patient Management</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Centralised registration, digital UHID barcode, demographics & patient health timeline.
              </p>
            </div>

            {/* Mini UI Preview: UHID Card */}
            <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-bold text-slate-800">Digital Health Card</span>
                <span className="font-mono text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                  UHID: 9021-884
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#102D4F] text-white flex items-center justify-center font-bold text-xs">
                  SK
                </div>
                <div>
                  <div className="font-semibold text-slate-900">Sanjay K. Mukherjee</div>
                  <div className="text-[10px] text-slate-500">52Y · Male · Blood Grp: B+</div>
                </div>
              </div>
              <div className="text-[10px] text-slate-400 font-mono">Barcode: |||| ||| ||||| |||| ||</div>
            </div>
          </div>

          {/* Card 2: OPD & IPD Management */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                <BedDouble className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">OPD & IPD Management</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Queue management with live tokens and visual ward floor maps for inpatient admissions.
              </p>
            </div>

            {/* Mini UI Preview: Bed Status Grid */}
            <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div className="flex justify-between items-center mb-2 font-semibold text-slate-700">
                <span>Ward 2A Floor Map</span>
                <span className="text-[11px] text-emerald-700">8 / 10 Occupied</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5 text-center font-mono text-[10px]">
                <div className="p-1 rounded bg-rose-100 text-rose-800 border border-rose-200">B-01</div>
                <div className="p-1 rounded bg-rose-100 text-rose-800 border border-rose-200">B-02</div>
                <div className="p-1 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">B-03</div>
                <div className="p-1 rounded bg-rose-100 text-rose-800 border border-rose-200">B-04</div>
                <div className="p-1 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">B-05</div>
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 mt-2">
                <span>■ Occupied</span>
                <span>■ Sanitized & Ready</span>
              </div>
            </div>
          </div>

          {/* Card 3: Pharmacy Management */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
                <Pill className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Pharmacy Management</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Prescription dispensing queue, barcode inventory, batch expiry notifications, and reorders.
              </p>
            </div>

            {/* Mini UI Preview: Pharmacy Dispensing Row */}
            <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <div className="flex justify-between items-center text-slate-700 font-semibold">
                <span>Stock Reorder Alert</span>
                <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                  Threshold Reached
                </span>
              </div>
              <div className="flex justify-between items-center text-[11px] text-slate-600">
                <span>Tab. Azithromycin 500mg</span>
                <span className="font-mono font-bold text-rose-600">14 strips left</span>
              </div>
              <div className="flex justify-between items-center text-[11px] text-slate-600">
                <span>Tab. Pantoprazole 40mg</span>
                <span className="font-mono font-bold text-emerald-700">220 strips</span>
              </div>
            </div>
          </div>

          {/* Card 4: Laboratory & Diagnostics */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center mb-4">
                <FlaskConical className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Laboratory & Diagnostics</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Specimen barcode tracking, machine analyzer interfacing, and digital pathologist validation.
              </p>
            </div>

            {/* Mini UI Preview: Lab Sample */}
            <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-bold text-slate-800">Sample #LB-4819</span>
                <span className="text-[10px] text-indigo-700 font-medium">Serum (Yellow)</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-600">Complete Lipid Profile</span>
                <span className="text-emerald-700 font-semibold">✓ Verified</span>
              </div>
              <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-1 rounded-full" style={{ width: '100%' }} />
              </div>
            </div>
          </div>

          {/* Card 5: Billing & Finance */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center mb-4">
                <Receipt className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Billing & Finance</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Consolidated inpatient invoices, cashless TPA insurance desks, advance deposits, and GST bills.
              </p>
            </div>

            {/* Mini UI Preview: Inpatient Invoice Split */}
            <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div className="flex justify-between font-bold text-slate-800">
                <span>Inpatient Final Settlement</span>
                <span className="text-emerald-700">₹48,500</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>Insurance Approved (TPA)</span>
                <span className="tabular-nums">₹40,000</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>Patient Co-Pay (UPI)</span>
                <span className="tabular-nums">₹8,500</span>
              </div>
            </div>
          </div>

          {/* Card 6: Reports & Analytics */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
                <LineChart className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Reports & Analytics</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Hospital census KPIs, average length of stay (ALOS), disease morbidity stats, and revenue trends.
              </p>
            </div>

            {/* Mini UI Preview: Hospital Census */}
            <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
              <div className="flex justify-between font-bold text-slate-800">
                <span>Executive Census Today</span>
                <span className="text-emerald-700 tabular-nums">76% Bed Occupancy</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>OPD Footfall: 142 pts</span>
                <span>IPD Admissions: 38 pts</span>
              </div>
              <div className="text-[10px] text-slate-400">AWS Cloud Real-time Aggregation</div>
            </div>
          </div>
        </div>

        {/* View All Modules Expandable Button */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 transition-all shadow-sm"
          >
            <span>{expanded ? 'Collapse Modules Directory' : 'View All 19 Product Modules'}</span>
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Expanded 19 Modules Grid */}
        {expanded && (
          <div className="mt-10 pt-10 border-t border-slate-200 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="text-center mb-8">
              <h4 className="text-xl font-bold text-[#102D4F]">Complete 19-Module Catalog</h4>
              <p className="text-xs text-slate-500 mt-1">
                Proposed capabilities engineered for flexible modular activation across hospital departments.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {ALL_NINETEEN_MODULES.map((mod, idx) => {
                const Icon = iconMap[mod.iconName] || Users;
                return (
                  <div
                    key={mod.id}
                    className="p-4 rounded-xl bg-white border border-slate-200/90 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">
                          #{String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h5 className="font-bold text-sm text-slate-900 leading-snug">{mod.title}</h5>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{mod.shortDesc}</p>
                    </div>

                    <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="capitalize">{mod.category}</span>
                      <span className="text-emerald-700 font-medium">Proposed</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
