import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
  headline?: string;
  description?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  headline = 'Ready to Make Your Business Conversations Smarter?',
  description = 'Speak with the SambhashAI team to request a demo, discuss your calling workflows, or explore early onboarding.',
}) => {
  return (
    <section className="py-14 sm:py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-12 text-center sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-brand-500/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl space-y-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {headline}
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{description}</p>
            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <Link to="/contact" className="btn-primary w-full sm:w-auto px-6 py-3">
                Request a Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-dark-outline w-full sm:w-auto px-6 py-3">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
