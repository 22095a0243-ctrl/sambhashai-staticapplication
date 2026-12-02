import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  MessageSquare,
  Globe2,
  Layers,
  Sliders,
  ShieldCheck,
  Lock,
  Eye,
  UserCheck,
  Building2,
  GraduationCap,
  HeartPulse,
  Home as HomeIcon,
  ShoppingBag,
  Landmark,
  Headphones,
  Plane,
  CheckCircle2,
} from 'lucide-react';
import { useSEO } from '../utils/seo';
import { HeroVoiceVisual } from '../components/HeroVoiceVisual';
import { WorkflowOverviewVisual } from '../components/WorkflowOverviewVisual';
import { FeatureVisual } from '../components/FeatureVisuals';
import { FAQAccordion } from '../components/FAQAccordion';
import { CTASection } from '../components/CTASection';
import { homeFaqs, productFeatures } from '../data/siteData';

const valueProps = [
  {
    icon: Sparkles,
    title: 'Intelligent Automation',
    description: 'Automate repetitive inbound and outbound calls with natural, goal-oriented voice agents.',
  },
  {
    icon: MessageSquare,
    title: 'Business Communication',
    description: 'Deliver clear, consistent, and responsive phone experiences across customer touchpoints.',
  },
  {
    icon: Globe2,
    title: 'Multilingual Experiences',
    description: 'Designed to support diverse regional and international business communication needs.',
  },
  {
    icon: Layers,
    title: 'Scalable Workflows',
    description: 'Handle simultaneous customer conversations without expanding manual calling overhead.',
  },
  {
    icon: Sliders,
    title: 'Simplified Management',
    description: 'Configure agents, review call logs, and monitor outcomes from one clean workspace.',
  },
];

const steps = [
  {
    step: '01',
    title: 'Create your voice agent',
    description: 'Define your agent’s role, greeting, tone, and business knowledge in minutes.',
  },
  {
    step: '02',
    title: 'Configure your conversation workflow',
    description: 'Set up enquiry handling, appointment scheduling, follow-up rules, and escalation paths.',
  },
  {
    step: '03',
    title: 'Connect your business calling process',
    description: 'Launch inbound support, outbound reminders, or scheduled campaigns seamlessly.',
  },
  {
    step: '04',
    title: 'Monitor and improve performance',
    description: 'Review call history, conversation summaries, and outcomes to refine customer interactions.',
  },
];

const industryCards = [
  { name: 'Education', icon: GraduationCap, desc: 'Admissions enquiries, counselling bookings & student updates.' },
  { name: 'Healthcare', icon: HeartPulse, desc: 'Appointment scheduling, reminders & front-desk support.' },
  { name: 'Real Estate', icon: HomeIcon, desc: 'Lead qualification, site visit coordination & follow-ups.' },
  { name: 'Retail', icon: ShoppingBag, desc: 'Order status, delivery alerts & post-purchase feedback.' },
  { name: 'Financial Services', icon: Landmark, desc: 'Renewal reminders, document follow-ups & desk routing.' },
  { name: 'Customer Support', icon: Headphones, desc: 'First-line resolution & warm handoffs to support teams.' },
  { name: 'Travel & Hospitality', icon: Plane, desc: 'Booking confirmations, check-in reminders & guest help.' },
];

