import React, { useState } from 'react';
import {
  Users,
  BedDouble,
  Receipt,
  Clock,
  ChevronRight,
  TrendingUp,
  Activity,
  Calendar,
  Search,
  Plus,
  Stethoscope,
  Pill,
  FlaskConical,
  FileText,
  SlidersHorizontal,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const DashboardPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'opd' | 'ipd'>('all');
  const [selectedQueueDoctor, setSelectedQueueDoctor] = useState('All Doctors');

  // Realistic synthetic demonstration data
  const queuePatients = [
    { token: 'T-108', uhid: 'CURA-8921', name: 'Rajesh Sharma', age: '48M', doctor: 'Dr. A. Verma', dept: 'Cardiology', wait: '8 min', status: 'In Consultation', color: 'emerald' },
    { token: 'T-109', uhid: 'CURA-8922', name: 'Priya Sundaram', age: '34F', doctor: 'Dr. S. Nair', dept: 'General Medicine', wait: '14 min', status: 'Vitals Recorded', color: 'blue' },
    { token: 'T-110', uhid: 'CURA-8923', name: 'Anil Sengupta', age: '62M', doctor: 'Dr. K. Patel', dept: 'Orthopaedics', wait: '21 min', status: 'Waiting', color: 'slate' },
    { token: 'T-111', uhid: 'CURA-8924', name: 'Meenakshi Iyer', age: '29F', doctor: 'Dr. A. Verma', dept: 'Cardiology', wait: '28 min', status: 'Waiting', color: 'slate' },
  ];

  const recentActivities = [
    { time: '10:42 AM', title: 'Admitted to ICU Bed #03', desc: 'Patient UHID-8840 · Cardiac monitoring', icon: BedDouble, color: 'text-rose-600 bg-rose-50' },
    { time: '10:38 AM', title: 'CBC & Lipid Report Released', desc: 'Sample #LB-4091 verified by Dr. Bose', icon: FlaskConical, color: 'text-indigo-600 bg-indigo-50' },
    { time: '10:25 AM', title: 'IPD Discharge Invoice Settled', desc: 'UHID-8794 · ₹42,850 via TPA Cashless', icon: Receipt, color: 'text-emerald-600 bg-emerald-50' },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Outer macOS / Browser Frame */}
      <div className="rounded-2xl border border-slate-200/90 bg-white shadow-2xl shadow-slate-900/10 overflow-hidden">
        {/* Browser Frame Top Chrome */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200/80">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-400" />
            <div className="w-3 h-3 rounded-full bg-amber-400" />
            <div className="w-3 h-3 rounded-full bg-emerald-400" />
            <div className="hidden sm:flex items-center gap-2 ml-4 px-3 py-1 bg-white border border-slate-200 rounded-md text-xs text-slate-500 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>app.hmscura.in/portal/demo-facility</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="font-semibold text-slate-800">Cura Memorial Hospital</span>
            <span className="hidden md:inline text-slate-400">·</span>
            <span className="hidden md:inline text-slate-500">Facility ID: IN-DL-0418</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
              Live Preview
            </span>
          </div>
        </div>

        {/* Dashboard Workspace */}
        <div className="flex min-h-[580px] bg-slate-50/50">
          {/* Compact Left Navigation Bar */}
          <div className="hidden lg:flex flex-col w-52 bg-[#102D4F] text-slate-300 p-4 justify-between shrink-0">
            <div className="space-y-6">
              <div className="flex items-center gap-2 px-2 text-white">
                <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center font-bold text-white text-sm">
                  C
                </div>
                <div>
                  <div className="text-sm font-bold tracking-tight">HMS CURA</div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Cloud HMIS</div>
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white/10 text-white font-medium text-left">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span>Overview</span>
                </button>
                <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-white/5 text-slate-300 text-left transition-colors">
                  <Users className="w-4 h-4 text-slate-400" />
                  <span>OPD Queue</span>
                </button>
                <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-white/5 text-slate-300 text-left transition-colors">
                  <BedDouble className="w-4 h-4 text-slate-400" />
                  <span>IPD & Beds</span>
                </button>
                <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-white/5 text-slate-300 text-left transition-colors">
                  <Pill className="w-4 h-4 text-slate-400" />
                  <span>Pharmacy</span>
                </button>
                <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-white/5 text-slate-300 text-left transition-colors">
                  <FlaskConical className="w-4 h-4 text-slate-400" />
                  <span>Laboratory</span>
                </button>
                <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-white/5 text-slate-300 text-left transition-colors">
                  <Receipt className="w-4 h-4 text-slate-400" />
                  <span>Billing Desk</span>
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 text-[11px] text-slate-400">
              <div>Logged in: Senior Admin</div>
              <div className="text-emerald-400 font-mono text-[10px] mt-0.5">AWS India (Mumbai)</div>
            </div>
          </div>

          {/* Main Dashboard Canvas */}
          <div className="flex-1 p-4 md:p-6 space-y-6 overflow-hidden">
            {/* Top Operational Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">Clinical & Operations Overview</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Shift: General Morning (08:00 - 16:00) · Real-time census and department activities
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-600 shadow-sm">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Today, 10:45 AM</span>
                </div>
                <button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#102D4F] text-white text-xs font-semibold rounded-lg shadow-sm hover:bg-[#0B1F35] transition-colors">
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Patient</span>
                </button>
              </div>
            </div>

            {/* Metric KPI Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Today's OPD</span>
                  <span className="text-emerald-700 font-semibold flex items-center text-[11px]">
                    <TrendingUp className="w-3 h-3 mr-0.5" /> +12%
                  </span>
                </div>
                <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">142</div>
                <div className="text-[11px] text-slate-500 mt-1">108 completed · 34 queue</div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Current Admissions</span>
                  <span className="text-slate-600 font-medium text-[11px]">76% Occupied</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">38</div>
                <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2 overflow-hidden">
                  <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '76%' }} />
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Available Beds</span>
                  <span className="text-emerald-700 font-medium text-[11px]">Ready</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">12 <span className="text-xs font-normal text-slate-500">/ 50 total</span></div>
                <div className="text-[11px] text-slate-500 mt-1">3 ICU · 5 Gen · 4 Deluxe</div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Revenue Today</span>
                  <span className="text-slate-600 font-medium text-[11px]">Gross POS</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">₹3,48,200</div>
                <div className="text-[11px] text-slate-500 mt-1">OPD ₹82k · IPD ₹1.5L · Meds ₹1.1L</div>
              </div>
            </div>

            {/* Split Content: OPD Queue & Real-time Feeds */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Queue Table (7 cols) */}
              <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200/80 p-4 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-emerald-600" />
                      <h4 className="text-sm font-bold text-slate-900">Live Consultation Queue</h4>
                    </div>
                    <span className="text-xs text-slate-500">Average wait: 16 mins</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-100 text-slate-400 font-medium">
                          <th className="pb-2">Token</th>
                          <th className="pb-2">Patient</th>
                          <th className="pb-2">Doctor / Dept</th>
                          <th className="pb-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {queuePatients.map((pt) => (
                          <tr key={pt.token} className="hover:bg-slate-50/70 transition-colors">
                            <td className="py-2.5 font-mono font-semibold text-slate-800">{pt.token}</td>
                            <td className="py-2.5">
                              <div className="font-medium text-slate-900">{pt.name}</div>
                              <div className="text-[11px] text-slate-500">{pt.uhid} · {pt.age}</div>
                            </td>
                            <td className="py-2.5">
                              <div className="text-slate-800">{pt.doctor}</div>
                              <div className="text-[11px] text-slate-500">{pt.dept}</div>
                            </td>
                            <td className="py-2.5">
                              <span
                                className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium ${
                                  pt.color === 'emerald'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : pt.color === 'blue'
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {pt.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Showing 4 active tokens out of 34</span>
                  <span className="text-emerald-700 font-medium cursor-pointer hover:underline">
                    View Complete Queue →
                  </span>
                </div>
              </div>

              {/* Department Census & Activity Feed (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                {/* Department Activity */}
                <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-sm">
                  <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center justify-between">
                    <span>Department Activity</span>
                    <span className="text-xs font-normal text-slate-500">Visits today</span>
                  </h4>
                  <div className="space-y-2 text-xs">
                    <div>
                      <div className="flex justify-between text-slate-700 mb-1">
                        <span>General Medicine</span>
                        <span className="font-semibold tabular-nums">54 patients</span>
                      </div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#102D4F] h-1.5 rounded-full" style={{ width: '65%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-slate-700 mb-1">
                        <span>Cardiology</span>
                        <span className="font-semibold tabular-nums">32 patients</span>
                      </div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '45%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-slate-700 mb-1">
                        <span>Orthopaedics</span>
                        <span className="font-semibold tabular-nums">28 patients</span>
                      </div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '38%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Clinical Events */}
                <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-sm">
                  <h4 className="text-sm font-bold text-slate-900 mb-2">Recent Clinical Events</h4>
                  <div className="space-y-2.5">
                    {recentActivities.map((act, i) => {
                      const Icon = act.icon;
                      return (
                        <div key={i} className="flex items-start gap-2.5 text-xs">
                          <div className={`p-1.5 rounded-lg shrink-0 ${act.color}`}>
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-medium text-slate-900 truncate">{act.title}</div>
                            <div className="text-[11px] text-slate-500 truncate">{act.desc}</div>
                          </div>
                          <span className="text-[10px] text-slate-400 shrink-0 font-mono">{act.time}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preview Frame Footer Disclaimer */}
        <div className="px-6 py-2.5 bg-slate-100/80 border-t border-slate-200 text-center text-xs text-slate-500">
          Illustrative product preview with demonstration data. Real HMS CURA interface dynamically scales across Clinics, Nursing Homes, and Multi-speciality Hospitals.
        </div>
      </div>
    </div>
  );
};
