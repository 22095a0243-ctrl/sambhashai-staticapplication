import React from 'react';
import { useSEO } from '../utils/seo';
import { PageHero } from '../components/PageHero';
import { FAQAccordion } from '../components/FAQAccordion';
import { CTASection } from '../components/CTASection';
import { homeFaqs } from '../data/siteData';

export const FAQPage: React.FC = () => {
  useSEO({
    title: 'FAQ — Frequently Asked Questions | SambhashAI',
    description:
      'Find answers to common questions about SambhashAI, AI voice agents, inbound and outbound calling, industry support, and product demonstrations.',
    canonicalPath: '/faq',
  });

  return (
    <div>
      <PageHero
        badge="FAQ"
        title="Frequently Asked Questions"
        description="Clear answers about SambhashAI’s AI voice automation platform, capabilities, and business workflows."
        primaryCtaLabel="Contact Our Team"
        primaryCtaTo="/contact"
        secondaryCtaLabel="Explore Platform"
        secondaryCtaTo="/platform"
      />

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <FAQAccordion items={homeFaqs} />
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};
