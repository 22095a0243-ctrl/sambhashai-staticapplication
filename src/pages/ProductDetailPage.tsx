import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { useSEO } from '../utils/seo';
import { PageHero } from '../components/PageHero';
import { FAQAccordion } from '../components/FAQAccordion';
import { CTASection } from '../components/CTASection';
import { WorkflowOverviewVisual } from '../components/WorkflowOverviewVisual';
import { productPagesData } from '../data/siteData';

interface ProductDetailPageProps {
  pageKey: keyof typeof productPagesData;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ pageKey }) => {
  const config = productPagesData[pageKey];

  useSEO({
    title: config.metaTitle,
    description: config.metaDescription,
    canonicalPath: config.slug,
  });

  return (
    <div>
      <PageHero
        badge={config.badge}
        title={config.title}
        description={config.heroDescription}
        primaryCtaLabel="Get Started"
        primaryCtaTo="/contact"
        secondaryCtaLabel="Request a Demo"
        secondaryCtaTo="/contact?type=demo"
      />

      {/* Overview + Conceptual Architecture */}
      <section className="section-padding border-b border-slate-200/70 bg-white">
        <div className="container-page">
          <div className="space-y-10">
            <div className="mx-auto max-w-3xl text-center space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-600">
                <Sparkles className="h-4 w-4" />
                Product Overview
              </div>
              <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                {config.overviewTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {config.overviewText}
              </p>
            </div>
            <WorkflowOverviewVisual />
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section-padding border-b border-slate-200/70 bg-slate-50/70">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
              Key Capabilities
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {config.capabilities.map((cap) => (
              <div key={cap.title} className="card-surface p-6">
                <CheckCircle2 className="h-5 w-5 text-brand-500" />
                <h3 className="mt-3 font-display text-base font-semibold text-navy-900">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="section-padding border-b border-slate-200/70 bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
              Common Business Use Cases
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {config.useCases.map((uc) => (
              <div key={uc.title} className="card-surface p-6 bg-slate-50/50">
                <h3 className="font-display text-lg font-semibold text-navy-900">{uc.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{uc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-slate-50/70">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center font-display text-2xl font-bold text-navy-900 sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <FAQAccordion items={config.faqs} />
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};
