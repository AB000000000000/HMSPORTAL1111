import React, { useState } from 'react';
import {
  Users,
  Stethoscope,
  Activity,
  Pill,
  FlaskConical,
  BarChart3,
  Calendar,
  CheckCircle2,
  Clock,
  Plus,
  Search,
  FileText,
  AlertTriangle,
  Receipt,
  BedDouble,
  Printer,
  ChevronRight,
  ShieldCheck,
  Check
} from 'lucide-react';

type RoleTab = 'reception' | 'doctor' | 'nursing' | 'pharmacy' | 'laboratory' | 'administration';

export const ProductShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<RoleTab>('doctor');

  // Interactive mock state for doctor prescription and nursing tasks
  const [rxSigned, setRxSigned] = useState(false);
  const [completedTasks, setCompletedTasks] = useState<number[]>([1]);

  const toggleTask = (id: number) => {
    if (completedTasks.includes(id)) {
      setCompletedTasks(completedTasks.filter((t) => t !== id));
    } else {
      setCompletedTasks([...completedTasks, id]);
    }
  };

  const tabs: { id: RoleTab; label: string; icon: React.ElementType; sub: string }[] = [
    { id: 'reception', label: 'Reception & OPD', icon: Users, sub: 'Registration, Tokens & Billing' },
    { id: 'doctor', label: 'Doctor EMR', icon: Stethoscope, sub: 'Consultation & Rx' },
    { id: 'nursing', label: 'Nursing Station', icon: Activity, sub: 'Bed Status & Vitals Charting' },
    { id: 'pharmacy', label: 'Pharmacy', icon: Pill, sub: 'Dispensing & Stock Expiry' },
    { id: 'laboratory', label: 'Diagnostics Lab', icon: FlaskConical, sub: 'Sample Barcodes & Reports' },
    { id: 'administration', label: 'Administration', icon: BarChart3, sub: 'Hospital KPIs & Revenue' },
  ];

  return (
    <section id="showcase" className="py-20 md:py-28 bg-[#F5F8FA] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-bold tracking-widest text-emerald-700 uppercase mb-2">
            ROLE-BASED WORKFLOWS
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#102D4F] tracking-tight">
            Powerful Software. Simple Workflows.
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-600">
            Designed around the everyday needs of healthcare professionals. Switch between roles to preview how HMS CURA coordinates hospital operations.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 gap-2 no-scrollbar">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition-all border ${
                  isActive
                    ? 'bg-[#102D4F] text-white border-[#102D4F] shadow-md shadow-slate-900/10'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                <div className="text-left">
                  <div>{tab.label}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Interactive Role View Surface */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 overflow-hidden">
          {/* Header of Active Role Surface */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 bg-slate-50/80 border-b border-slate-200 gap-2">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {tabs.find((t) => t.id === activeTab)?.label} Module
                </h3>
                <p className="text-xs text-slate-500">
                  {tabs.find((t) => t.id === activeTab)?.sub} · Illustrative interactive demonstration
                </p>
              </div>
            </div>

            <div className="text-xs text-slate-500 flex items-center gap-2">
              <span className="font-mono bg-white px-2.5 py-1 rounded border border-slate-200 text-slate-600">
                Shift: Dr. Anil Gupta (OPD-2)
              </span>
            </div>
          </div>

          {/* Interactive Screen Contents by Role */}
          <div className="p-4 sm:p-6 md:p-8 min-h-[460px]">
            {/* 1. RECEPTION TAB */}
            {activeTab === 'reception' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-3 justify-between items-start sm:items-center">
                  <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search patient by UHID, Mobile, or Name..."
                      defaultValue="9823019283"
                      className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#102D4F] text-white text-xs font-semibold rounded-lg hover:bg-[#0B1F35] transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                      <span>New Patient Registration (UHID)</span>
                    </button>
                    <button className="px-3.5 py-2 border border-slate-200 text-slate-700 text-xs font-medium rounded-lg hover:bg-slate-50">
                      Issue OP Token
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left: Live Desk Queue */}
                  <div className="lg:col-span-8 border border-slate-200 rounded-xl overflow-hidden">
                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-800">Today's Appointment & Token Queue</span>
                      <span className="text-slate-500">28 Patients Registered Today</span>
                    </div>

                    <div className="divide-y divide-slate-100 text-xs">
                      {[
                        { token: 'T-042', uhid: 'CURA-9012', name: 'Sunita Rao', doctor: 'Dr. K. Sharma (Cardio)', fee: '₹600 Paid (UPI)', status: 'Vitals Recorded' },
                        { token: 'T-043', uhid: 'CURA-9013', name: 'Manish Chawla', doctor: 'Dr. V. Menon (Ortho)', fee: '₹500 Paid (Cash)', status: 'Waiting in Lobby' },
                        { token: 'T-044', uhid: 'CURA-9014', name: 'Aakash Verma', doctor: 'Dr. S. Roy (Pedia)', fee: '₹500 Pending', status: 'At Billing Counter' },
                        { token: 'T-045', uhid: 'CURA-9015', name: 'Farhan Akhtar', doctor: 'Dr. K. Sharma (Cardio)', fee: '₹600 Paid (Card)', status: 'Appointment Booked' },
                      ].map((item, idx) => (
                        <div key={idx} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50">
                          <div className="flex items-center gap-3">
                            <span className="font-mono font-bold text-sm text-[#102D4F] bg-slate-100 px-2 py-1 rounded">
                              {item.token}
                            </span>
                            <div>
                              <div className="font-semibold text-slate-900">{item.name}</div>
                              <div className="text-[11px] text-slate-500">{item.uhid} · {item.doctor}</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-[11px] text-slate-600 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
                              {item.fee}
                            </span>
                            <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                              {item.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Quick Billing Receipt Preview */}
                  <div className="lg:col-span-4 border border-slate-200 rounded-xl p-4 bg-slate-50/50">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Quick OP Invoice</h4>
                      <span className="text-[11px] text-emerald-700 font-medium">Receipt #RCP-9012</span>
                    </div>

                    <div className="mt-3 space-y-2 text-xs">
                      <div className="flex justify-between text-slate-600">
                        <span>Patient Name</span>
                        <span className="font-semibold text-slate-900">Sunita Rao (38F)</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>UHID</span>
                        <span className="font-mono text-slate-800">CURA-9012</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Doctor Consultation</span>
                        <span className="tabular-nums font-medium text-slate-900">₹500.00</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Registration Fee</span>
                        <span className="tabular-nums font-medium text-slate-900">₹100.00</span>
                      </div>
                      <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-slate-900 text-sm">
                        <span>Total Paid</span>
                        <span className="text-emerald-700 tabular-nums">₹600.00</span>
                      </div>
                    </div>

                    <button className="w-full mt-4 flex items-center justify-center gap-1.5 py-2 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors">
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print Thermal Token Receipt</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 2. DOCTOR TAB */}
            {activeTab === 'doctor' && (
              <div className="space-y-6">
                {/* Active Patient Strip */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#102D4F] text-white flex items-center justify-center font-bold text-sm">
                      RG
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 text-base">Ramesh Gupta</h4>
                        <span className="text-xs text-slate-500">(45Y / Male)</span>
                        <span className="text-[11px] font-mono bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-700">
                          UHID-7812
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Known Hypertensive (3 yrs) · No known drug allergies (NKDA)
                      </p>
                    </div>
                  </div>

                  {/* Vitals Summary Strip */}
                  <div className="flex items-center gap-4 text-xs bg-white p-2.5 rounded-lg border border-slate-200">
                    <div>
                      <div className="text-[10px] text-slate-400">Blood Pressure</div>
                      <div className="font-semibold text-slate-900 tabular-nums">128/84 mmHg</div>
                    </div>
                    <div className="h-6 w-px bg-slate-200" />
                    <div>
                      <div className="text-[10px] text-slate-400">Pulse</div>
                      <div className="font-semibold text-slate-900 tabular-nums">76 bpm</div>
                    </div>
                    <div className="h-6 w-px bg-slate-200" />
                    <div>
                      <div className="text-[10px] text-slate-400">SpO2</div>
                      <div className="font-semibold text-emerald-700 tabular-nums">98%</div>
                    </div>
                    <div className="h-6 w-px bg-slate-200" />
                    <div>
                      <div className="text-[10px] text-slate-400">Weight</div>
                      <div className="font-semibold text-slate-900 tabular-nums">74.5 kg</div>
                    </div>
                  </div>
                </div>

                {/* Consultation & Digital Prescription Builder */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left: Clinical Notes */}
                  <div className="lg:col-span-5 space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Chief Complaints & Clinical Presentation
                      </label>
                      <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 space-y-1">
                        <p>• Mild headache in occipital region since 3 days.</p>
                        <p>• Routine hypertension follow-up. Medication compliance reported good.</p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Provisional Diagnosis
                      </label>
                      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800">
                        Essential Hypertension (ICD-10: I10) - Stable
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Investigations Requisitioned
                      </label>
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded text-emerald-800 font-medium">
                          ✓ Serum Creatinine
                        </span>
                        <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded text-emerald-800 font-medium">
                          ✓ Lipid Profile (Fasting)
                        </span>
                        <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded text-emerald-800 font-medium">
                          ✓ ECG 12-Lead
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Digital Rx Table & E-Sign */}
                  <div className="lg:col-span-7 border border-slate-200 rounded-xl p-4 bg-white flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                        <span className="text-xs font-bold text-slate-900">Digital Prescription (Rx)</span>
                        <span className="text-[11px] text-slate-500">Auto-routes to In-house Pharmacy</span>
                      </div>

                      <div className="mt-3 space-y-2 text-xs">
                        <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between">
                          <div>
                            <div className="font-bold text-slate-900">Tab. Telmisartan 40mg</div>
                            <div className="text-[11px] text-slate-500">1 tablet · Once daily after breakfast (Morning) · 30 Days</div>
                          </div>
                          <span className="text-[11px] font-mono text-slate-400">Qty: 30</span>
                        </div>

                        <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between">
                          <div>
                            <div className="font-bold text-slate-900">Tab. Amlodipine 5mg</div>
                            <div className="text-[11px] text-slate-500">1 tablet · At bedtime · 30 Days</div>
                          </div>
                          <span className="text-[11px] font-mono text-slate-400">Qty: 30</span>
                        </div>

                        <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between">
                          <div>
                            <div className="font-bold text-slate-900">Tab. Pantoprazole 40mg</div>
                            <div className="text-[11px] text-slate-500">1 tablet · Empty stomach (Morning) · 15 Days</div>
                          </div>
                          <span className="text-[11px] font-mono text-slate-400">Qty: 15</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {rxSigned ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Digitally Signed by Dr. Anil Gupta
                          </span>
                        ) : (
                          <span className="text-xs text-slate-500">Draft Prescription</span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setRxSigned(!rxSigned)}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                            rxSigned
                              ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              : 'bg-emerald-600 text-white hover:bg-emerald-700'
                          }`}
                        >
                          {rxSigned ? 'Revoke Signature' : 'Sign & Transmit to Pharmacy'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. NURSING TAB */}
            {activeTab === 'nursing' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Ward 2A (Inpatient Medical & Surgical)</h4>
                    <p className="text-slate-500">Total 12 Beds · 9 Occupied · 2 Vacant · 1 Maintenance</p>
                  </div>
                  <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded font-medium">
                    Shift Nurse: Sr. Deepa George
                  </span>
                </div>

                {/* Bed Layout Map */}
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {[
                    { bed: 'Bed 201', pt: 'Kavita M.', status: 'Occupied', tag: 'Post-op D1', color: 'border-emerald-300 bg-emerald-50/40' },
                    { bed: 'Bed 202', pt: 'Suresh N.', status: 'Occupied', tag: 'Vitals Due', color: 'border-amber-300 bg-amber-50/40' },
                    { bed: 'Bed 203', pt: 'Empty', status: 'Available', tag: 'Sanitized', color: 'border-slate-200 bg-slate-50' },
                    { bed: 'Bed 204', pt: 'Harish B.', status: 'Occupied', tag: 'IV Saline', color: 'border-emerald-300 bg-emerald-50/40' },
                    { bed: 'Bed 205', pt: 'Fatima Z.', status: 'Occupied', tag: 'Discharge Plan', color: 'border-blue-300 bg-blue-50/40' },
                    { bed: 'Bed 206', pt: 'Maintenance', status: 'Blocked', tag: 'Sterilizing', color: 'border-rose-200 bg-rose-50/30' },
                  ].map((b, i) => (
                    <div key={i} className={`p-3 rounded-xl border text-xs ${b.color}`}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-slate-800">{b.bed}</span>
                        <BedDouble className="w-3.5 h-3.5 text-slate-500" />
                      </div>
                      <div className="font-medium text-slate-900 truncate">{b.pt}</div>
                      <div className="text-[10px] text-slate-500 mt-1">{b.tag}</div>
                    </div>
                  ))}
                </div>

                {/* Nursing Task Schedule */}
                <div className="border border-slate-200 rounded-xl p-4 bg-white">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                    Scheduled Medication Administration & Nursing Tasks
                  </h4>
                  <div className="space-y-2 text-xs">
                    {[
                      { id: 1, time: '11:00 AM', bed: 'Bed 202', desc: 'Administer Inj. Pantoprazole 40mg IV stat', pt: 'Suresh N.' },
                      { id: 2, time: '11:30 AM', bed: 'Bed 204', desc: 'Hourly fluid balance tally & urinary output chart', pt: 'Harish B.' },
                      { id: 3, time: '12:00 PM', bed: 'Bed 201', desc: 'Surgical wound inspection and post-operative vitals', pt: 'Kavita M.' },
                    ].map((t) => (
                      <div
                        key={t.id}
                        onClick={() => toggleTask(t.id)}
                        className={`p-3 rounded-lg border flex items-center justify-between cursor-pointer transition-colors ${
                          completedTasks.includes(t.id)
                            ? 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-4 h-4 rounded border flex items-center justify-center ${
                              completedTasks.includes(t.id)
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'border-slate-300'
                            }`}
                          >
                            {completedTasks.includes(t.id) && <Check className="w-3 h-3" />}
                          </div>
                          <div>
                            <span className="font-semibold text-slate-900 mr-2">{t.time}</span>
                            <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-[11px] mr-2">
                              {t.bed}
                            </span>
                            <span>{t.desc}</span>
                          </div>
                        </div>
                        <span className="text-[11px] text-slate-500">{t.pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 4. PHARMACY TAB */}
            {activeTab === 'pharmacy' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Prescriptions Awaiting Dispensing */}
                  <div className="lg:col-span-7 border border-slate-200 rounded-xl overflow-hidden">
                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-900">Doctor Prescriptions (Incoming Queue)</span>
                      <span className="text-emerald-700 font-semibold">3 Ready to Dispense</span>
                    </div>

                    <div className="divide-y divide-slate-100 text-xs">
                      {[
                        { token: 'RX-8841', pt: 'Ramesh Gupta', doctor: 'Dr. Anil Gupta', items: '3 Items (Telmisartan, Amlodipine, Panto)', total: '₹420.00' },
                        { token: 'RX-8842', pt: 'Nandini Joshi', doctor: 'Dr. V. Menon', items: '2 Items (Amoxiclav, Paracetamol)', total: '₹315.00' },
                        { token: 'RX-8843', pt: 'Vipin Saxena', doctor: 'Dr. S. Roy', items: '1 Item (Inhaler Budecort)', total: '₹280.00' },
                      ].map((rx, idx) => (
                        <div key={idx} className="p-3.5 flex items-center justify-between hover:bg-slate-50">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-slate-800">{rx.token}</span>
                              <span className="font-semibold text-slate-900">{rx.pt}</span>
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5">{rx.items}</div>
                            <div className="text-[10px] text-slate-400">Prescribed by {rx.doctor}</div>
                          </div>

                          <div className="text-right">
                            <div className="font-bold text-slate-900 tabular-nums">{rx.total}</div>
                            <button className="mt-1 px-3 py-1 bg-emerald-600 text-white rounded text-[11px] font-medium hover:bg-emerald-700">
                              Dispense & Bill
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stock Alert & Expiry Monitor */}
                  <div className="lg:col-span-5 border border-slate-200 rounded-xl p-4 bg-slate-50/50">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                      <span className="text-xs font-bold text-slate-900">Inventory & Expiry Watch</span>
                      <span className="text-[11px] text-amber-700 font-medium">2 Reorder Alerts</span>
                    </div>

                    <div className="mt-3 space-y-2.5 text-xs">
                      <div className="p-2.5 bg-white border border-rose-200 rounded-lg">
                        <div className="flex justify-between items-center text-rose-700 font-semibold">
                          <span>Inj. Meropenem 1g</span>
                          <span className="text-[10px] bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">
                            Low Stock (6 left)
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-1">
                          Reorder threshold: 20 units · Batch: MER-801
                        </div>
                      </div>

                      <div className="p-2.5 bg-white border border-amber-200 rounded-lg">
                        <div className="flex justify-between items-center text-amber-800 font-semibold">
                          <span>Syrup Cefixime 100mg</span>
                          <span className="text-[10px] bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                            Expires in 28 Days
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-1">
                          Stock: 42 bottles · Batch: CFX-419 (Exp: Jan 2027)
                        </div>
                      </div>

                      <div className="p-2.5 bg-white border border-slate-200 rounded-lg">
                        <div className="flex justify-between items-center text-slate-800 font-semibold">
                          <span>Tab. Paracetamol 650mg</span>
                          <span className="text-[10px] text-emerald-700 font-medium">Optimal (480 strips)</span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-1">
                          Batch: PCM-220 (Exp: Nov 2028)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 5. LABORATORY TAB */}
            {activeTab === 'laboratory' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Test Requests Queue */}
                  <div className="lg:col-span-6 border border-slate-200 rounded-xl overflow-hidden">
                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-900">Requisitions & Specimen Tracking</span>
                      <span className="text-slate-500">14 Samples in Process</span>
                    </div>

                    <div className="divide-y divide-slate-100 text-xs">
                      {[
                        { barcode: 'LB-9481', pt: 'Ramesh Gupta', test: 'Lipid Profile & Serum Creatinine', type: 'Serum (Yellow Top)', status: 'Result Entered' },
                        { barcode: 'LB-9482', pt: 'Priya Sundaram', test: 'Complete Blood Count (CBC)', type: 'EDTA (Purple Top)', status: 'In Analyzer' },
                        { barcode: 'LB-9483', pt: 'Tushar Deshmukh', test: 'Liver Function Test (LFT)', type: 'Serum (Yellow Top)', status: 'Sample Collected' },
                      ].map((item, i) => (
                        <div key={i} className="p-3.5 flex items-center justify-between hover:bg-slate-50">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-bold text-[#102D4F] bg-slate-100 px-2 py-0.5 rounded">
                                {item.barcode}
                              </span>
                              <span className="font-semibold text-slate-900">{item.pt}</span>
                            </div>
                            <div className="text-[11px] text-slate-700 mt-1 font-medium">{item.test}</div>
                            <div className="text-[10px] text-slate-400">{item.type}</div>
                          </div>

                          <span className="text-[11px] font-medium text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded">
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Digital Pathologist Report Verification */}
                  <div className="lg:col-span-6 border border-slate-200 rounded-xl p-4 bg-white">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <div>
                        <span className="text-xs font-bold text-slate-900">Pathologist Verification Review</span>
                        <div className="text-[11px] text-slate-500">Sample #LB-9481 · Patient: Ramesh Gupta</div>
                      </div>
                      <span className="text-xs text-emerald-700 font-semibold">Ready to Validate</span>
                    </div>

                    <div className="mt-3 space-y-2 text-xs">
                      <div className="flex justify-between items-center p-2 rounded bg-slate-50">
                        <div>
                          <span className="font-semibold text-slate-800">Total Cholesterol</span>
                          <div className="text-[10px] text-slate-400">Ref: 125 - 200 mg/dL</div>
                        </div>
                        <span className="font-bold text-slate-900 tabular-nums">188 mg/dL (Normal)</span>
                      </div>

                      <div className="flex justify-between items-center p-2 rounded bg-amber-50/70 border border-amber-200">
                        <div>
                          <span className="font-semibold text-amber-900">Serum Triglycerides</span>
                          <div className="text-[10px] text-amber-700">Ref: &lt; 150 mg/dL</div>
                        </div>
                        <span className="font-bold text-amber-800 tabular-nums">174 mg/dL (Borderline)</span>
                      </div>

                      <div className="flex justify-between items-center p-2 rounded bg-slate-50">
                        <div>
                          <span className="font-semibold text-slate-800">Serum Creatinine</span>
                          <div className="text-[10px] text-slate-400">Ref: 0.7 - 1.3 mg/dL</div>
                        </div>
                        <span className="font-bold text-slate-900 tabular-nums">0.95 mg/dL (Normal)</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">Verified by: Dr. Swati Bose (MD Path)</span>
                      <button className="px-3 py-1.5 bg-[#102D4F] text-white rounded-lg text-xs font-semibold hover:bg-[#0B1F35]">
                        Approve & Send to WhatsApp/Patient
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 6. ADMINISTRATION TAB */}
            {activeTab === 'administration' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                    <span className="text-xs text-slate-500">Bed Occupancy</span>
                    <div className="text-xl font-bold text-slate-900 mt-1 tabular-nums">76.0%</div>
                    <span className="text-[11px] text-emerald-700">38 of 50 Beds</span>
                  </div>
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                    <span className="text-xs text-slate-500">Average Stay (ALOS)</span>
                    <div className="text-xl font-bold text-slate-900 mt-1 tabular-nums">3.4 Days</div>
                    <span className="text-[11px] text-slate-500">Medical: 2.8d · Surgical: 4.1d</span>
                  </div>
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                    <span className="text-xs text-slate-500">Month-to-Date Collections</span>
                    <div className="text-xl font-bold text-slate-900 mt-1 tabular-nums">₹41,20,500</div>
                    <span className="text-[11px] text-emerald-700">98% Collection Ratio</span>
                  </div>
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
                    <span className="text-xs text-slate-500">Cloud Storage Health</span>
                    <div className="text-xl font-bold text-slate-900 mt-1">Healthy</div>
                    <span className="text-[11px] text-emerald-700">AWS Mumbai · Auto Backup</span>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl p-4 bg-white">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                    Departmental Revenue & Census Matrix
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-100 text-slate-400">
                          <th className="pb-2">Clinical Department</th>
                          <th className="pb-2">Consulting Doctors</th>
                          <th className="pb-2">OPD Visits</th>
                          <th className="pb-2">IPD Admissions</th>
                          <th className="pb-2">Today's Revenue</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[
                          { dept: 'Cardiology', docs: '3 Doctors', opd: 32, ipd: 8, rev: '₹1,42,800' },
                          { dept: 'Orthopaedics', docs: '2 Doctors', opd: 28, ipd: 11, rev: '₹1,08,500' },
                          { dept: 'General Medicine', docs: '4 Doctors', opd: 54, ipd: 14, rev: '₹62,400' },
                          { dept: 'Pediatrics', docs: '2 Doctors', opd: 28, ipd: 5, rev: '₹34,500' },
                        ].map((row, i) => (
                          <tr key={i} className="hover:bg-slate-50">
                            <td className="py-2.5 font-semibold text-slate-900">{row.dept}</td>
                            <td className="py-2.5 text-slate-600">{row.docs}</td>
                            <td className="py-2.5 tabular-nums text-slate-800">{row.opd}</td>
                            <td className="py-2.5 tabular-nums text-slate-800">{row.ipd}</td>
                            <td className="py-2.5 font-bold text-slate-900 tabular-nums">{row.rev}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
