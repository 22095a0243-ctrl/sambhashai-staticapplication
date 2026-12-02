import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Bot, PhoneIncoming, PhoneOutgoing, Megaphone, BarChart3 } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const productLinks = [
  {
    name: 'Platform Overview',
    description: 'Unified AI voice automation architecture for businesses',
    href: '/platform',
    icon: BarChart3,
  },
  {
    name: 'AI Voice Agents',
    description: 'Intelligent, natural voice agents for customer interactions',
    href: '/ai-voice-agents',
    icon: Bot,
  },
  {
    name: 'Inbound Calling',
    description: 'Automate incoming enquiries, bookings, and support',
    href: '/inbound-calling',
    icon: PhoneIncoming,
  },
  {
    name: 'Outbound Calling',
    description: 'Proactive follow-ups, reminders, and lead engagement',
    href: '/outbound-calling',
    icon: PhoneOutgoing,
  },
  {
    name: 'Bulk Calling',
    description: 'Scalable outbound campaigns with responsible controls',
    href: '/bulk-calling',
    icon: Megaphone,
  },
  {
    name: 'Smart Call Management',
    description: 'Call history, status tracking, and workflow reporting',
    href: '/smart-call-management',
    icon: BarChart3,
  },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setPlatformOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-subtle'
          : 'border-b border-slate-200/60 bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="container-page">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" aria-label="SambhashAI Home" className="shrink-0">
            <BrandLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            <Link
              to="/"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/') ? 'text-brand-600 bg-brand-50/70' : 'text-slate-600 hover:text-navy-900 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            {/* Platform Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setPlatformOpen(true)}
              onMouseLeave={() => setPlatformOpen(false)}
            >
              <button
                type="button"
                onClick={() => setPlatformOpen((prev) => !prev)}
                aria-expanded={platformOpen}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  ['/platform', '/ai-voice-agents', '/inbound-calling', '/outbound-calling', '/bulk-calling', '/smart-call-management'].includes(
                    location.pathname
                  )
                    ? 'text-brand-600 bg-brand-50/70'
                    : 'text-slate-600 hover:text-navy-900 hover:bg-slate-50'
                }`}
              >
                Platform
                <ChevronDown className={`h-4 w-4 transition-transform duration-150 ${platformOpen ? 'rotate-180' : ''}`} />
              </button>

              {platformOpen && (
                <div className="absolute left-0 top-full pt-2 w-[340px]">
                  <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-elevated">
                    {productLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          to={item.href}
                          className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-slate-50"
                        >
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-500">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-navy-900">{item.name}</div>
                            <div className="text-xs text-slate-500 leading-snug">{item.description}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/use-cases"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/use-cases') ? 'text-brand-600 bg-brand-50/70' : 'text-slate-600 hover:text-navy-900 hover:bg-slate-50'
              }`}
            >
              Solutions
            </Link>

            <Link
              to="/industries"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/industries') ? 'text-brand-600 bg-brand-50/70' : 'text-slate-600 hover:text-navy-900 hover:bg-slate-50'
              }`}
            >
              Industries
            </Link>

            <Link
              to="/pricing"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/pricing') ? 'text-brand-600 bg-brand-50/70' : 'text-slate-600 hover:text-navy-900 hover:bg-slate-50'
              }`}
            >
              Pricing
            </Link>

            <Link
              to="/about"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/about') ? 'text-brand-600 bg-brand-50/70' : 'text-slate-600 hover:text-navy-900 hover:bg-slate-50'
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive('/contact') ? 'text-brand-600 bg-brand-50/70' : 'text-slate-600 hover:text-navy-900 hover:bg-slate-50'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Enquiry CTAs */}
          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              to="/contact?type=demo"
              className="rounded-lg px-3.5 py-2 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-100"
            >
              Request a Demo
            </Link>
            <Link to="/contact" className="btn-primary px-4 py-2">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <Link to="/contact" className="btn-primary px-3 py-1.5 text-xs">
              Get Started
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-navy-900 hover:bg-slate-50"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-elevated max-h-[82vh] overflow-y-auto">
          <div className="space-y-1">
            <Link
              to="/"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-navy-900 hover:bg-slate-50"
            >
              Home
            </Link>
            <div className="pt-1 pb-1">
              <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Platform & Products
              </div>
              <div className="mt-1 space-y-0.5 pl-2">
                {productLinks.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="block rounded-lg px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-navy-900"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              to="/use-cases"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-navy-900 hover:bg-slate-50"
            >
              Solutions
            </Link>
            <Link
              to="/industries"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-navy-900 hover:bg-slate-50"
            >
              Industries
            </Link>
            <Link
              to="/pricing"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-navy-900 hover:bg-slate-50"
            >
              Pricing
            </Link>
            <Link
              to="/about"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-navy-900 hover:bg-slate-50"
            >
              About
            </Link>
            <Link
              to="/faq"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-navy-900 hover:bg-slate-50"
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              className="block rounded-lg px-3 py-2 text-sm font-medium text-navy-900 hover:bg-slate-50"
            >
              Contact
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
            <Link to="/contact?type=demo" className="btn-secondary w-full py-2 text-sm">
              Request a Demo
            </Link>
            <Link to="/contact" className="btn-primary w-full py-2 text-sm">
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
