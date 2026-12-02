import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, Headphones, UserPlus, BellRing, ClipboardList, RefreshCw } from 'lucide-react';
import { useSEO } from '../utils/seo';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';

const useCases = [
  {
    icon: Headphones,
    title: '24/7 Customer Enquiry Desk',
    description:
      'Respond immediately to incoming questions about services, timings, locations, and policies without putting callers on hold.',
    link: '/inbound-calling',
  },
  {
    icon: CalendarCheck,
    title: 'Appointment Scheduling & Reminders',
    description:
      'Book, confirm, and reschedule appointments automatically while sending polite pre-visit reminder calls.',
    link: '/outbound-calling',
  },
  {
    icon: UserPlus,
    title: 'Lead Qualification & Follow-up',
    description:
      'Reach out to new enquiries quickly, gather key requirements, and route qualified prospects to your sales team.',
    link: '/outbound-calling',
  },
  {
    icon: BellRing,
    title: 'Payment & Renewal Notifications',
    description:
      'Deliver timely, clear reminders for upcoming renewals, due dates, or pending account actions.',
    link: '/bulk-calling',
  },
  {
    icon: ClipboardList,
    title: 'Post-Interaction Feedback',
    description:
      'Conduct brief, conversational feedback calls after a service visit, delivery, or support resolution.',
    link: '/ai-voice-agents',
  },
  {
    icon: RefreshCw,
    title: 'Order & Service Status Updates',
    description:
      'Keep customers informed with automated inbound status checks and proactive delivery or service updates.',
    link: '/smart-call-management',
  },
];

export const UseCasesPage: React.FC = () => {
  useSEO({
    title: 'Use Cases — Business Voice Automation | SambhashAI',
    description:
      'Discover how businesses use SambhashAI for customer enquiries, appointment scheduling, lead qualification, reminders, and automated follow-ups.',
    canonicalPath: '/use-cases',
  });

  return (
    <div>
      <PageHero
        badge="Solutions & Use Cases"
        title="Practical Voice Automation Across Customer Touchpoints"
        description="Automate high-frequency phone workflows so your team can focus on complex, high-value conversations."
        primaryCtaLabel="Get Started"
        primaryCtaTo="/contact"
        secondaryCtaLabel="Request a Demo"
        secondaryCtaTo="/contact?type=demo"
      />

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {useCases.map((uc) => {
              const Icon = uc.icon;
              return (
                <div key={uc.title} className="card-surface-hover p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 font-display text-lg font-semibold text-navy-900">{uc.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{uc.description}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100">
                    <Link
                      to={uc.link}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
                    >
                      Explore capability
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};