export const HomePage: React.FC = () => {
  useSEO({
    title: 'SambhashAI — Intelligent Conversations. Smarter Business.',
    description:
      'Transform every business conversation with AI. Automate inbound enquiries, outbound follow-ups, and intelligent voice workflows with SambhashAI.',
    canonicalPath: '/',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'SambhashAI',
      url: 'https://sambhashai.com',
      description: 'AI-powered voice automation platform for business communication.',
    },
  });

  return (
    <div>
      {/* B. Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-slate-50 via-white to-white py-14 sm:py-20 lg:py-24">
        <div className="container-page">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50/80 px-3.5 py-1 text-xs font-semibold text-brand-700">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                Intelligent Conversations. Smarter Business.
              </div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-5xl lg:text-[52px] lg:leading-[1.1]">
                Transform Every Business Conversation with AI.
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Automate customer conversations, streamline business communication and deliver intelligent voice experiences with SambhashAI.
              </p>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                <Link to="/contact" className="btn-primary px-6 py-3 text-sm sm:text-base">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/platform" className="btn-secondary px-6 py-3 text-sm sm:text-base">
                  Explore Platform
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-500" />
                  Inbound &amp; Outbound Automation
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-500" />
                  Built for Businesses in India &amp; Globally
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroVoiceVisual />
            </div>
          </div>
        </div>
      </section>

      {/* C. Trust & Value Proposition */}
      <section className="section-padding border-b border-slate-200/70 bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
              Built for Modern Business Communication
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              SambhashAI brings clarity, speed, and consistency to every customer phone interaction.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {valueProps.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-surface p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. Platform Overview & E. Product Features */}
      <section className="section-padding bg-slate-50/70 border-b border-slate-200/70">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
              Platform Capabilities
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy-900 sm:text-4xl">
              Everything You Need to Automate Voice Workflows
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              From answering incoming enquiries to running structured outbound follow-ups, manage every voice channel in one unified system.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {productFeatures.map((feature, index) => (
              <div key={feature.title} className="card-surface-hover flex flex-col justify-between p-5">
                <div>
                  <FeatureVisual index={index} />
                  <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.description}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <Link
                    to={feature.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    Learn More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. How It Works */}
      <section className="section-padding border-b border-slate-200/70 bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
              How It Works
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy-900 sm:text-4xl">
              From Setup to Live Business Conversations
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Launch structured AI voice automation in four straightforward steps.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item) => (
              <div key={item.step} className="relative rounded-2xl border border-slate-200 bg-slate-50/50 p-6">
                <span className="font-mono text-xs font-semibold text-brand-600">STEP {item.step}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. Industry Solutions */}
      <section className="section-padding border-b border-slate-200/70 bg-slate-50/70">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                Industry Solutions
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy-900 sm:text-4xl">
                Tailored for Diverse Business Sectors
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Adaptable voice workflows designed for growing teams across India and international markets.
              </p>
            </div>
            <Link to="/industries" className="btn-secondary shrink-0 self-start sm:self-auto">
              View All Industries
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industryCards.map((ind) => {
              const Icon = ind.icon;
              return (
                <Link
                  key={ind.name}
                  to="/industries"
                  className="card-surface-hover p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold text-navy-900">
                      {ind.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{ind.desc}</p>
                  </div>
                </Link>
              );
            })}
            <Link
              to="/use-cases"
              className="rounded-2xl border border-dashed border-brand-300 bg-brand-50/40 p-5 flex flex-col justify-center items-start hover:bg-brand-50 transition-colors"
            >
              <Building2 className="h-6 w-6 text-brand-600" />
              <h3 className="mt-3 font-display text-base font-semibold text-navy-900">
                Explore Use Cases
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                See how teams automate support, sales, and operations.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* H. Conceptual Workflow Overview */}
      <section className="section-padding border-b border-slate-200/70 bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
              Platform Architecture
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy-900 sm:text-4xl">
              Designed for Clear, Reliable Call Workflows
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Every conversation follows a structured path from initial call trigger to natural dialogue and organized team handoff.
            </p>
          </div>
          <WorkflowOverviewVisual />
        </div>
      </section>

      {/* I. Security & Privacy */}
      <section className="section-padding border-b border-slate-200/70 bg-slate-50/70">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
              Trust &amp; Governance
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy-900 sm:text-4xl">
              Responsible Business Communication by Design
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Built around privacy-conscious workflows, clear access controls, and transparent call handling.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: 'Responsible Calling',
                desc: 'Support for approved calling hours, clear business identification, and opt-out respect.',
              },
              {
                icon: Lock,
                title: 'Privacy-Conscious Workflows',
                desc: 'Structured handling of caller details with configurable retention preferences.',
              },
              {
                icon: UserCheck,
                title: 'Access Controls',
                desc: 'Workspace permissions to keep agent configurations and call logs restricted to authorized staff.',
              },
              {
                icon: Eye,
                title: 'Transparent Call Handling',
                desc: 'Clear call histories, status tracking, and human escalation rules for full accountability.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-surface p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-navy-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* J. FAQ */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-10">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">FAQ</span>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy-900 sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>
            <FAQAccordion items={homeFaqs} />
            <div className="mt-6 text-center">
              <Link to="/faq" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
                View all frequently asked questions &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* K. Final CTA */}
      <CTASection />
    </div>
  );
};
