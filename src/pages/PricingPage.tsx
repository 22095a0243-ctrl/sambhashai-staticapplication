import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useSEO } from '../utils/seo';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';

const plans = [
  {
    name: 'Starter',
    audience: 'For small businesses and early teams automating core inbound or outbound calls.',
    cta: 'Request Pricing',
    highlighted: false,
    highlights: [
      'AI voice agent setup',
      'Inbound or outbound workflow support',
      'Call history & status tracking',
      'Standard workspace access',
    ],
  },
  {
    name: 'Growth',
    audience: 'For growing organizations managing higher enquiry volumes and automated follow-ups.',
    cta: 'Request Pricing',
    highlighted: true,
    highlights: [
      'Multiple AI voice agents',
      'Inbound & outbound calling workflows',
      'Automated follow-up scheduling',
      'Conversation analytics & summaries',
    ],
  },
  {
    name: 'Business',
    audience: 'For established teams running multi-department support, sales, and bulk outreach.',
    cta: 'Contact Sales',
    highlighted: false,
    highlights: [
      'Campaign & bulk calling workflows',
      'Departmental routing & escalation rules',
      'Team role & access controls',
      'Priority onboarding assistance',
    ],
  },
  {
    name: 'Enterprise',
    audience: 'For large organizations with custom operational, compliance, and scale requirements.',
    cta: 'Contact Sales',
    highlighted: false,
    highlights: [
      'Tailored workflow architecture',
      'Dedicated onboarding & support',
      'Custom governance & access controls',
      'Multi-region readiness',
    ],
  },
];

export const PricingPage: React.FC = () => {
  useSEO({
    title: 'Pricing — Flexible Plans for Businesses | SambhashAI',
    description:
      'Explore flexible SambhashAI plans for Starter, Growth, Business, and Enterprise teams. Request custom pricing tailored to your calling workflows.',
    canonicalPath: '/pricing',
  });

  return (
    <div>
      <PageHero
        badge="Pricing"
        title="Flexible Plans Built Around Your Business Needs"
        description="Whether you are starting with a single voice agent or scaling across departments, our team will tailor a plan to your workflow requirements."
        primaryCtaLabel="Contact Sales"
        primaryCtaTo="/contact"
        secondaryCtaLabel="Explore Platform"
        secondaryCtaTo="/platform"
      />

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl p-6 transition-all ${
                  plan.highlighted
                    ? 'border-2 border-brand-500 bg-white shadow-card'
                    : 'border border-slate-200 bg-white shadow-subtle'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-xl font-bold text-navy-900">{plan.name}</h2>
                    {plan.highlighted && (
                      <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{plan.audience}</p>
                  <div className="mt-5 border-y border-slate-100 py-4">
                    <div className="text-sm font-semibold text-navy-900">Custom Business Pricing</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Tailored to your calling volume and workflows
                    </div>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {plan.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-500 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    to="/contact"
                    className={`w-full ${plan.highlighted ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {plan.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-slate-500">
            Pricing details are finalized in consultation with our team based on your organization&apos;s specific requirements.
          </p>
        </div>
      </section>

      <CTASection />
    </div>
  );
};
