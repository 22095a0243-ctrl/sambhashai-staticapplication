import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Globe } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-navy-950 text-slate-300">
      <div className="container-page py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Company Overview */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="SambhashAI Home">
              <BrandLogo variant="light" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Intelligent Conversations. Smarter Business. SambhashAI is an AI voice automation platform built for modern businesses in India and beyond.
            </p>
            <div className="space-y-2 pt-1 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-brand-400 shrink-0" />
                <span>sambhashai.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-400 shrink-0" />
                <Link to="/contact" className="hover:text-white transition-colors">
                  Business Enquiries & Support
                </Link>
              </div>
            </div>
          </div>

          {/* Product */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Product</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/platform" className="text-slate-400 hover:text-white transition-colors">Platform</Link></li>
              <li><Link to="/ai-voice-agents" className="text-slate-400 hover:text-white transition-colors">AI Voice Agents</Link></li>
              <li><Link to="/inbound-calling" className="text-slate-400 hover:text-white transition-colors">Inbound Calling</Link></li>
              <li><Link to="/outbound-calling" className="text-slate-400 hover:text-white transition-colors">Outbound Calling</Link></li>
              <li><Link to="/bulk-calling" className="text-slate-400 hover:text-white transition-colors">Bulk Calling</Link></li>
              <li><Link to="/smart-call-management" className="text-slate-400 hover:text-white transition-colors">Smart Call Management</Link></li>
            </ul>
          </div>

          {/* Solutions & Industries */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Solutions</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/use-cases" className="text-slate-400 hover:text-white transition-colors">Use Cases</Link></li>
              <li><Link to="/industries" className="text-slate-400 hover:text-white transition-colors">Industries</Link></li>
              <li><Link to="/pricing" className="text-slate-400 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/faq" className="text-slate-400 hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/about" className="text-slate-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/contact?type=demo" className="text-slate-400 hover:text-white transition-colors">Request a Demo</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Get Started</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Legal</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/privacy-policy" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="text-slate-400 hover:text-white transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/refund-and-cancellation-policy" className="text-slate-400 hover:text-white transition-colors">Refund & Cancellation</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-400">
            &copy; {currentYear} SambhashAI. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            AI Voice Automation Platform &middot; Built for Business Communication
          </p>
        </div>
      </div>
    </footer>
  );
};
