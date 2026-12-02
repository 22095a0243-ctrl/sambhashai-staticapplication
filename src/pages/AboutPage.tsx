import React from 'react';
import { Compass, Target, Lightbulb, Globe2, User } from 'lucide-react';
import { useSEO } from '../utils/seo';
import { PageHero } from '../components/PageHero';
import { CTASection } from '../components/CTASection';

export const AboutPage: React.FC = () => {
  useSEO({
    title: 'About Us — Vision & Mission | SambhashAI',
    description:
      'Learn about SambhashAI’s mission to make intelligent voice communication accessible to businesses through practical, reliable, and scalable automation.',
    canonicalPath: '/about',
  });

  return (
    <div>
      <PageHero
        badge="About SambhashAI"
        title="Intelligent Conversations. Smarter Business."
        description="Making intelligent voice communication accessible to businesses through practical, reliable and scalable automation."
        primaryCtaLabel="Contact Our Team"
        primaryCtaTo="/contact"
        secondaryCtaLabel="Explore Platform"
        secondaryCtaTo="/platform"
      />

      {/* Vision & Mission */}
      <section className="section-padding border-b border-slate-200/70 bg-white">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="card-surface p-6 sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-navy-900">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Making intelligent voice communication accessible to businesses through practical, reliable and scalable automation.
              </p>
            </div>

            <div className="card-surface p-6 sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Compass className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-navy-900">Our Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                To empower organizations of every size—starting in India and expanding globally—with natural, dependable AI voice workflows that elevate every customer interaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Are Building & Approach */}
      <section className="section-padding border-b border-slate-200/70 bg-slate-50/70">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="card-surface p-6">
              <Lightbulb className="h-6 w-6 text-brand-500" />
              <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">
                Why We Are Building SambhashAI
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Businesses still rely heavily on phone calls for enquiries, appointments, and support, yet teams often struggle with missed calls and repetitive manual follow-ups. SambhashAI bridges this gap with structured voice automation.
              </p>
            </div>

            <div className="card-surface p-6">
              <Compass className="h-6 w-6 text-brand-500" />
              <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">
                Our Approach to Business Communication
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We focus on clarity, customer respect, and operational control—ensuring voice agents represent your brand accurately and escalate smoothly to human teams whenever needed.
              </p>
            </div>

            <div className="card-surface p-6">
              <Globe2 className="h-6 w-6 text-brand-500" />
              <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">
                Future Direction
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Starting with businesses across India and growing toward international markets, we are continuously expanding multilingual readiness, workflow depth, and analytics clarity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section (Placeholder for genuine owner details) */}
      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-white">
                <User className="h-8 w-8" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                  Leadership
                </span>
                <h2 className="mt-1 font-display text-xl font-bold text-navy-900">
                  Founder &amp; Leadership Profile
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Founder biography and leadership details will be published here with verified information from the SambhashAI team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};
