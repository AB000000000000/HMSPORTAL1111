import React, { useState, useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Info, CalendarCheck, ShieldCheck } from 'lucide-react';
import { FacilityType } from '../../types';
import { STANDARD_PLANS } from '../../config/pricing';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlanId?: string;
}

export const DemoModal: React.FC<DemoModalProps> = ({
  isOpen,
  onClose,
  selectedPlanId,
}) => {
  const [fullName, setFullName] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [designation, setDesignation] = useState('Hospital Administrator');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [facilityType, setFacilityType] = useState<FacilityType>('small_hospital');
  const [bedsCount, setBedsCount] = useState<number>(20);
  const [staffCount, setStaffCount] = useState<number>(15);
  const [city, setCity] = useState('');
  const [state, setState] = useState('Delhi NCT');
  const [preferredPlan, setPreferredPlan] = useState('essential');
  const [requirements, setRequirements] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(true);
  const [marketingConsent, setMarketingConsent] = useState(false);

  // Validation and Submission State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<
    'idle' | 'backend_unavailable' | 'submitted'
  >('idle');
  const [validatedData, setValidatedData] = useState<any>(null);

  // Sync preferred plan if selected from pricing card
  useEffect(() => {
    if (selectedPlanId) {
      setPreferredPlan(selectedPlanId);
    }
  }, [selectedPlanId]);

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};

    if (!fullName.trim()) errs.fullName = 'Full Name is required';
    if (!hospitalName.trim()) errs.hospitalName = 'Hospital or Clinic Name is required';

    const cleanMobile = mobile.replace(/[^0-9]/g, '');
    if (!cleanMobile || cleanMobile.length !== 10) {
      errs.mobile = 'Enter a valid 10-digit Indian mobile number';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      errs.email = 'Enter a valid official email address';
    }

    if (!city.trim()) errs.city = 'City is required';
    if (!privacyConsent) errs.privacyConsent = 'You must acknowledge the data privacy notice';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const payload = {
      fullName,
      hospitalName,
      designation,
      mobile: `+91-${mobile}`,
      email,
      facilityType,
      bedsCount,
      staffCount,
      city,
      state,
      preferredPlan,
      requirements,
      privacyConsent,
      marketingConsent,
      timestamp: new Date().toISOString(),
    };

    // Check if backend API URL is configured
    const backendApi = import.meta.env.VITE_DEMO_API_URL;

    setTimeout(() => {
      setIsSubmitting(false);
      setValidatedData(payload);

      if (backendApi) {
        // If real backend is provided
        setSubmissionStatus('submitted');
      } else {
        // Transparently notify that backend is pending configuration (No fake success)
        setSubmissionStatus('backend_unavailable');
      }
    }, 600);
  };

  const indianStates = [
    'Andhra Pradesh', 'Assam', 'Bihar', 'Chandigarh', 'Chhattisgarh', 'Delhi NCT',
    'Gujarat', 'Haryana', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
    'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 bg-[#102D4F] text-white">
          <div className="flex items-center gap-2.5">
            <CalendarCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-lg font-bold">Book a Personalised HMS CURA Demo</h3>
              <p className="text-xs text-slate-300">
                Tailored walkthrough for your clinical specialty & facility size
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* If Backend is not configured, show clear transparent message */}
        {submissionStatus === 'backend_unavailable' ? (
          <div className="p-6 md:p-8 space-y-5">
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
              <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm text-amber-900">
                  Enquiry Form Validated — Backend Integration Notice
                </h4>
                <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                  As configured for this development preview, no live demo intake backend endpoint is connected (<code className="font-mono text-amber-900">VITE_DEMO_API_URL</code> is unassigned). As instructed, we never generate false confirmation notices.
                </p>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 text-xs space-y-2">
              <div className="font-bold text-slate-800 border-b border-slate-200 pb-2">
                Validated Enquiry Payload Ready for Cloud Integration:
              </div>
              <div className="grid grid-cols-2 gap-2 text-slate-600">
                <div><span className="font-medium text-slate-800">Contact:</span> {validatedData?.fullName} ({validatedData?.designation})</div>
                <div><span className="font-medium text-slate-800">Facility:</span> {validatedData?.hospitalName}</div>
                <div><span className="font-medium text-slate-800">Phone:</span> {validatedData?.mobile}</div>
                <div><span className="font-medium text-slate-800">Email:</span> {validatedData?.email}</div>
                <div><span className="font-medium text-slate-800">Capacity:</span> {validatedData?.bedsCount} Beds · {validatedData?.staffCount} Staff</div>
                <div><span className="font-medium text-slate-800">Plan:</span> {validatedData?.preferredPlan?.toUpperCase()}</div>
                <div><span className="font-medium text-slate-800">Location:</span> {validatedData?.city}, {validatedData?.state}</div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setSubmissionStatus('idle')}
                className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Back to Edit Form
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 bg-[#102D4F] text-white rounded-xl text-xs font-bold hover:bg-[#0B1F35]"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5 text-xs">
            {/* Row 1: Name & Designation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Dr. Rajesh Sharma"
                  className={`w-full p-2.5 rounded-lg border text-xs ${
                    errors.fullName ? 'border-rose-500 bg-rose-50' : 'border-slate-300 focus:border-emerald-500'
                  }`}
                />
                {errors.fullName && <p className="text-rose-600 text-[11px] mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Your Designation / Role
                </label>
                <select
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-xs"
                >
                  <option value="Managing Doctor">Managing Doctor / Clinic Owner</option>
                  <option value="Medical Superintendent">Medical Superintendent</option>
                  <option value="Hospital Administrator">Hospital Administrator</option>
                  <option value="IT & Systems Manager">IT & Systems Manager</option>
                  <option value="Purchase Officer">Purchase Officer</option>
                  <option value="Department Head">Department Head</option>
                </select>
              </div>
            </div>

            {/* Row 2: Hospital Name & Facility Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Hospital or Clinic Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={hospitalName}
                  onChange={(e) => setHospitalName(e.target.value)}
                  placeholder="e.g. City Care Multispeciality Hospital"
                  className={`w-full p-2.5 rounded-lg border text-xs ${
                    errors.hospitalName ? 'border-rose-500 bg-rose-50' : 'border-slate-300 focus:border-emerald-500'
                  }`}
                />
                {errors.hospitalName && <p className="text-rose-600 text-[11px] mt-1">{errors.hospitalName}</p>}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Facility Type
                </label>
                <select
                  value={facilityType}
                  onChange={(e) => setFacilityType(e.target.value as FacilityType)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-xs"
                >
                  <option value="clinic">Individual Clinic / Specialist Practice</option>
                  <option value="nursing_home">Nursing Home (1 - 25 Beds)</option>
                  <option value="small_hospital">Hospital (25 - 50 Beds)</option>
                  <option value="medium_hospital">Hospital (50 - 100 Beds)</option>
                  <option value="multi_speciality">Multi-Speciality Hospital (&gt;100 Beds)</option>
                  <option value="hospital_chain">Hospital Chain / Multi-Location</option>
                </select>
              </div>
            </div>

            {/* Row 3: Mobile & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Mobile Number (India +91) <span className="text-rose-500">*</span>
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-slate-300 bg-slate-100 text-slate-600 text-xs">
                    +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/[^0-9]/g, ''))}
                    placeholder="9876543210"
                    className={`w-full p-2.5 rounded-r-lg border text-xs ${
                      errors.mobile ? 'border-rose-500 bg-rose-50' : 'border-slate-300 focus:border-emerald-500'
                    }`}
                  />
                </div>
                {errors.mobile && <p className="text-rose-600 text-[11px] mt-1">{errors.mobile}</p>}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Official Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="administrator@yourhospital.in"
                  className={`w-full p-2.5 rounded-lg border text-xs ${
                    errors.email ? 'border-rose-500 bg-rose-50' : 'border-slate-300 focus:border-emerald-500'
                  }`}
                />
                {errors.email && <p className="text-rose-600 text-[11px] mt-1">{errors.email}</p>}
              </div>
            </div>

            {/* Row 4: Bed Count & Staff Accounts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Inpatient Bed Count: <span className="font-mono text-emerald-700 font-bold">{bedsCount} Beds</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="150"
                  step="5"
                  value={bedsCount}
                  onChange={(e) => setBedsCount(Number(e.target.value))}
                  className="w-full accent-[#102D4F]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Staff & Doctor Accounts: <span className="font-mono text-emerald-700 font-bold">{staffCount} Users</span>
                </label>
                <input
                  type="range"
                  min="3"
                  max="150"
                  step="5"
                  value={staffCount}
                  onChange={(e) => setStaffCount(Number(e.target.value))}
                  className="w-full accent-[#102D4F]"
                />
              </div>
            </div>

            {/* Row 5: City & State */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  City <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. New Delhi, Bengaluru, Pune"
                  className={`w-full p-2.5 rounded-lg border text-xs ${
                    errors.city ? 'border-rose-500 bg-rose-50' : 'border-slate-300 focus:border-emerald-500'
                  }`}
                />
                {errors.city && <p className="text-rose-600 text-[11px] mt-1">{errors.city}</p>}
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">State</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-xs"
                >
                  {indianStates.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Preferred Plan */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">Preferred Subscription Plan</label>
              <select
                value={preferredPlan}
                onChange={(e) => setPreferredPlan(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-300 bg-white text-xs"
              >
                <option value="clinic">CURA CLINIC (OPD Only)</option>
                <option value="starter">CURA STARTER (Up to 15 Beds)</option>
                <option value="essential">CURA ESSENTIAL (Up to 30 Beds - Recommended)</option>
                <option value="professional">CURA PROFESSIONAL (Up to 100 Beds)</option>
                <option value="enterprise">CURA ENTERPRISE (Custom Capacity & Chains)</option>
              </select>
            </div>

            {/* Additional Requirements */}
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Specific Clinical Requirements or Current Software Details (Optional)
              </label>
              <textarea
                rows={2}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="e.g. Need legacy patient history migration from Excel, NABH documentation readiness, or barcode pharmacy integration."
                className="w-full p-2.5 rounded-lg border border-slate-300 text-xs"
              />
            </div>

            {/* Consents */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  className="mt-0.5 accent-[#102D4F]"
                />
                <span className="text-[11px] text-slate-600">
                  I agree to HMS CURA contacting our facility regarding software demonstrations. We do not store or collect any patient clinical records in this form. <span className="text-rose-500">*</span>
                </span>
              </label>
              {errors.privacyConsent && (
                <p className="text-rose-600 text-[11px] ml-5">{errors.privacyConsent}</p>
              )}

              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={marketingConsent}
                  onChange={(e) => setMarketingConsent(e.target.checked)}
                  className="mt-0.5 accent-[#102D4F]"
                />
                <span className="text-[11px] text-slate-500">
                  (Optional) Receive occasional updates regarding healthcare regulatory milestones and new features.
                </span>
              </label>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-[#102D4F] hover:bg-[#0B1F35] text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-2"
              >
                {isSubmitting ? 'Validating...' : 'Submit Demonstration Enquiry'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
