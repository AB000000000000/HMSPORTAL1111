import React from 'react';
import { X, Lock, ExternalLink, Info, AlertTriangle } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDemo: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onOpenDemo }) => {
  if (!isOpen) return null;

  const loginUrl = BRAND_CONFIG.loginUrl;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#102D4F] text-white">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-400" />
            <h3 className="text-base font-bold">Hospital Portal Login</h3>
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

        <div className="p-6 space-y-4 text-xs">
          {loginUrl ? (
            <div className="space-y-4">
              <p className="text-slate-600">
                You are accessing the cloud portal for your authorized hospital facility.
              </p>
              <a
                href={loginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#102D4F] text-white font-bold rounded-xl hover:bg-[#0B1F35]"
              >
                <span>Continue to Cloud Login</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
                <Info className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-slate-900">
                    Production Cloud Portal Configuration
                  </h4>
                  <p className="text-slate-600 mt-1 leading-relaxed">
                    HMS CURA operates dedicated cloud environments for verified healthcare institutions on AWS India. The production URL (<code className="font-mono text-slate-800">VITE_HMS_LOGIN_URL</code>) is configured during client onboarding.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-lg text-amber-900 leading-relaxed">
                Hospital staff members receive unique tenant domain access (e.g. <span className="font-mono text-amber-950">hospitalname.hmscura.in</span>) following facility implementation.
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenDemo();
                  }}
                  className="w-full py-2.5 bg-[#102D4F] hover:bg-[#0B1F35] text-white font-bold rounded-xl transition-colors text-center"
                >
                  Book a Live Hospital Walkthrough
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
