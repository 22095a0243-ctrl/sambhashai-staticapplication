import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface PageHeroProps {
  badge?: string;
  title: string;
  description: string;
  primaryCtaLabel?: string;
  primaryCtaTo?: string;
  secondaryCtaLabel?: string;
  secondaryCtaTo?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  badge,
  title,
  description,
  primaryCtaLabel = 'Request a Demo',
  primaryCtaTo = '/contact',
  secondaryCtaLabel = 'Contact Us',
  secondaryCtaTo = '/contact',
}) => {
  return (
    <section className="border-b border-slate-200/70 bg-slate-50/70 py-14 sm:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          {badge && (
            <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              {badge}
            </span>
          )}
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {description}
          </p>
          {(primaryCtaLabel || secondaryCtaLabel) && (
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {primaryCtaLabel && (
                <Link to={primaryCtaTo} className="btn-primary w-full sm:w-auto px-6 py-3">
                  {primaryCtaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              {secondaryCtaLabel && (
                <Link to={secondaryCtaTo} className="btn-secondary w-full sm:w-auto px-6 py-3">
                  {secondaryCtaLabel}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
