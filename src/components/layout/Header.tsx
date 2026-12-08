import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  Layers,
  Building2,
  Lock,
  CalendarCheck,
  ExternalLink
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { PRODUCT_DROPDOWN_ITEMS, SOLUTIONS_DROPDOWN_ITEMS } from '../../config/navigation';
import { BRAND_CONFIG } from '../../config/brand';

interface HeaderProps {
  onOpenDemo: (planId?: string) => void;
  onOpenLogin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenDemo, onOpenLogin }) => {
  const [productOpen, setProductOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const productRef = useRef<HTMLDivElement>(null);
  const solutionsRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (productRef.current && !productRef.current.contains(e.target as Node)) {
        setProductOpen(false);
      }
      if (solutionsRef.current && !solutionsRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false);
      }
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm'
          : 'bg-white border-b border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Left: Brand Logo */}
          <a href="#" className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg">
            <BrandLogo size="md" showTagline />
          </a>

          {/* Centre: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {/* Product Dropdown */}
            <div className="relative" ref={productRef}>
              <button
                type="button"
                onClick={() => {
                  setProductOpen(!productOpen);
                  setSolutionsOpen(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  productOpen
                    ? 'text-[#102D4F] bg-slate-100/80'
                    : 'text-slate-700 hover:text-[#102D4F] hover:bg-slate-50'
                }`}
                aria-expanded={productOpen}
              >
                <span>Product</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    productOpen ? 'rotate-180 text-emerald-600' : ''
                  }`}
                />
              </button>

              {productOpen && (
                <div className="absolute left-0 top-full mt-2 w-96 rounded-2xl bg-white border border-slate-200 shadow-2xl shadow-slate-900/10 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Core Clinical & Operational Modules
                  </div>
                  <div className="space-y-1">
                    {PRODUCT_DROPDOWN_ITEMS.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={() => setProductOpen(false)}
                        className="block p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="font-semibold text-xs text-slate-900 group-hover:text-emerald-700 flex items-center justify-between">
                          <span>{item.name}</span>
                          <span className="text-[10px] text-slate-400 group-hover:text-emerald-600">Explore →</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                          {item.description}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Solutions Dropdown */}
            <div className="relative" ref={solutionsRef}>
              <button
                type="button"
                onClick={() => {
                  setSolutionsOpen(!solutionsOpen);
                  setProductOpen(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  solutionsOpen
                    ? 'text-[#102D4F] bg-slate-100/80'
                    : 'text-slate-700 hover:text-[#102D4F] hover:bg-slate-50'
                }`}
                aria-expanded={solutionsOpen}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    solutionsOpen ? 'rotate-180 text-emerald-600' : ''
                  }`}
                />
              </button>

              {solutionsOpen && (
                <div className="absolute left-0 top-full mt-2 w-80 rounded-2xl bg-white border border-slate-200 shadow-2xl shadow-slate-900/10 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    By Facility Size
                  </div>
                  <div className="space-y-1">
                    {SOLUTIONS_DROPDOWN_ITEMS.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        onClick={() => setSolutionsOpen(false)}
                        className="block p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="font-semibold text-xs text-slate-900 group-hover:text-emerald-700 flex items-center justify-between">
                          <span>{item.name}</span>
                          <span className="text-[10px] text-slate-400 group-hover:text-emerald-600">View →</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                          {item.description}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a
              href="#why-cura"
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#102D4F] hover:bg-slate-50 rounded-lg transition-colors"
            >
              Why CURA?
            </a>

            <a
              href="#pricing"
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#102D4F] hover:bg-slate-50 rounded-lg transition-colors"
            >
              Pricing
            </a>

            <a
              href="#faq"
              className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-[#102D4F] hover:bg-slate-50 rounded-lg transition-colors"
            >
              Resources
            </a>
          </nav>

          {/* Right: Actions (Login & Book Demo) */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenLogin}
              className="px-4 py-2 text-sm font-semibold text-[#102D4F] bg-white border border-slate-300 rounded-xl hover:bg-slate-50 hover:border-slate-400 transition-colors"
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => onOpenDemo()}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#102D4F] rounded-xl hover:bg-[#0B1F35] shadow-md shadow-slate-900/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Book a Free Demo</span>
              <ArrowRight className="w-4 h-4 text-emerald-400" />
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-6 space-y-4 animate-in fade-in slide-in-from-top duration-200">
          <div className="space-y-1">
            <a
              href="#modules"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              Product Modules
            </a>
            <a
              href="#solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              Solutions
            </a>
            <a
              href="#why-cura"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              Why CURA?
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              Pricing & Plans
            </a>
            <a
              href="#calculator"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              Plan Calculator
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              Frequently Asked Questions
            </a>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="w-full py-2.5 text-center text-sm font-semibold text-[#102D4F] border border-slate-300 rounded-xl hover:bg-slate-50"
            >
              Login to Hospital Portal
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo();
              }}
              className="w-full py-2.5 text-center text-sm font-semibold text-white bg-[#102D4F] rounded-xl hover:bg-[#0B1F35]"
            >
              Book a Free Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
