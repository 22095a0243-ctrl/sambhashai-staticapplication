import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useSEO } from '../utils/seo';
import { PageHero } from '../components/PageHero';
import { WorkflowOverviewVisual } from '../components/WorkflowOverviewVisual';
import { CTASection } from '../components/CTASection';
import { productFeatures } from '../data/siteData';

export const PlatformPage: React.FC = () => {
  useSEO({
    title: 'Platform Overview — AI Voice Automation | SambhashAI',
    description:
      'Explore the SambhashAI platform: AI voice agents, inbound and outbound calling, bulk outreach, smart call management, and conversation analytics.',
    canonicalPath: '/platform',
  });

  return (
    <div>
      <PageHero
        badge="SambhashAI Platform"
        title="One Unified Platform for Business Voice Automation"
        description="Design, launch, and monitor intelligent inbound and outbound voice workflows from a single enterprise-ready workspace."
        primaryCtaLabel="Get Started"
        primaryCtaTo="/contact"
        secondaryCtaLabel="Request a Demo"
        secondaryCtaTo="/contact?type=demo"
      />

      <section className="section-padding border-b border-slate-200/70 bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
              Structured Architecture for Customer Conversations
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Understand how SambhashAI connects call triggers, AI voice agents, and structured outcomes.
            </p>
          </div>
          <WorkflowOverviewVisual />
        </div>
      </section>

      <section className="section-padding bg-slate-50/70">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
              Core Platform Modules
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Every module is built to work together so your communication workflows stay consistent.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {productFeatures.map((item) => (
              <div key={item.title} className="card-surface-hover p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-brand-600">
                    <CheckCircle2 className="h-5 w-5" />
                    <h3 className="font-display text-lg font-semibold text-navy-900">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100">
                  <Link
                    to={item.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    Explore module
                    <ArrowRight className="h-4 w-4" />
                  </Link>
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
