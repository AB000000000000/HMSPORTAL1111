import React from 'react';
import {
  KeyRound,
  ShieldAlert,
  Lock,
  Layers,
  FileSpreadsheet,
  DatabaseBackup,
  RefreshCw,
  EyeOff,
  Network,
  Binary,
  Cpu,
  Info
} from 'lucide-react';
import { PROPOSED_SECURITY_ITEMS, ROADMAP_INTEROPERABILITY } from '../../config/security';

export const SecuritySection: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    KeyRound: KeyRound,
    ShieldAlert: ShieldAlert,
    Lock: Lock,
    Layers: Layers,
    FileSpreadsheet: FileSpreadsheet,
    DatabaseBackup: DatabaseBackup,
    RefreshCw: RefreshCw,
    EyeOff: EyeOff,
    Network: Network,
    Binary: Binary,
    Cpu: Cpu,
  };

  return (
    <section id="security" className="py-20 md:py-28 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2">
            DATA PRIVACY & COMPLIANCE
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#102D4F] tracking-tight">
            Built Around Trust.
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-600">
            A secure foundation engineered for healthcare data sensitivity, tenant isolation, and future digital health interoperability.
          </p>
        </div>

        {/* Part 1: Proposed Security Architecture (8 items) */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <h3 className="text-xl font-bold text-[#102D4F]">Core Security Architecture</h3>
            <span className="text-xs text-slate-500">· System design and tenant controls</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROPOSED_SECURITY_ITEMS.map((item) => {
              const Icon = iconMap[item.icon] || Lock;
              return (
                <div
                  key={item.id}
                  className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-300 hover:shadow-sm transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#102D4F] mb-3.5 shadow-xs">
                      <Icon className="w-5 h-5 text-emerald-700" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1.5">{item.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="mt-4 pt-2.5 border-t border-slate-200/60 text-[10px] text-slate-500 font-medium">
                    Verified Security Design
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Interoperability Roadmap (Clearly distinguished as planned roadmap capabilities) */}
        <div className="p-6 md:p-8 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold">
                Roadmap
              </span>
              <h3 className="text-lg font-bold text-[#102D4F]">Interoperability & Ecosystem Roadmap</h3>
            </div>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-slate-400" />
              <span>Future planned milestones under active development</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROADMAP_INTEROPERABILITY.map((item) => {
              const Icon = iconMap[item.icon] || Network;
              return (
                <div key={item.id} className="p-5 rounded-xl bg-white border border-slate-200">
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                  <div className="mt-4 text-[11px] font-medium text-indigo-700">
                    Targeted Milestone
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
