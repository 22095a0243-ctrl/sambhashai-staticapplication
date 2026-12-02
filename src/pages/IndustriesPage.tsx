import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useSEO } from '../utils/seo';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';
import { industriesList } from '../data/siteData';

export const IndustriesPage: React.FC = () => {
  useSEO({
    title: 'Industries — AI Voice Automation Solutions | SambhashAI',
    description:
      'Explore how SambhashAI supports Education, Healthcare, Real Estate, Retail, Financial Services, Customer Support, and Travel & Hospitality.',
    canonicalPath: '/industries',
  });

  return (
    <div>
      <PageHero
        badge="Industries"
        title="Voice Automation Designed for Real Business Sectors"
        description="Built to serve organizations across India and international markets with adaptable, sector-aligned conversation workflows."
        primaryCtaLabel="Discuss Your Industry"
        primaryCtaTo="/contact"
        secondaryCtaLabel="Explore Platform"
        secondaryCtaTo="/platform"
      />

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industriesList.map((ind) => (
              <div key={ind.name} className="card-surface p-6 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-xl font-bold text-navy-900">{ind.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{ind.summary}</p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {ind.workflows.map((wf) => (
                      <li key={wf} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-500 mt-0.5" />
                        <span>{wf}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};
