import React from 'react';
import { BrandLogo } from '../common/BrandLogo';
import { FOOTER_LINKS } from '../../config/navigation';
import { BRAND_CONFIG } from '../../config/brand';
import { Cloud, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenDemo: () => void;
  onOpenLogin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDemo, onOpenLogin }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1 - Brand */}
          <div className="lg:col-span-1 space-y-4">
            <BrandLogo size="md" showTagline />
            <p className="text-xs text-slate-500 leading-relaxed mt-2">
              Cloud-based Hospital Management Information System engineered for healthcare clinics, nursing homes, and multi-speciality institutions across India.
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium pt-2">
              <Cloud className="w-3.5 h-3.5 text-emerald-600" />
              <span>AWS India Cloud Hosted</span>
            </div>
          </div>

          {/* Column 2 - Product */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-4">
              Product
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.product.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-[#102D4F] transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDemo()}
                  className="text-emerald-700 font-semibold hover:underline"
                >
                  Book Live Demo
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3 - Solutions */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-4">
              Solutions
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.solutions.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-[#102D4F] transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Support */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-4">
              Support & Onboarding
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.support.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-[#102D4F] transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="text-[#102D4F] font-semibold hover:underline"
                >
                  Hospital Staff Login →
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5 - Legal */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-4">
              Legal & Compliance
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-[#102D4F] transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Dynamic Year */}
        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {currentYear} {BRAND_CONFIG.name}. All rights reserved. {BRAND_CONFIG.tagline}
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Primary Market: India</span>
            <span>·</span>
            <span>Architecture: Cloud Native</span>
            <span>·</span>
            <span>Status: Active Development</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
